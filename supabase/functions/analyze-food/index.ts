const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const GEMINI_MODEL = "gemini-2.0-flash";

interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
}

interface AnalysisResult {
  dishName: string;
  description: string;
  ingredients: string[];
  nutrition: Nutrition;
  recipe: {
    prepTime: string;
    ingredients: string[];
    instructions: string[];
  };
  mode: "demo" | "gemini";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return json({ error: "Method not allowed" }, 405);
    }

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return json({ error: "GEMINI_API_KEY is not configured on the server" }, 503);
    }

    const body = await req.json().catch(() => null);
    const image = typeof body?.image === "string" ? body.image : "";
    const mimeType = typeof body?.mimeType === "string" ? body.mimeType : "";
    if (!image || !["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      return json({ error: "Send { image: base64, mimeType: image/jpeg|png|webp }" }, 400);
    }
    if (image.length > 12_000_000) {
      return json({ error: "Image too large" }, 413);
    }

    const prompt = `You are a nutrition expert for Indian food. Identify the dish in the photo.
Respond with ONLY a JSON object (no markdown fences) matching exactly:
{
  "dishName": string,
  "description": string (1-2 sentences),
  "ingredients": string[] (5-10 visible ingredient names, short),
  "nutrition": { "calories": number (kcal for one serving), "protein": number (g), "carbs": number (g), "fat": number (g), "fibre": number (g) },
  "recipe": { "prepTime": string (e.g. "40 minutes"), "ingredients": string[] (with quantities), "instructions": string[] (5-7 simple steps) }
}
All numbers must be plain numbers, not strings. If the image contains no recognizable food, set dishName to "Unknown dish" and nutrition to all zeros.`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inline_data: { mime_type: mimeType, data: image } },
              ],
            },
          ],
          generationConfig: { temperature: 0.4, responseMimeType: "application/json" },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text().catch(() => "");
      console.error("Gemini error", geminiRes.status, errText.slice(0, 500));
      return json({ error: `Gemini request failed (${geminiRes.status})` }, 502);
    }

    const geminiData = await geminiRes.json();
    const text: string | undefined = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return json({ error: "Empty response from Gemini" }, 502);
    }

    const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
    let parsed: unknown;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return json({ error: "Could not parse Gemini response" }, 502);
    }

    const r = parsed as Record<string, unknown>;
    const nutrition = r.nutrition as Record<string, unknown> | undefined;
    const recipe = r.recipe as Record<string, unknown> | undefined;
    const valid =
      typeof r.dishName === "string" &&
      Array.isArray(r.ingredients) &&
      nutrition && typeof nutrition.calories === "number" &&
      recipe && Array.isArray(recipe.instructions);
    if (!valid) {
      return json({ error: "Gemini returned an unexpected structure" }, 502);
    }

    const result: AnalysisResult = {
      dishName: r.dishName as string,
      description: typeof r.description === "string" ? r.description : "",
      ingredients: (r.ingredients as unknown[]).filter((i): i is string => typeof i === "string").slice(0, 12),
      nutrition: {
        calories: Math.round(Number(nutrition.calories)) || 0,
        protein: Math.round(Number(nutrition.protein)) || 0,
        carbs: Math.round(Number(nutrition.carbs)) || 0,
        fat: Math.round(Number(nutrition.fat)) || 0,
        fibre: Math.round(Number(nutrition.fibre)) || 0,
      },
      recipe: {
        prepTime: typeof recipe.prepTime === "string" ? recipe.prepTime : "About 40 minutes",
        ingredients: (recipe.ingredients as unknown[]).filter((i): i is string => typeof i === "string"),
        instructions: (recipe.instructions as unknown[]).filter((i): i is string => typeof i === "string"),
      },
      mode: "gemini",
    };

    return json({ result });
  } catch (err) {
    console.error("analyze-food error", err);
    return json({ error: "Internal server error" }, 500);
  }
});

function json(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

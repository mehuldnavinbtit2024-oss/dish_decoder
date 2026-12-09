import type { AnalysisResult } from '../types';
import { demoDishes } from '../data/demoDishes';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export async function analyzeFood(file: File): Promise<AnalysisResult> {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const data = await callEdgeFunction(file);
      if (data) return data;
    } catch (err) {
      console.warn('Gemini analysis unavailable, falling back to demo mode:', err);
    }
  }
  return demoResult();
}

async function callEdgeFunction(file: File): Promise<AnalysisResult | null> {
  const base64 = await fileToBase64(file);
  const response = await fetch(`${SUPABASE_URL}/functions/v1/analyze-food`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ image: base64, mimeType: file.type }),
  });
  if (!response.ok) {
    throw new Error(`Analysis request failed (${response.status})`);
  }
  const body = await response.json();
  if (body.error || !isValidResult(body.result)) {
    throw new Error(body.error || 'Invalid analysis response');
  }
  return body.result as AnalysisResult;
}

function isValidResult(r: unknown): r is AnalysisResult {
  if (!r || typeof r !== 'object') return false;
  const x = r as AnalysisResult;
  return (
    typeof x.dishName === 'string' &&
    x.dishName.length > 0 &&
    Array.isArray(x.ingredients) &&
    x.ingredients.length > 0 &&
    typeof x.nutrition?.calories === 'number' &&
    Array.isArray(x.recipe?.instructions) &&
    x.recipe.instructions.length > 0
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.slice(result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(new Error('Could not read the image file'));
    reader.readAsDataURL(file);
  });
}

function demoResult(): AnalysisResult {
  const pick = demoDishes[Math.floor(Math.random() * demoDishes.length)];
  return { ...pick };
}

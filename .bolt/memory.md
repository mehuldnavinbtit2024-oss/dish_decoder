# Project memory

## Product intent & audience

- **Dish Decoder**: food calorie tracker — upload a food photo, get dish recognition, estimated nutrition, recipe, and ingredient checklist/shopping list.
- College project prototype; speed and working functionality over architecture. Must be demoable in ~30 minutes to a teacher.
- No auth, database, payments, Supabase, or grocery integrations. Temporary state in browser memory/localStorage.

## Brand personality & voice

- Premium, modern, clean food-tech feel.
- Honest labeling: demo results marked as samples, nutrition marked as estimates (not lab measurements).

## Visual design & UX direction

- White/off-white background with green accent color.
- Food cards with rounded corners and subtle shadows.
- Simple nav: Home, Analyze Food, About.
- Responsive for mobile and desktop.
- Icons via lucide-react; Tailwind classes for styling.

## Decisions, constraints & rationale

- Stack: Vite + React, `@/` path alias, single small app, minimal dependencies.
- Upload accepts JPG/PNG/WEBP with preview and an "Analyze My Food" button.
- Gemini vision integration is server-side (edge function; API key never in frontend source) with automatic activation once a key is added to server secrets.
- Demo mode fallback with 6 sample Indian dishes: butter chicken, masala dosa, palak paneer, chole bhature, biryani, samosa — clearly labeled as demo, not live AI.
- Checklist kept deliberately simple: one tick list of all ingredients; unticked items form the shopping list, with a "you have everything" complete state.
- Build and typecheck verified passing.

## Open questions & assumptions

- No Gemini API key configured yet; app runs in demo mode until one is added to server secrets.
- Estimated prep times and nutrition values are sample/approximate data, not verified.
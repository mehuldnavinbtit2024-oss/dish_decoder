import { Camera, Brain, Heart, ListChecks, FlaskConical, GraduationCap } from 'lucide-react';

export default function AboutPage({ mode }: { mode: 'demo' | 'gemini' }) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">About Dish Decoder</h1>
      <p className="mt-4 text-neutral-600 leading-relaxed">
        Dish Decoder is a food calorie tracker built as a college prototype project. Upload a photo of
        an Indian dish and the app identifies it, estimates its nutrition, suggests a simple recipe,
        and builds a shopping list from the ingredients you do not yet have.
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-4">
        {[
          { Icon: Camera, title: 'Photo upload', body: 'Supports JPG, PNG and WEBP with instant preview.' },
          { Icon: Brain, title: 'Dish recognition', body: 'Identifies the dish and its visible ingredients.' },
          { Icon: Heart, title: 'Nutrition estimates', body: 'Calories, protein, carbs, fat and fibre.' },
          { Icon: ListChecks, title: 'Smart checklist', body: 'Tick what you have; the rest becomes a shopping list.' },
        ].map(({ Icon, title, body }) => (
          <div key={title} className="bg-white rounded-2xl p-5 ring-1 ring-neutral-200 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
              <Icon className="w-4.5 h-4.5 text-green-700" style={{ width: 18, height: 18 }} />
            </div>
            <h3 className="mt-3 font-bold text-neutral-900">{title}</h3>
            <p className="mt-1 text-sm text-neutral-500 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-amber-50 ring-1 ring-amber-200 p-6">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-amber-700" />
          <h2 className="font-bold text-amber-900">Honesty about AI</h2>
        </div>
        {mode === 'gemini' ? (
          <p className="mt-2 text-sm text-amber-900/80 leading-relaxed">
            This app is currently running with <strong>live AI recognition</strong> through Google Gemini,
            processed on a secure server. The API key is never exposed in the browser.
          </p>
        ) : (
          <p className="mt-2 text-sm text-amber-900/80 leading-relaxed">
            The app is currently running in <strong>demo mode</strong>. Results shown are curated sample
            Indian dishes, not live AI recognition from your photo. When a Gemini API key is configured on
            the server, the same flow runs real AI vision analysis — the key never lives in the browser code.
          </p>
        )}
      </div>

      <div className="mt-8 rounded-2xl bg-neutral-50 ring-1 ring-neutral-200 p-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-neutral-700" />
          <h2 className="font-bold text-neutral-900">Project scope</h2>
        </div>
        <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
          A prototype built for academic demonstration. No login, no database, no payments —
          everything runs in your browser and temporary data stays in memory. Nutrition values are
          estimates, not laboratory measurements.
        </p>
      </div>
    </div>
  );
}

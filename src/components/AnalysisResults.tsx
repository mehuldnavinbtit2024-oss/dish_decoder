import { Sparkles, RotateCcw, FlaskConical, ScanSearch } from 'lucide-react';
import type { AnalysisResult } from '../types';
import NutritionCards from './NutritionCards';
import RecipeCard from './RecipeCard';

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

export default function AnalysisResults({ result, onReset }: Props) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-sm ring-1 ring-neutral-200 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center flex-none">
              {result.mode === 'gemini' ? (
                <Sparkles className="w-6 h-6 text-green-700" />
              ) : (
                <FlaskConical className="w-6 h-6 text-green-700" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-neutral-900">{result.dishName}</h2>
                {result.mode === 'gemini' ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 ring-1 ring-green-200 px-3 py-1 text-xs font-semibold text-green-800">
                    <ScanSearch className="w-3 h-3" /> Live AI analysis
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 ring-1 ring-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                    Demo mode — sample dish, not live AI
                  </span>
                )}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mt-2 max-w-2xl">{result.description}</p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-100 hover:bg-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Try another dish
          </button>
        </div>

        <div className="mt-6 border-t border-neutral-100 pt-6">
          <h3 className="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-3">Visible ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {result.ingredients.map((ing) => (
              <span
                key={ing}
                className="inline-flex items-center rounded-full bg-green-50 ring-1 ring-green-200 px-3.5 py-1.5 text-sm font-medium text-green-900"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>
      </div>

      <NutritionCards nutrition={result.nutrition} />

      <RecipeCard dishName={result.dishName} recipe={result.recipe} />
    </div>
  );
}

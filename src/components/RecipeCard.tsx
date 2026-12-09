import { useState } from 'react';
import { CheckCircle2, Circle, ShoppingCart, ChefHat, Clock } from 'lucide-react';
import type { Recipe } from '../types';

interface Props {
  dishName: string;
  recipe: Recipe;
}

export default function RecipeCard({ dishName, recipe }: Props) {
  const [have, setHave] = useState<Set<number>>(new Set());

  const toggle = (idx: number) => {
    setHave((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const shoppingList = recipe.ingredients.filter((_, i) => !have.has(i));

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl shadow-sm ring-1 ring-neutral-200 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
            <ChefHat className="w-5 h-5 text-green-700" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-neutral-900 leading-tight">Recipe</h3>
            <p className="text-xs font-medium text-neutral-500 flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5" /> Estimated time: {recipe.prepTime}
            </p>
          </div>
        </div>

        <h4 className="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-3">
          Ingredients — tick what you already have
        </h4>
        <div className="space-y-2 mb-7">
          {recipe.ingredients.map((ing, i) => (
            <label
              key={i}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-neutral-50 hover:bg-green-50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={have.has(i)}
                onChange={() => toggle(i)}
                className="w-4 h-4 accent-green-600 cursor-pointer"
              />
              <span className={`text-sm ${have.has(i) ? 'line-through text-neutral-400' : 'text-neutral-700'}`}>
                {ing}
              </span>
            </label>
          ))}
        </div>

        <h4 className="text-sm font-semibold text-neutral-800 uppercase tracking-wide mb-3">Instructions</h4>
        <ol className="space-y-3">
          {recipe.instructions.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-neutral-700 leading-relaxed">
              <span className="flex-none w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-3xl shadow-sm ring-1 ring-neutral-200 p-6 sm:p-8 self-start">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-amber-700" />
          </div>
          <h3 className="text-xl font-bold text-neutral-900">Shopping List</h3>
        </div>
        <p className="text-sm text-neutral-500 mb-5">
          Ingredients you still need to cook {dishName}, updated automatically as you tick.
        </p>
        {shoppingList.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl bg-green-50 ring-1 ring-green-200 px-4 py-4">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-none" />
            <p className="text-sm font-medium text-green-800">
              Great — you have everything you need to cook {dishName}!
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {shoppingList.map((ing, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-neutral-50 text-sm text-neutral-700">
                <Circle className="w-3 h-3 text-amber-500 fill-amber-400 flex-none" />
                {ing}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

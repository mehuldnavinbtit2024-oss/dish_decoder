import { Flame, Beef, Wheat, Droplet, Leaf } from 'lucide-react';
import type { Nutrition } from '../types';

interface Props {
  nutrition: Nutrition;
}

const items = [
  { key: 'calories', label: 'Calories', unit: 'kcal', Icon: Flame, tint: 'bg-orange-50 text-orange-700 ring-orange-100' },
  { key: 'protein', label: 'Protein', unit: 'g', Icon: Beef, tint: 'bg-red-50 text-red-700 ring-red-100' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g', Icon: Wheat, tint: 'bg-amber-50 text-amber-700 ring-amber-100' },
  { key: 'fat', label: 'Fat', unit: 'g', Icon: Droplet, tint: 'bg-yellow-50 text-yellow-700 ring-yellow-100' },
  { key: 'fibre', label: 'Fibre', unit: 'g', Icon: Leaf, tint: 'bg-green-50 text-green-700 ring-green-100' },
] as const;

export default function NutritionCards({ nutrition }: Props) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-xl font-bold text-neutral-900">Nutrition Information</h3>
        <span className="inline-flex items-center rounded-full bg-amber-50 ring-1 ring-amber-200 px-3 py-1 text-xs font-medium text-amber-800">
          Estimated values, not laboratory measurements
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {items.map(({ key, label, unit, Icon, tint }) => (
          <div
            key={key}
            className="bg-white rounded-2xl p-4 ring-1 ring-neutral-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ring-1 ${tint}`}>
              <Icon className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />
            </div>
            <p className="mt-3 text-2xl font-extrabold text-neutral-900 leading-tight">
              {nutrition[key]}
              <span className="text-sm font-semibold text-neutral-400 ml-1">{unit}</span>
            </p>
            <p className="text-xs font-medium text-neutral-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import { Waves, Ship, Anchor, Shirt } from 'lucide-react';
import { SportType } from '../data/equipment';

interface CategoryFilterProps {
  selected: SportType | null;
  onSelect: (type: SportType | null) => void;
}

const categories = [
  { type: 'foam' as SportType, label: 'Foam', icon: Waves },
  { type: 'kayak' as SportType, label: 'Kayak', icon: Ship },
  { type: 'bodyboard' as SportType, label: 'Bodyboard', icon: Anchor },
  { type: 'wetsuit' as SportType, label: 'Wetsuits', icon: Shirt },
];

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-3 justify-between">
      {categories.map(({ type, label, icon: Icon }) => {
        const isActive = selected === type;
        return (
          <button
            key={type}
            onClick={() => onSelect(isActive ? null : type)}
            aria-pressed={isActive}
            aria-label={`Filter by ${label}`}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all flex-1 active:scale-95 ${
              isActive
                ? 'bg-[#0EA5E9] border-[#0EA5E9] text-white shadow-lg scale-105'
                : 'bg-white border-gray-200 text-gray-700 hover:border-[#0EA5E9] hover:shadow-md'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
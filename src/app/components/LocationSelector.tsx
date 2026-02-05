import { MapPin, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { locations } from '../data/equipment';

interface LocationSelectorProps {
  selected: string;
  onSelect: (location: string) => void;
}

export function LocationSelector({ selected, onSelect }: LocationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Select location"
        className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity"
      >
        <MapPin className="w-5 h-5" />
        <span className="font-medium">{selected}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg overflow-hidden z-20 min-w-[200px] animate-in fade-in slide-in-from-top-2 duration-200">
            {locations.map((location) => (
              <button
                key={location}
                onClick={() => {
                  onSelect(location);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                  location === selected ? 'bg-blue-50 text-[#0EA5E9] font-medium' : 'text-gray-700'
                }`}
              >
                {location}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
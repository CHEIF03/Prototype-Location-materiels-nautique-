import { MapPin, Shield } from 'lucide-react';
import { Equipment } from '../data/equipment';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ResultCardProps {
  equipment: Equipment;
  highlight?: boolean;
}

export function ResultCard({ equipment, highlight }: ResultCardProps) {
  return (
    <div
      className={`bg-white rounded-xl p-3 flex gap-3 transition-all hover:shadow-md cursor-pointer ${
        highlight ? 'border-2 border-yellow-400 shadow-lg animate-in slide-in-from-bottom-2 duration-300' : 'shadow-sm'
      }`}
    >
      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
        <ImageWithFallback
          src={equipment.image}
          alt={equipment.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{equipment.name}</h3>
          {equipment.insurance && (
            <div className="flex items-center gap-1 text-green-600 text-xs mb-1">
              <Shield className="w-3 h-3" />
              <span>Insurance included</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#0EA5E9] font-bold text-base">
              {equipment.price} MAD
            </span>
            <span className="text-gray-500 text-xs"> / day</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <MapPin className="w-3 h-3" />
            <span>{equipment.distance} km away</span>
          </div>
        </div>
      </div>
    </div>
  );
}
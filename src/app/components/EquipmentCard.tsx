import { MapPin, Shield } from 'lucide-react';
import { Equipment } from '../data/equipment';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EquipmentCardProps {
  equipment: Equipment;
  onClick?: () => void;
}

export function EquipmentCard({ equipment, onClick }: EquipmentCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-all hover:-translate-y-1 active:scale-98"
    >
      <div className="aspect-[4/3] bg-gray-100">
        <ImageWithFallback
          src={equipment.image}
          alt={equipment.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 mb-2">{equipment.name}</h3>
        {equipment.insurance && (
          <div className="flex items-center gap-1 text-green-600 text-xs mb-2">
            <Shield className="w-3 h-3" />
            <span>Insurance included</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#0EA5E9] font-bold text-lg">
              {equipment.price} MAD
            </span>
            <span className="text-gray-500 text-sm"> / day</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs mt-2">
          <MapPin className="w-3 h-3" />
          <span>{equipment.distance} km away</span>
        </div>
      </div>
    </div>
  );
}
interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}
// Filter Chip Component
export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Filter by ${label}`}
      className={`px-5 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-all active:scale-95 ${
        active
          ? 'bg-[#0EA5E9] text-white shadow-md scale-105'
          : 'bg-white text-gray-700 border border-gray-200 hover:border-[#0EA5E9] hover:shadow-sm'
      }`}
    >
      {label}
    </button>
  );
}
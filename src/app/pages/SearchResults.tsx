import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { FilterChip } from '../components/FilterChip';
import { ResultCard } from '../components/ResultCard';
import { LocationSelector } from '../components/LocationSelector';
import { BottomNav } from '../components/BottomNav';
import { equipment, locations, SportType } from '../data/equipment';

type SortFilter = 'price' | 'available' | 'nearby' | null;
// Search Results Page Component
export function SearchResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const initialCategory = searchParams.get('category') as SportType | null;
  const initialLocation = searchParams.get('location') || locations[0];
  
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [sortFilter, setSortFilter] = useState<SortFilter>('price');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [nearbyOnly, setNearbyOnly] = useState(false);

  const filteredAndSortedEquipment = useMemo(() => {
    let results = equipment.filter((item) => {
      const matchesCategory = !initialCategory || item.type === initialCategory;
      const matchesLocation = item.location === selectedLocation;
      const matchesAvailable = !availableOnly || item.available;
      const matchesNearby = !nearbyOnly || item.distance <= 2;
      
      return matchesCategory && matchesLocation && matchesAvailable && matchesNearby;
    });

    // Sort results
    if (sortFilter === 'price') {
      results = [...results].sort((a, b) => a.price - b.price);
    } else if (sortFilter === 'nearby') {
      results = [...results].sort((a, b) => a.distance - b.distance);
    }

    return results;
  }, [initialCategory, selectedLocation, availableOnly, nearbyOnly, sortFilter]);

  const handleSortFilterClick = (filter: SortFilter) => {
    if (filter === 'price') {
      setSortFilter(sortFilter === 'price' ? null : 'price');
    } else if (filter === 'available') {
      setAvailableOnly(!availableOnly);
    } else if (filter === 'nearby') {
      setNearbyOnly(!nearbyOnly);
      if (!nearbyOnly) {
        setSortFilter('nearby');
      } else {
        setSortFilter(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-5 py-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 flex-1 text-center">
            Search Results
          </h1>
          <div className="w-10" />
        </div>

        {/* Location selector */}
        <div className="mb-4 flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
          <span className="text-sm text-gray-600">Location:</span>
          <div className="[&_button]:text-gray-900 [&_svg]:text-gray-700">
            <LocationSelector selected={selectedLocation} onSelect={setSelectedLocation} />
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
          <FilterChip
            label="Lowest Price"
            active={sortFilter === 'price'}
            onClick={() => handleSortFilterClick('price')}
          />
          <FilterChip
            label="Available Now"
            active={availableOnly}
            onClick={() => handleSortFilterClick('available')}
          />
          <FilterChip
            label="Near Me"
            active={nearbyOnly}
            onClick={() => handleSortFilterClick('nearby')}
          />
        </div>
      </div>

      {/* Results */}
      <div className="px-5 py-4">
        <p className="text-sm text-gray-600 mb-4">
          {filteredAndSortedEquipment.length} result{filteredAndSortedEquipment.length !== 1 ? 's' : ''} found
        </p>
        <div className="space-y-3">
          {filteredAndSortedEquipment.length > 0 ? (
            filteredAndSortedEquipment.map((item, index) => (
              <ResultCard
                key={item.id}
                equipment={item}
                highlight={index === 0 && sortFilter === 'price'}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium mb-2">No equipment found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

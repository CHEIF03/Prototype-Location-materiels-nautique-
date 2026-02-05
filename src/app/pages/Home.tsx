import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Search } from 'lucide-react';
import { CategoryFilter } from '../components/CategoryFilter';
import { EquipmentCard } from '../components/EquipmentCard';
import { LocationSelector } from '../components/LocationSelector';
import { BottomNav } from '../components/BottomNav';
import { equipment, locations, SportType } from '../data/equipment';

export function Home() {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [selectedCategory, setSelectedCategory] = useState<SportType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEquipment = equipment.filter((item) => {
    const matchesCategory = !selectedCategory || item.type === selectedCategory;
    const matchesLocation = item.location === selectedLocation;
    const matchesFeatured = item.featured;
    return matchesCategory && matchesLocation && matchesFeatured;
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedCategory) params.set('category', selectedCategory);
    params.set('location', selectedLocation);
    if (searchQuery) params.set('query', searchQuery);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#0EA5E9] px-5 pt-4 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <LocationSelector selected={selectedLocation} onSelect={setSelectedLocation} />
          <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <h2 className="text-sm text-gray-600 mb-3">Rent your board easily</h2>
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="What gear?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 outline-none text-gray-700 placeholder:text-gray-400"
            />
          </div>
          <button
            onClick={handleSearch}
            className="w-full mt-3 bg-[#0EA5E9] text-white py-2 rounded-lg font-medium hover:bg-[#0284C7] transition-colors"
          >
            Search
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 mt-6">
        <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
      </div>

      {/* Equipment List */}
      <div className="px-5 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {selectedCategory ? 'Filtered Results' : 'Beginner Friendly'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {filteredEquipment.length > 0 ? (
            filteredEquipment.map((item) => (
              <EquipmentCard key={item.id} equipment={item} onClick={handleSearch} />
            ))
          ) : (
            <div className="col-span-2 text-center py-8 text-gray-500">
              No equipment found for this category
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

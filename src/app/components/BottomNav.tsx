import { Search, Calendar, User, Info } from 'lucide-react';
import { useLocation } from 'react-router';

export function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Calendar, label: 'Bookings', path: '/bookings' },
    { icon: User, label: 'Account', path: '/account' },
    { icon: Info, label: 'Info', path: '/info' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path || (label === 'Search' && location.pathname === '/');
          return (
            <button
              key={label}
              className={`flex flex-col items-center gap-1 py-2 transition-colors ${
                isActive ? 'text-[#0EA5E9]' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const tabs = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'search', label: 'Search', icon: Search, path: '/search' },
  { id: 'saved', label: 'Saved', icon: Heart, path: null },
  { id: 'orders', label: 'Orders', icon: ShoppingBag, path: '/order' },
  { id: 'profile', label: 'Profile', icon: User, path: null },
];

export default function BottomNav({ active = 'home' }) {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleTab = (tab) => {
    if (tab.path) {
      navigate(tab.path);
    } else {
      showToast(`${tab.label} — coming soon!`, 'info');
    }
  };

  return (
    <div className="flex-shrink-0 bg-white border-t border-gray-100 flex items-center justify-around px-2 pt-2 pb-8">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => handleTab(tab)}
            className={`flex flex-col items-center gap-0.5 min-w-[48px] py-1 transition-colors ${
              isActive
                ? 'text-primary-500'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon
              className="w-[22px] h-[22px]"
              strokeWidth={isActive ? 2.5 : 1.8}
            />
            <span
              className={`text-[10px] leading-tight ${
                isActive ? 'font-semibold' : 'font-medium'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

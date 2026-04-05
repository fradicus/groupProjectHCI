import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  UtensilsCrossed,
  DollarSign,
  ChevronDown,
  Copy,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import BottomNav from '../components/BottomNav';

const FILTER_OPTIONS = {
  location: ['Current Location', 'Downtown', 'Uptown', 'Midtown', 'Brooklyn'],
  cuisine: ['All Cuisines', 'Italian', 'Chinese', 'Mexican', 'Indian', 'Japanese', 'American'],
  price: ['Any Price', '$', '$$', '$$$', '$$$$'],
};

const RECENT_SEARCHES = ['Pizza', 'Burgers', 'Chinese', 'Near Me'];

export default function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    location: 'Location',
    cuisine: 'Cuisine',
    price: 'Price',
  });
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      showToast('Enter a search term first', 'error');
    }
  };

  const handleFilterSelect = (type, value) => {
    setSelectedFilters((prev) => ({ ...prev, [type]: value }));
    setActiveDropdown(null);
    showToast(`${type.charAt(0).toUpperCase() + type.slice(1)}: "${value}"`, 'success');
  };

  const handleRecentSearch = (term) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText('www.finditapp.com/joinabcd');
    showToast('Referral link copied!', 'success');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-500 to-primary-600 pt-16 pb-6 px-6 rounded-b-[30px] flex-shrink-0">
        <h1 className="text-white text-[26px] text-center mb-5 tracking-wide">
          <span className="font-medium">Find</span>
          <span className="font-extrabold">IT</span>
        </h1>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-[18px] h-[18px]" />
          <input
            type="text"
            placeholder="Search for food or restaurants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-sm text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5">
        <p className="text-center text-gray-400 text-[11px] mt-4 mb-4">
          Discover the best food &amp; restaurants near you!
        </p>

        {/* Filter Buttons */}
        <div className="relative" ref={dropdownRef}>
          <div className="flex gap-2.5">
            <FilterButton
              icon={<MapPin className="w-3.5 h-3.5" />}
              iconBg="bg-red-100 text-red-500"
              label={selectedFilters.location}
              isActive={activeDropdown === 'location'}
              onClick={() =>
                setActiveDropdown(activeDropdown === 'location' ? null : 'location')
              }
            />
            <FilterButton
              icon={<UtensilsCrossed className="w-3.5 h-3.5" />}
              iconBg="bg-amber-100 text-amber-600"
              label={selectedFilters.cuisine}
              isActive={activeDropdown === 'cuisine'}
              onClick={() =>
                setActiveDropdown(activeDropdown === 'cuisine' ? null : 'cuisine')
              }
            />
            <FilterButton
              icon={<DollarSign className="w-3.5 h-3.5" />}
              iconBg="bg-green-100 text-green-600"
              label={selectedFilters.price}
              isActive={activeDropdown === 'price'}
              onClick={() =>
                setActiveDropdown(activeDropdown === 'price' ? null : 'price')
              }
            />
          </div>

          {activeDropdown && (
            <div className="dropdown-enter absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-30">
              {FILTER_OPTIONS[activeDropdown].map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterSelect(activeDropdown, option)}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="w-full mt-4 py-3 bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white font-bold rounded-xl shadow-md transition-all text-sm tracking-wider"
        >
          SEARCH
        </button>

        {/* Recent Searches */}
        <div className="mt-6">
          <h3 className="text-[13px] font-semibold text-gray-800 mb-3">
            Recent Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {RECENT_SEARCHES.map((term) => (
              <button
                key={term}
                onClick={() => handleRecentSearch(term)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-full text-xs font-medium text-gray-600 transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Invite Friends */}
        <div className="mt-6">
          <h3 className="text-[13px] font-semibold text-gray-800 mb-3">
            Invite Friends
          </h3>
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <div className="flex gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-xl flex items-center justify-center text-[28px] flex-shrink-0">
                👥
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[13px] text-gray-800 leading-tight">
                  Invite Friends
                  <br />
                  &amp; Get Rewards!
                </h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                  Share your referral link to earn rewards together.
                </p>
              </div>
            </div>
            <button
              onClick={() => showToast('Invite sent! (prototype)', 'success')}
              className="w-full mt-3 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Invite Now
            </button>
          </div>
        </div>

        {/* Referral Link */}
        <div className="mt-4 pb-4">
          <p className="text-[11px] font-medium text-gray-500 mb-2">
            Your Referral Link
          </p>
          <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
            <span className="flex-1 px-3 py-2.5 text-[11px] text-gray-500 truncate">
              www.finditapp.com/joinabcd
            </span>
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-[11px] font-semibold text-gray-700 transition-colors flex-shrink-0"
            >
              <Copy className="w-3 h-3" />
              Copy Link
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </div>
  );
}

function FilterButton({ icon, iconBg, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-[11px] font-medium transition-all ${
        isActive
          ? 'border-primary-400 bg-primary-50 text-primary-600 shadow-sm'
          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
      }`}
    >
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center ${iconBg}`}
      >
        {icon}
      </span>
      <span className="truncate max-w-[52px]">{label}</span>
      <ChevronDown
        className={`w-3 h-3 transition-transform flex-shrink-0 ${
          isActive ? 'rotate-180' : ''
        }`}
      />
    </button>
  );
}

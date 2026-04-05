import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  Heart,
  ChevronDown,
  MapPin,
  Star,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import BottomNav from '../components/BottomNav';

const RESTAURANTS = [
  {
    id: 1,
    name: "Mario's Pizza",
    rating: 4.5,
    reviews: 3100,
    distance: '0.5 mi',
    priceRange: '$5 - $20+',
    cuisine: 'Pizzas',
    tags: ['Cheese'],
    deliveryFee: '$2.8',
    gradient: 'from-orange-400 to-red-500',
    emoji: '🍕',
    cta: 'Order Now',
  },
  {
    id: 2,
    name: 'Slice Hub',
    rating: 4.2,
    reviews: 1200,
    distance: '1.1 mi',
    priceRange: '$5 - $18+',
    cuisine: 'Open',
    tags: [],
    deliveryFee: '',
    gradient: 'from-yellow-400 to-orange-500',
    emoji: '🍕',
    cta: 'Deliver',
  },
  {
    id: 3,
    name: 'Pizza Planet',
    rating: 4.3,
    reviews: 3200,
    distance: '1.1 mi',
    priceRange: '$5 - $18+',
    cuisine: 'Open',
    tags: [],
    deliveryFee: '',
    gradient: 'from-red-400 to-rose-500',
    emoji: '🍕',
    cta: 'Order',
  },
];

const FILTER_CHIPS = ['Location', 'Near Me', 'Delivery', 'Rating'];

const RATING_OPTIONS = ['Any Rating', '4+ Stars', '3+ Stars', '2+ Stars'];

export default function SearchResultsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || 'Pizza near me';
  const { showToast } = useToast();

  const [activeFilters, setActiveFilters] = useState(new Set(['Near Me']));
  const [savedIds, setSavedIds] = useState(new Set());
  const [showRatingDropdown, setShowRatingDropdown] = useState(false);

  const toggleFilter = (chip) => {
    if (chip === 'Rating') {
      setShowRatingDropdown((prev) => !prev);
      return;
    }
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(chip)) next.delete(chip);
      else next.add(chip);
      return next;
    });
  };

  const selectRating = (option) => {
    setShowRatingDropdown(false);
    if (option !== 'Any Rating') {
      setActiveFilters((prev) => new Set([...prev, 'Rating']));
    } else {
      setActiveFilters((prev) => {
        const next = new Set(prev);
        next.delete('Rating');
        return next;
      });
    }
    showToast(`Rating filter: ${option}`, 'success');
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Removed from saved', 'info');
      } else {
        next.add(id);
        showToast('Saved to favorites!', 'success');
      }
      return next;
    });
  };

  const handleCTA = (restaurant) => {
    if (restaurant.cta === 'Order Now' || restaurant.cta === 'Order') {
      navigate('/order');
    } else {
      showToast(`${restaurant.cta} from ${restaurant.name} — coming soon!`, 'info');
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-b from-red-600 to-red-700 pt-14 pb-4 px-4 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => navigate('/')}
            className="text-white/90 hover:text-white p-1 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-white text-lg flex-1 text-center pr-6">
            <span className="font-medium">Find</span>
            <span className="font-extrabold">IT</span>
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              defaultValue={query}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>
          <button
            onClick={() => showToast('Advanced filters panel (prototype)', 'info')}
            className="bg-white/20 hover:bg-white/30 text-white px-3 rounded-xl flex items-center gap-1.5 text-xs font-medium transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="relative px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar bg-white border-b border-gray-100 flex-shrink-0">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => toggleFilter(chip)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1 ${
              activeFilters.has(chip)
                ? 'bg-red-50 border-red-300 text-red-600'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            {chip}
            {chip === 'Rating' && <ChevronDown className="w-3 h-3" />}
          </button>
        ))}

        {showRatingDropdown && (
          <div className="dropdown-enter absolute top-full right-4 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-30 w-40">
            {RATING_OPTIONS.map((option) => (
              <button
                key={option}
                onClick={() => selectRating(option)}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Map Placeholder */}
        <div className="h-[150px] map-bg relative mx-4 mt-3 rounded-xl overflow-hidden border border-gray-200">
          {/* Road lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 150">
            <path
              d="M 0 60 Q 90 40, 180 65 T 360 50"
              fill="none"
              stroke="rgba(200, 210, 200, 0.6)"
              strokeWidth="12"
            />
            <path
              d="M 0 110 Q 120 130, 200 100 T 360 120"
              fill="none"
              stroke="rgba(200, 210, 200, 0.6)"
              strokeWidth="8"
            />
          </svg>

          {/* Map Pins */}
          <div className="absolute top-5 left-14">
            <MapPin className="w-7 h-7 text-red-500 fill-red-500 drop-shadow-md" />
          </div>
          <div className="absolute top-8 right-20">
            <MapPin className="w-7 h-7 text-red-500 fill-red-500 drop-shadow-md" />
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-4">
            <MapPin className="w-7 h-7 text-red-500 fill-red-500 drop-shadow-md" />
          </div>

          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-md px-2 py-0.5 text-[9px] text-gray-500 font-medium">
            Map View
          </div>
        </div>

        {/* Results Count */}
        <p className="px-4 py-2 text-[11px] text-gray-400 font-medium">
          Found {RESTAURANTS.length * 40} results for "{query}"
        </p>

        {/* Restaurant Cards */}
        <div className="px-4 space-y-3 pb-4">
          {RESTAURANTS.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 flex gap-3"
            >
              {/* Image */}
              <div
                className={`w-[76px] h-[76px] rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-[32px] flex-shrink-0 shadow-sm`}
              >
                {r.emoji}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-[13px] text-gray-800">
                    {r.name}
                  </h3>
                  <button
                    onClick={() => toggleSave(r.id)}
                    className="p-0.5"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        savedIds.has(r.id)
                          ? 'text-red-500 fill-red-500'
                          : 'text-gray-300 hover:text-gray-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Rating Row */}
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="inline-flex items-center gap-0.5 bg-emerald-500 text-white text-[10px] px-1.5 py-[2px] rounded font-bold">
                    {r.rating}
                    <Star className="w-2.5 h-2.5 fill-white" />
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {r.reviews.toLocaleString()} reviews
                  </span>
                  <span className="text-[10px] text-gray-400">
                    &middot; {r.distance}
                  </span>
                </div>

                {/* Price & Cuisine */}
                <p className="text-[10px] text-gray-400 mt-0.5">
                  {r.priceRange} &middot; {r.cuisine}
                </p>

                {/* Tags & CTA */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex gap-1 items-center">
                    {r.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-orange-50 text-orange-600 text-[9px] px-2 py-0.5 rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {r.deliveryFee && (
                      <span className="text-[10px] text-gray-500 font-medium">
                        {r.deliveryFee}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleCTA(r)}
                    className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-lg transition-colors"
                  >
                    {r.cta}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav active="search" />
    </div>
  );
}

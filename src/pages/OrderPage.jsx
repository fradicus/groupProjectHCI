import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Clock,
  Navigation2,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import BottomNav from '../components/BottomNav';

const ORDER_STATUSES = [
  'Order Placed',
  'Preparing',
  'Ready for pickup',
  'Picked Up',
  'Delivered',
];

export default function OrderPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [statusIndex, setStatusIndex] = useState(2);

  const handleCall = () => {
    showToast("Calling Tony's Pizza... (prototype)", 'info');
  };

  const handleConfirmPickup = () => {
    if (statusIndex < ORDER_STATUSES.length - 1) {
      setStatusIndex((prev) => prev + 1);
      showToast('Status updated!', 'success');
    } else {
      showToast('Order already completed!', 'info');
    }
  };

  const currentStatus = ORDER_STATUSES[statusIndex];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white pt-14 pb-3 px-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/search')}
            className="text-gray-600 hover:text-gray-800 p-1 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-gray-800 text-[15px] font-semibold flex-1 text-center pr-6">
            Restaurants &amp; Food
          </h1>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Restaurant Info */}
        <div className="bg-white px-5 py-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mt-0.5">
                <MapPin className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <h2 className="font-bold text-[15px] text-gray-800">
                  Tony's Pizza
                </h2>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Order Number: #0562347
                </p>
                <button
                  onClick={handleConfirmPickup}
                  className="text-[12px] text-teal-500 font-semibold mt-1.5 hover:text-teal-600 transition-colors"
                >
                  Confirm Pickup &gt;
                </button>
              </div>
            </div>
            <span className="text-[13px] font-semibold text-gray-500">
              3.2 mi
            </span>
          </div>
        </div>

        {/* Map Area */}
        <div className="mx-4 mt-4 h-[200px] map-bg rounded-2xl overflow-hidden border border-gray-200 relative">
          {/* Subtle road SVGs */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 360 200"
          >
            {/* Roads */}
            <path
              d="M 0 100 Q 60 100, 100 80 T 180 60 T 260 40 T 360 30"
              fill="none"
              stroke="rgba(200, 210, 200, 0.5)"
              strokeWidth="14"
            />
            <path
              d="M 0 160 Q 100 150, 180 130 T 360 100"
              fill="none"
              stroke="rgba(200, 210, 200, 0.5)"
              strokeWidth="10"
            />
            {/* Route line */}
            <path
              d="M 80 155 C 110 155, 130 120, 160 95 S 210 60, 260 55 S 290 50, 300 38"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="route-dash"
            />
          </svg>

          {/* "You" Marker */}
          <div className="absolute bottom-8 left-14 flex flex-col items-center">
            <div className="bg-blue-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-lg shadow-lg mb-1">
              You
            </div>
            <div className="w-4 h-4 bg-blue-500 rounded-full border-[3px] border-white shadow-md" />
          </div>

          {/* Restaurant Marker */}
          <div className="absolute top-4 right-10 flex flex-col items-center">
            <div className="bg-white text-gray-800 text-[9px] font-bold px-2.5 py-1 rounded-lg shadow-lg mb-1 border border-gray-100">
              Tony's Pizza
            </div>
            <MapPin className="w-7 h-7 text-red-500 fill-red-500 drop-shadow-lg" />
          </div>

          {/* Distance Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-gray-100">
            <span className="text-xs font-bold text-gray-700">3.2 mi</span>
          </div>
        </div>

        {/* Info Cards */}
        <div className="px-4 mt-4 flex gap-2.5">
          <div className="flex-1 bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
            <Navigation2 className="w-5 h-5 mx-auto text-gray-400 mb-1.5" />
            <p className="text-[10px] text-gray-400 font-medium">Arrival</p>
            <p className="text-[14px] font-bold text-gray-800 mt-0.5">
              2:00pm
            </p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
            <Clock className="w-5 h-5 mx-auto text-gray-400 mb-1.5" />
            <p className="text-[10px] text-gray-400 font-medium">Time</p>
            <p className="text-[14px] font-bold text-gray-800 mt-0.5">
              8 minutes
            </p>
          </div>
          <div
            className="flex-1 bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={handleCall}
          >
            <Phone className="w-5 h-5 mx-auto text-gray-400 mb-1.5" />
            <p className="text-[10px] text-gray-400 font-medium">Call</p>
            <p className="text-[14px] font-bold text-gray-800 mt-0.5">
              Restaurant
            </p>
          </div>
        </div>

        {/* Call Button */}
        <div className="px-4 mt-5">
          <button
            onClick={handleCall}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold rounded-2xl flex items-center justify-center gap-2.5 shadow-md transition-all text-[15px]"
          >
            <Phone className="w-5 h-5" />
            Call Restaurant
          </button>
        </div>

        {/* Order Status */}
        <div className="px-4 mt-5 pb-4">
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-[13px] font-semibold text-gray-700">
              Order Status:
            </h3>
            <p
              className={`text-lg font-bold mt-1 ${
                statusIndex >= 2 ? 'text-emerald-500' : 'text-amber-500'
              }`}
            >
              {currentStatus}
            </p>

            {/* Status Progress */}
            <div className="flex items-center gap-1 mt-3">
              {ORDER_STATUSES.map((s, i) => (
                <div key={s} className="flex-1 flex items-center">
                  <div
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      i <= statusIndex ? 'bg-emerald-400' : 'bg-gray-200'
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[8px] text-gray-400">Placed</span>
              <span className="text-[8px] text-gray-400">Delivered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav active="orders" />
    </div>
  );
}

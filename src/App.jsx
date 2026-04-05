import { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ToastContext from './context/ToastContext';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import OrderPage from './pages/OrderPage';

function ToastContainer({ toasts }) {
  return (
    <div className="absolute top-14 left-4 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-enter pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-lg ${
            toast.type === 'success'
              ? 'bg-emerald-500 text-white'
              : toast.type === 'error'
              ? 'bg-red-500 text-white'
              : 'bg-gray-800 text-white'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center p-4 md:p-8">
        {/* iPhone Frame */}
        <div className="relative w-[393px] h-[852px] bg-black rounded-[55px] p-[12px] shadow-[0_40px_80px_rgba(0,0,0,0.25)] flex-shrink-0">
          {/* Dynamic Island */}
          <div className="absolute top-[17px] left-1/2 -translate-x-1/2 w-[126px] h-[35px] bg-black rounded-[20px] z-50" />

          {/* Screen */}
          <div className="relative w-full h-full bg-white rounded-[44px] overflow-hidden">
            <ToastContainer toasts={toasts} />
            <div className="h-full">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/order" element={<OrderPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-gray-600 rounded-full" />
        </div>
      </div>
    </ToastContext.Provider>
  );
}

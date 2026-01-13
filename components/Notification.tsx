
import React from 'react';
import { useCart } from '../context/CartContext';

const Notification: React.FC = () => {
  const { notification } = useCart();

  if (!notification) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] animate-bounce-in">
      <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <span className="font-medium">{notification}</span>
      </div>
    </div>
  );
};

export default Notification;

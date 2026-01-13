
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex justify-end overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer Content */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-fade-in-right">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-zinc-900 tracking-tight">Your Basket</h2>
            <span className="bg-zinc-100 text-zinc-500 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest">
              {cart.length} Items
            </span>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-400 hover:text-zinc-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <div className="text-6xl mb-4">🛒</div>
              <p className="font-bold text-zinc-500">Your basket is empty</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-indigo-600 font-black text-xs uppercase tracking-widest"
              >
                Start Exploring
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const displayImage = item.image_front_small_url || item.image_url || `https://picsum.photos/seed/${item.code}/200/200`;
              return (
                <div key={item.code} className="flex gap-4 group">
                  <div className="w-20 h-20 bg-zinc-50 rounded-2xl p-2 flex-shrink-0 border border-zinc-100 flex items-center justify-center">
                    <img 
                      src={displayImage} 
                      alt={item.product_name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="flex-grow flex flex-col py-1">
                    <Link 
                      to={`/product/${item.code}`} 
                      onClick={() => setIsCartOpen(false)}
                      className="font-bold text-zinc-900 line-clamp-1 hover:text-indigo-600 transition-colors"
                    >
                      {item.product_name || 'Premium Item'}
                    </Link>
                    <p className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mt-1">
                      {item.code}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3 bg-zinc-50 rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.code, -1)}
                          className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md shadow-sm transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                        </button>
                        <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.code, 1)}
                          className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md shadow-sm transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.code)}
                        className="text-[10px] font-black text-rose-500 hover:text-rose-700 uppercase tracking-widest p-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-zinc-100 bg-zinc-50 space-y-4">
            <div className="flex items-center justify-between font-black text-zinc-900">
              <span className="text-sm uppercase tracking-widest text-zinc-400">Total Est.</span>
              <span className="text-xl tracking-tight">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full bg-zinc-900 text-white font-black py-4 rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-zinc-200 hover:shadow-indigo-200 active:scale-95 uppercase tracking-[0.2em] text-xs">
              Checkout Now
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-fade-in-right {
          animation: fade-in-right 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default CartDrawer;

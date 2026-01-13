
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Notification from './Notification';
import CartDrawer from './CartDrawer';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { totalItems, cartBounce, setIsCartOpen } = useCart();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc]">
      <header className="fixed top-0 left-0 right-0 z-[100] glass">
        <div className="max-w-screen-2xl mx-auto px-6 sm:px-12 lg:px-16 h-20 sm:h-24 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 sm:gap-6 group">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-zinc-900 rounded-[1rem] sm:rounded-[1.5rem] flex items-center justify-center text-white font-black text-xl sm:text-2xl italic shadow-2xl shadow-zinc-200 group-hover:bg-indigo-600 transition-all group-active:scale-95">
              FL
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl sm:text-3xl tracking-tighter text-zinc-900 group-hover:text-indigo-600 transition-colors leading-none mb-1">FoodLens</span>
              <span className="text-[8px] sm:text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] leading-none">Intelligence</span>
            </div>
          </Link>

          <nav className="flex items-center gap-6 sm:gap-12 lg:gap-20">
            <Link 
              to="/" 
              className={`hidden sm:block text-[10px] font-black uppercase tracking-[0.3em] transition-all relative py-2 ${location.pathname === '/' ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-900'}`}
            >
              Discover
              {location.pathname === '/' && <span className="absolute -bottom-2 left-0 w-full h-1 bg-indigo-600 rounded-full" />}
            </Link>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className={`relative flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 rounded-[1.25rem] sm:rounded-[1.5rem] bg-zinc-900 text-white hover:bg-indigo-600 transition-all group active:scale-95 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.2)] ${cartBounce ? 'animate-cart-pop' : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {totalItems > 0 && (
                <span className="text-xs sm:text-sm font-black tracking-tighter">{totalItems}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow pt-28 sm:pt-40 pb-20 sm:pb-32">
        {children}
      </main>

      <footer className="bg-zinc-950 text-zinc-500 py-24 sm:py-32 mt-20">
        <div className="max-w-screen-2xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
            <div className="lg:col-span-2 space-y-10">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-zinc-950 font-black italic">FL</div>
                <span className="text-white font-black text-2xl sm:text-3xl tracking-tighter">FoodLens Explorer</span>
              </div>
              <p className="text-base sm:text-lg leading-relaxed max-w-sm text-zinc-400 font-medium">
                Unlocking the secrets of the world's pantry. Providing transparent data for every conscious bite.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-black text-[10px] uppercase tracking-[0.4em] mb-10 sm:mb-12">Portal</h4>
              <ul className="space-y-4 sm:space-y-6 text-sm font-bold">
                <li><Link to="/" className="hover:text-white transition-colors">Home Library</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Dietary Standards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Open Database</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-black text-[10px] uppercase tracking-[0.4em] mb-10 sm:mb-12">System</h4>
              <ul className="space-y-4 sm:space-y-6 text-sm font-bold">
                <li><a href="#" className="hover:text-white transition-colors">About Project</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Shield</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Transparency Log</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 sm:pt-16 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-8 text-[9px] sm:text-[11px] font-black uppercase tracking-[0.4em]">
            <span className="text-zinc-700 text-center sm:text-left">© 2024 FoodLens. Built for global nutritional awareness.</span>
            <div className="flex gap-10 sm:gap-14">
              <a href="#" className="hover:text-white transition-colors">Twitter / X</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
      
      <CartDrawer />
      <Notification />
    </div>
  );
};

export default Layout;

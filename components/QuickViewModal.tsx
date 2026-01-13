
import React from 'react';
import { Product } from '../types';
import NutritionBadge from './NutritionBadge';
import NutrientBar from './NutrientBar';

interface Props {
  product: Product;
  onClose: () => void;
  onAddToCart: () => void;
}

const QuickViewModal: React.FC<Props> = ({ product, onClose, onAddToCart }) => {
  const nutrients = product.nutriments || {};
  const macros = [
    { key: 'energy-kcal_100g', label: 'Energy', unit: 'kcal', max: 800, color: 'bg-indigo-600' },
    { key: 'proteins_100g', label: 'Proteins', unit: 'g', max: 50, color: 'bg-emerald-500' },
    { key: 'carbohydrates_100g', label: 'Carbs', unit: 'g', max: 100, color: 'bg-amber-500' },
    { key: 'fat_100g', label: 'Fat', unit: 'g', max: 100, color: 'bg-rose-500' },
  ].filter(n => nutrients[n.key as keyof typeof nutrients] !== undefined);

  // Sync image logic with ProductCard
  const displayImage = product.image_front_small_url || product.image_url || `https://picsum.photos/seed/${product.code}/400/500`;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div 
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-scale-in flex flex-col md:flex-row max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-3 bg-zinc-100/80 backdrop-blur hover:bg-zinc-200 rounded-full transition-colors text-zinc-500 hover:text-zinc-900"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        {/* Media Side */}
        <div className="md:w-1/2 bg-zinc-50 flex items-center justify-center p-12 lg:p-16 border-r border-zinc-100 overflow-hidden">
          <img 
            src={displayImage} 
            alt={product.product_name}
            className="max-h-[300px] md:max-h-full w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Content Side */}
        <div className="md:w-1/2 p-10 lg:p-14 overflow-y-auto flex flex-col">
          <div className="flex items-center gap-4 mb-6">
            <NutritionBadge grade={product.nutrition_grades} />
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Grade Profile</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-[900] text-zinc-900 leading-tight tracking-tighter mb-4">
            {product.product_name || 'Standard Entry'}
          </h2>

          <div className="flex flex-wrap gap-2 mb-8">
            {product.categories?.split(',').slice(0, 3).map((cat, i) => (
              <span key={i} className="text-[9px] font-black text-zinc-400 uppercase tracking-widest px-3 py-1 bg-zinc-100 rounded-lg">
                {cat.trim()}
              </span>
            ))}
          </div>

          <div className="space-y-6 mb-10">
            {macros.map(n => (
              <NutrientBar key={n.key} label={n.label} value={nutrients[n.key as keyof typeof nutrients]} unit={n.unit} max={n.max} colorClass={n.color} />
            ))}
          </div>

          <div className="mt-auto pt-8 border-t border-zinc-100">
            <button 
              onClick={onAddToCart}
              className="w-full bg-zinc-900 text-white font-black py-7 rounded-[2rem] flex items-center justify-center gap-5 hover:bg-indigo-600 transition-all active:scale-[0.97] text-[13px] uppercase tracking-[0.35em] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_50px_-12px_rgba(79,70,229,0.3)]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              Add to Basket
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default QuickViewModal;

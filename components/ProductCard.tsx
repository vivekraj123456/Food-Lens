
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import NutritionBadge from './NutritionBadge';
import { useCart } from '../context/CartContext';
import QuickViewModal from './QuickViewModal';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { addToCart } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const displayImage = product.image_front_small_url || product.image_url || `https://picsum.photos/seed/${product.code}/400/500`;

  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <>
      <div className="group flex flex-col h-full bg-white rounded-[2.5rem] p-3 border border-zinc-100 shadow-sm hover:shadow-[0_40px_80px_-24px_rgba(0,0,0,0.12)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 relative">
        {/* Image Container */}
        <div className="relative aspect-[4/5] bg-zinc-50/50 rounded-[2rem] overflow-hidden group-hover:bg-white transition-colors duration-700">
          <Link to={`/product/${product.code}`} className="block h-full w-full">
            <div className={`w-full h-full p-6 sm:p-10 flex items-center justify-center transition-all duration-700 ease-in-out ${imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95 blur-sm'}`}>
              <img 
                src={displayImage} 
                alt={product.product_name}
                className="max-h-full max-w-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                onLoad={() => setImgLoaded(true)}
                loading="lazy"
                decoding="async"
              />
            </div>
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-10 h-10 border-2 border-zinc-200 border-t-indigo-600 rounded-full animate-spin opacity-40"></div>
              </div>
            )}
          </Link>
          
          {/* Quick View Button overlay */}
          <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsQuickViewOpen(true); }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-zinc-900 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-2xl border border-white hover:bg-zinc-900 hover:text-white"
          >
            Quick View
          </button>

          {/* Badges Overlay */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 scale-100 group-hover:scale-110 transition-transform duration-500">
            <NutritionBadge grade={product.nutrition_grades} />
          </div>

          {/* Quick Filter Indicators */}
          <div className="absolute bottom-4 left-4 flex gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
            {product.labels_tags?.includes('en:vegan') && (
              <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-emerald-600 text-[8px] font-black rounded-lg uppercase tracking-widest border border-white/50 shadow-sm">Vegan</span>
            )}
            {product.labels_tags?.includes('en:gluten-free') && (
              <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-indigo-600 text-[8px] font-black rounded-lg uppercase tracking-widest border border-white/50 shadow-sm">Gluten Free</span>
            )}
          </div>
        </div>
        
        {/* Detailed Content */}
        <div className="mt-6 px-3 flex-grow flex flex-col">
          <div className="flex items-center gap-2 mb-2">
             <div className="w-2 h-2 rounded-full bg-indigo-100 border border-indigo-200" />
             <div className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.35em] truncate">
               {product.categories?.split(',')[0] || 'Discovery Item'}
             </div>
          </div>
          
          <Link to={`/product/${product.code}`}>
            <h3 className="font-bold text-lg text-zinc-900 leading-tight line-clamp-2 min-h-[3rem] group-hover:text-indigo-600 transition-colors tracking-tighter">
              {product.product_name || 'Standard Registry SKU'}
            </h3>
          </Link>

          <div className="mt-8 mb-2">
             <button 
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`relative w-full font-black py-6 rounded-[1.5rem] flex items-center justify-center gap-4 transition-all active:scale-[0.96] text-[11px] uppercase tracking-[0.3em] overflow-hidden shadow-[0_15px_30px_-8px_rgba(0,0,0,0.15)] ${isAdded ? 'bg-emerald-500 text-white animate-cart-pop shadow-emerald-200' : 'bg-zinc-900 text-white hover:bg-indigo-600 hover:shadow-[0_25px_50px_-12px_rgba(79,70,229,0.35)]'}`}
             >
               {isAdded ? (
                 <>
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                   In Basket
                 </>
               ) : (
                 <>
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                   Add to Basket
                 </>
               )}
             </button>
          </div>
        </div>
      </div>

      {isQuickViewOpen && (
        <QuickViewModal 
          product={product} 
          onClose={() => setIsQuickViewOpen(false)} 
          onAddToCart={() => { handleAddToCart(); setIsQuickViewOpen(false); }}
        />
      )}
    </>
  );
};

export default ProductCard;


import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { fetchProductByBarcode } from '../services/api';
import NutritionBadge from '../components/NutritionBadge';
import NutrientBar from '../components/NutrientBar';
import { useCart } from '../context/CartContext';
import { ProductDetailSkeleton } from '../components/Skeleton';

const ProductDetailPage: React.FC = () => {
  const { barcode } = useParams<{ barcode: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const getDetails = async () => {
      if (!barcode) return;
      setLoading(true);
      try {
        const data = await fetchProductByBarcode(barcode);
        setProduct(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    getDetails();
  }, [barcode]);

  if (loading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <div className="max-w-screen-md mx-auto px-6 py-32 text-center animate-fade-in">
        <div className="text-8xl mb-10">🏜️</div>
        <h2 className="text-4xl font-black text-zinc-900 mb-4 tracking-tighter">Product Not Found</h2>
        <p className="text-zinc-500 mb-12 text-lg font-medium">The barcode <code className="bg-zinc-100 px-3 py-1 rounded-lg text-zinc-900 font-black">{barcode}</code> is missing from our records.</p>
        <Link to="/" className="inline-flex items-center gap-4 px-12 py-6 bg-zinc-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all shadow-2xl active:scale-95">
          Back to Explorer
        </Link>
      </div>
    );
  }

  const nutrients = product.nutriments || {};

  const macros = [
    { key: 'energy-kcal_100g', label: 'Energy', unit: 'kcal', max: 800, color: 'bg-indigo-600' },
    { key: 'proteins_100g', label: 'Proteins', unit: 'g', max: 50, color: 'bg-emerald-500' },
    { key: 'carbohydrates_100g', label: 'Carbs', unit: 'g', max: 100, color: 'bg-amber-500' },
    { key: 'fat_100g', label: 'Total Fat', unit: 'g', max: 100, color: 'bg-rose-500' },
  ].filter(n => nutrients[n.key as keyof typeof nutrients] !== undefined);

  const vitamins = [
    { key: 'vitamin-a_100g', label: 'Vitamin A', unit: 'mg', max: 2, color: 'bg-yellow-400' },
    { key: 'vitamin-c_100g', label: 'Vitamin C', unit: 'mg', max: 100, color: 'bg-orange-400' },
    { key: 'vitamin-d_100g', label: 'Vitamin D', unit: 'µg', max: 20, color: 'bg-sky-400' },
    { key: 'vitamin-b12_100g', label: 'Vitamin B12', unit: 'µg', max: 5, color: 'bg-purple-400' },
  ].filter(v => nutrients[v.key as keyof typeof nutrients] !== undefined);

  const BarcodeVisual = ({ code }: { code: string }) => {
    return (
      <div className="flex flex-col items-center gap-6 bg-white p-10 rounded-[2.5rem] border border-zinc-100 shadow-sm">
        <div className="flex items-end h-24 gap-[2px] overflow-hidden opacity-80">
          {code.split('').map((char, i) => {
            const width = (parseInt(char) % 3) + 1;
            const opacity = (parseInt(char) % 2) === 0 ? 'bg-zinc-900' : 'bg-zinc-300';
            return <div key={i} className={`${opacity} h-full`} style={{ width: `${width}px` }} />;
          })}
          {code.split('').reverse().map((char, i) => {
            const width = (parseInt(char) % 2) + 1;
            const opacity = (parseInt(char) % 3) === 0 ? 'bg-zinc-400' : 'bg-zinc-800';
            return <div key={i + 100} className={`${opacity} h-full`} style={{ width: `${width}px` }} />;
          })}
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] mb-1">Global SKU Registry</span>
          <span className="font-mono text-2xl font-bold tracking-[0.5em] text-zinc-900">{code}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-12 lg:px-16 animate-fade-in pb-20">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20 border-b border-zinc-100 pb-16">
        <div className="space-y-6 max-w-4xl">
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-zinc-400 hover:text-indigo-600 transition-colors font-black uppercase tracking-[0.4em] text-[10px]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
            Explorer / {product.categories?.split(',')[0] || 'Discovery'}
          </button>
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-[900] text-zinc-900 leading-[0.85] tracking-tighter">
            {product.product_name || 'Generic Selection'}
          </h1>
          <div className="flex items-center gap-4 text-zinc-400 font-black uppercase tracking-[0.4em] text-[10px]">
            <span className="text-indigo-600">Product Authenticated</span>
            <div className="w-1.5 h-1.5 bg-zinc-200 rounded-full" />
            <span>OpenFoodFacts Intelligence</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 md:mb-2">
           <div className="bg-white rounded-[1.75rem] px-8 py-5 flex items-center gap-8 border border-zinc-100 shadow-sm">
              <div className="flex flex-col items-center">
                <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1.5">Nutri-Score</span>
                <span className="text-xl font-black text-zinc-900 leading-none">Grade {product.nutrition_grades?.toUpperCase() || 'N/A'}</span>
              </div>
              <NutritionBadge grade={product.nutrition_grades} />
           </div>
           <button 
              onClick={() => addToCart(product)}
              className="group relative px-12 py-7 bg-zinc-900 text-white text-[11px] font-black rounded-[2rem] transition-all hover:bg-indigo-600 hover:shadow-[0_25px_50px_-12px_rgba(79,70,229,0.35)] hover:-translate-y-1 active:translate-y-0 active:scale-95 uppercase tracking-[0.3em] flex items-center justify-center gap-5 overflow-hidden shadow-[0_15px_30px_-8px_rgba(0,0,0,0.15)] whitespace-nowrap"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-110"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span>Add to Basket</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        {/* Visual Media Section */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
          <div 
            className={`bg-white rounded-[3.5rem] p-12 lg:p-20 border border-zinc-100 shadow-[0_40px_80px_-16px_rgba(0,0,0,0.06)] flex items-center justify-center relative overflow-hidden transition-all duration-700 cursor-zoom-in ${isZoomed ? 'cursor-zoom-out' : ''}`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img 
              src={product.image_url || `https://picsum.photos/seed/${product.code}/800/800`} 
              alt={product.product_name}
              className={`max-h-[450px] w-auto object-contain drop-shadow-3xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isZoomed ? 'scale-150' : 'scale-100'}`}
              loading="eager"
            />
            <div className="absolute top-8 left-8 flex flex-col gap-2">
              {product.labels_tags?.slice(0, 3).map(tag => (
                <span key={tag} className="px-3.5 py-1.5 bg-white/95 backdrop-blur-md border border-zinc-50 shadow-sm rounded-xl text-[8px] font-black uppercase tracking-widest text-zinc-400">
                  {tag.replace('en:', '').replace(/-/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Data Architecture Section */}
        <div className="lg:col-span-7 space-y-24 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-20">
            <div className="space-y-16">
              <div className="space-y-12">
                <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] pb-3 border-b border-zinc-50">Nutritional Core</h2>
                <div className="space-y-12">
                  {macros.map(n => (
                    <NutrientBar key={n.key} label={n.label} value={nutrients[n.key as keyof typeof nutrients]} unit={n.unit} max={n.max} colorClass={n.color} />
                  ))}
                </div>
              </div>

              {vitamins.length > 0 && (
                <div className="space-y-12">
                  <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] pb-3 border-b border-zinc-50">Vitamin Trace</h2>
                  <div className="space-y-12">
                    {vitamins.map(v => (
                      <NutrientBar key={v.key} label={v.label} value={nutrients[v.key as keyof typeof nutrients]} unit={v.unit} max={v.max} colorClass={v.color} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-16">
              <div className="space-y-8">
                <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] pb-3 border-b border-zinc-50">Taxonomy</h2>
                <div className="flex flex-wrap gap-2">
                  {product.categories?.split(',').slice(0, 8).map((cat, i) => (
                    <span key={i} className="px-4 py-2.5 bg-white text-zinc-500 text-[9px] font-bold rounded-xl border border-zinc-100 shadow-sm transition-colors hover:border-indigo-100">
                      {cat.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <section className="space-y-8">
                <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] pb-3 border-b border-zinc-50">Barcode Registry</h2>
                <BarcodeVisual code={product.code} />
              </section>
            </div>
          </div>

          {/* Audit Log / Composition Section */}
          <section className="space-y-10">
            <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] pb-3 border-b border-zinc-50">Composition Registry</h2>
            <div className="relative group overflow-hidden bg-white rounded-[3rem] border border-zinc-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.02)] transition-all duration-700">
              <div className="p-10 lg:p-14 space-y-10">
                <div className="flex items-center justify-between flex-wrap gap-6">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-900 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-zinc-900 uppercase tracking-[0.2em]">Ingredient Analysis</h3>
                      <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Full structural audit log</p>
                    </div>
                  </div>
                  <div className="px-5 py-2.5 bg-zinc-900 text-white rounded-xl shadow-lg">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em]">Status: Verified</span>
                  </div>
                </div>
                
                <div className="p-10 bg-zinc-50 rounded-[2.5rem] border border-zinc-100/80 leading-[2.4] relative">
                  <p className="text-zinc-600 font-semibold text-base sm:text-lg selection:bg-zinc-900 selection:text-white">
                    {product.ingredients_text ? (
                      product.ingredients_text
                    ) : (
                      <span className="italic opacity-40 font-medium">
                        Detailed structural composition pending final laboratory confirmation. Primary ingredient markers not yet finalized in the current audit cycle.
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-zinc-200 flex items-center justify-center text-[9px] font-black text-zinc-400">#{i}</div>
                    ))}
                  </div>
                  <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest italic">Standard Compliance: Documented Registry Entry</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

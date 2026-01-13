
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, Category, SortCriteria } from '../types';
import { fetchProducts, fetchCategories, fetchSuggestions } from '../services/api';
import ProductCard from '../components/ProductCard';
import BarcodeScanner from '../components/BarcodeScanner';
import { ProductCardSkeleton, CategorySkeleton, FilterSkeleton } from '../components/Skeleton';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sort, setSort] = useState<SortCriteria>('none');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [catsLoading, setCatsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  
  const [filterVegan, setFilterVegan] = useState(false);
  const [filterVegetarian, setFilterVegetarian] = useState(false);
  const [filterGlutenFree, setFilterGlutenFree] = useState(false);

  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const suggestionRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load Categories on Mount
  useEffect(() => {
    const loadCats = async () => {
      setCatsLoading(true);
      try {
        const cats = await fetchCategories();
        setCategories(cats);
      } catch (e) {
        console.error("Failed to load categories", e);
      } finally {
        setCatsLoading(false);
      }
    };
    loadCats();
  }, []);

  // REAL-TIME SEARCH LOGIC: 
  // 1. Debounce for Suggestions (fast)
  // 2. Debounce for actual Results (slightly slower to prevent API thrashing)
  useEffect(() => {
    const timeout = setTimeout(async () => {
      const trimmed = searchInput.trim();
      
      // Update suggestions
      if (trimmed.length >= 2) {
        setIsLoadingSuggestions(true);
        try {
          const res = await fetchSuggestions(trimmed);
          setSuggestions(res);
        } catch (e) {
          setSuggestions([]);
        } finally {
          setIsLoadingSuggestions(false);
        }
      } else {
        setSuggestions([]);
        setIsLoadingSuggestions(false);
      }

      // Update actual search results in real-time if not a barcode
      if (!/^\d{8,14}$/.test(trimmed)) {
        setSearch(trimmed);
      }
    }, 400); // 400ms debounce for production balance between speed and server load

    return () => clearTimeout(timeout);
  }, [searchInput]);

  // Handle outside clicks for suggestions
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(e.target as Node) && !inputRef.current?.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const loadData = useCallback(async (isFresh = false) => {
    if (loading && !isFresh) return;
    setLoading(true);
    try {
      const currentPage = isFresh ? 1 : page;
      const { products: newProducts } = await fetchProducts(currentPage, search, selectedCategory);
      
      setProducts(prev => isFresh ? newProducts : [...prev, ...newProducts]);
      setHasMore(newProducts.length > 0);
      setPage(prev => isFresh ? 2 : prev + 1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [page, search, selectedCategory, loading]);

  // When search or category changes, reset and fetch fresh
  useEffect(() => {
    loadData(true);
  }, [search, selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    
    // Check if user is navigating via keyboard suggestions
    if (activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]) {
      const selected = suggestions[activeSuggestionIndex];
      setSearchInput(selected);
      setSearch(selected);
      setShowSuggestions(false);
    } else if (/^\d{8,14}$/.test(trimmed)) {
      // Direct barcode search
      navigate(`/product/${trimmed}`);
    } else {
      // Normal search
      setSearch(trimmed);
      setShowSuggestions(false);
    }
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setShowSuggestions(true);
      setActiveSuggestionIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  const selectSuggestion = (val: string) => {
    setSearchInput(val);
    setSearch(val);
    setShowSuggestions(false);
    setActiveSuggestionIndex(-1);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearch('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  // Filter & Sort Logic
  const filteredProducts = React.useMemo(() => {
    return products.filter(p => {
      if (filterVegan && !p.labels_tags?.includes('en:vegan')) return false;
      if (filterVegetarian && !p.labels_tags?.includes('en:vegetarian')) return false;
      if (filterGlutenFree && !p.labels_tags?.includes('en:gluten-free')) return false;
      return true;
    });
  }, [products, filterVegan, filterVegetarian, filterGlutenFree]);

  const sortedProducts = React.useMemo(() => {
    const list = [...filteredProducts];
    switch (sort) {
      case 'name_asc': 
        return list.sort((a, b) => (a.product_name || '').localeCompare(b.product_name || ''));
      case 'name_desc': 
        return list.sort((a, b) => (b.product_name || '').localeCompare(a.product_name || ''));
      case 'grade_asc': 
        return list.sort((a, b) => (a.nutrition_grades || 'z').localeCompare(b.nutrition_grades || 'z'));
      case 'grade_desc': 
        return list.sort((a, b) => (b.nutrition_grades || ' ').localeCompare(a.nutrition_grades || ' '));
      default: 
        return list;
    }
  }, [filteredProducts, sort]);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 sm:px-12 lg:px-16">
      {isScannerOpen && <BarcodeScanner onResult={(b) => { setIsScannerOpen(false); navigate(`/product/${b}`); }} onClose={() => setIsScannerOpen(false)} />}
      
      <div className="max-w-4xl mb-12 lg:mb-20">
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-[900] text-zinc-900 tracking-tighter leading-[0.85] mb-8">
          Decode your <br/>
          <span className="text-indigo-600">Daily diet.</span>
        </h1>
        <p className="text-zinc-500 text-lg lg:text-2xl font-medium leading-relaxed max-w-2xl">
          Search the world's largest open food database. Get instant nutritional insight and scan barcodes on the fly.
        </p>
      </div>

      <div className="relative z-50 mb-20">
        <div className="bg-white rounded-[2.5rem] border border-zinc-200/60 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)] p-3">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            <div className="flex-grow relative group">
              <form onSubmit={handleSearchSubmit} className="h-full">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-zinc-300 group-focus-within:text-indigo-600 transition-colors pointer-events-none">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <input 
                  ref={inputRef}
                  type="text" 
                  placeholder="Search products or paste barcode..."
                  className="w-full h-16 pl-16 pr-12 bg-transparent rounded-2xl outline-none font-bold text-zinc-900 placeholder:text-zinc-400 transition-all text-lg"
                  value={searchInput}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setActiveSuggestionIndex(-1);
                    setShowSuggestions(true);
                  }}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                />
                
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  {isLoadingSuggestions && (
                    <div className="w-5 h-5 border-2 border-zinc-100 border-t-indigo-600 rounded-full animate-spin"></div>
                  )}
                  {searchInput && (
                    <button 
                      type="button" 
                      onClick={clearSearch}
                      className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-300 hover:text-zinc-600 transition-all"
                      title="Clear Search"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                  )}
                </div>
                
                {showSuggestions && suggestions.length > 0 && (
                  <div ref={suggestionRef} className="absolute z-[60] top-[120%] left-0 w-full bg-white border border-zinc-200 rounded-3xl shadow-2xl overflow-hidden animate-fade-in p-2 ring-1 ring-zinc-100">
                    <div className="px-5 py-3 border-b border-zinc-50">
                      <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Recommended Registry Entries</span>
                    </div>
                    {suggestions.map((s, i) => (
                      <button 
                        key={i} 
                        type="button" 
                        onMouseEnter={() => setActiveSuggestionIndex(i)}
                        onClick={() => selectSuggestion(s)} 
                        className={`w-full text-left px-6 py-4 transition-colors rounded-2xl text-sm font-bold flex items-center justify-between group/item ${i === activeSuggestionIndex ? 'bg-zinc-900 text-white shadow-xl shadow-zinc-200' : 'hover:bg-zinc-50 text-zinc-800'}`}
                      >
                        <span>{s}</span>
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          width="16" 
                          height="16" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="3.5" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                          className={`opacity-0 transition-all ${i === activeSuggestionIndex ? 'opacity-100 translate-x-0' : 'group-hover/item:opacity-40 -translate-x-2 group-hover/item:translate-x-0'}`}
                        >
                          <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                        </svg>
                      </button>
                    ))}
                  </div>
                )}
              </form>
            </div>

            <div className="hidden lg:block w-px h-10 bg-zinc-100 self-center"></div>

            <button 
              onClick={() => setIsScannerOpen(!isScannerOpen)} 
              className="flex items-center justify-center gap-3 px-10 h-16 rounded-[1.5rem] font-black text-xs uppercase tracking-widest bg-zinc-900 text-white hover:bg-indigo-600 transition-all active:scale-95 shadow-xl shadow-zinc-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect width="10" height="10" x="7" y="7" rx="1"/></svg>
              <span>Scan Barcode</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center gap-6">
          {catsLoading ? (
            <CategorySkeleton />
          ) : (
            <div className="flex w-full sm:w-auto bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200/50">
              <select 
                className="flex-grow bg-transparent pl-4 pr-10 py-3 outline-none font-black text-[10px] uppercase tracking-widest text-zinc-500 appearance-none cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Categories</option>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
              <div className="w-px bg-zinc-200 my-2 mx-2"></div>
              <select 
                className="flex-grow bg-transparent pl-4 pr-10 py-3 outline-none font-black text-[10px] uppercase tracking-widest text-zinc-500 appearance-none cursor-pointer"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortCriteria)}
              >
                <option value="none">Sort By</option>
                <option value="name_asc">A to Z</option>
                <option value="grade_asc">Best Score</option>
                <option value="grade_desc">Lower Score</option>
              </select>
            </div>
          )}

          {catsLoading ? (
            <FilterSkeleton />
          ) : (
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 w-full sm:w-auto">
              <label className="flex items-center gap-3 cursor-pointer group px-5 py-3 bg-white border border-zinc-200 rounded-2xl hover:border-indigo-600 transition-all flex-grow sm:flex-grow-0 justify-center">
                <input type="checkbox" checked={filterVegan} onChange={() => setFilterVegan(!filterVegan)} className="w-5 h-5 rounded-md border-zinc-300 text-indigo-600 focus:ring-0 cursor-pointer" />
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] group-hover:text-zinc-900 transition-colors">Vegan</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group px-5 py-3 bg-white border border-zinc-200 rounded-2xl hover:border-indigo-600 transition-all flex-grow sm:flex-grow-0 justify-center">
                <input type="checkbox" checked={filterVegetarian} onChange={() => setFilterVegetarian(!filterVegetarian)} className="w-5 h-5 rounded-md border-zinc-300 text-indigo-600 focus:ring-0 cursor-pointer" />
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] group-hover:text-zinc-900 transition-colors">Veggie</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group px-5 py-3 bg-white border border-zinc-200 rounded-2xl hover:border-indigo-600 transition-all flex-grow sm:flex-grow-0 justify-center">
                <input type="checkbox" checked={filterGlutenFree} onChange={() => setFilterGlutenFree(!filterGlutenFree)} className="w-5 h-5 rounded-md border-zinc-300 text-indigo-600 focus:ring-0 cursor-pointer" />
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] group-hover:text-zinc-900 transition-colors">No Gluten</span>
              </label>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10 lg:gap-14">
        {products.length === 0 && loading ? (
          Array.from({ length: 10 }).map((_, i) => <ProductCardSkeleton key={i} />)
        ) : (
          sortedProducts.map((p, idx) => (
            <ProductCard key={`${p.code}-${idx}`} product={p} />
          ))
        )}
      </div>

      {loading && (
        <div className="mt-32 flex flex-col items-center justify-center gap-8">
          <div className="w-16 h-16 border-[5px] border-zinc-100 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="text-zinc-400 font-black uppercase tracking-[0.4em] text-[10px]">Curating Collection</p>
        </div>
      )}

      {!loading && hasMore && sortedProducts.length > 0 && (
        <div className="mt-32 flex justify-center">
          <button 
            onClick={() => loadData()}
            className="px-24 py-7 bg-zinc-900 text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-[2rem] hover:bg-indigo-600 shadow-2xl shadow-zinc-200 transition-all active:scale-95"
          >
            Load More Results
          </button>
        </div>
      )}

      {!loading && sortedProducts.length === 0 && (
        <div className="mt-32 text-center py-20 bg-zinc-50 rounded-[3rem] border-2 border-dashed border-zinc-200 animate-fade-in">
           <div className="text-6xl mb-6">🏜️</div>
           <h3 className="text-2xl font-black text-zinc-900 mb-2">No Products Found</h3>
           <p className="text-zinc-500 font-medium">Try adjusting your filters or search query.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;

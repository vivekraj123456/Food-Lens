
import { Product, Category } from '../types';

const BASE_URL = 'https://world.openfoodfacts.org';

/**
 * Optimized fields for grid views to minimize payload and speed up initial render.
 */
const LITE_FIELDS = [
  'code', 
  'product_name', 
  'image_front_small_url', 
  'nutrition_grades', 
  'categories', 
  'labels_tags'
].join(',');

/**
 * Full field set for deep-dive product analysis.
 */
const RICH_FIELDS = [
  'code', 
  'product_name', 
  'image_url', 
  'image_front_small_url', 
  'categories', 
  'ingredients_text', 
  'nutrition_grades', 
  'nutriments', 
  'labels', 
  'labels_tags'
].join(',');

export const fetchProducts = async (page: number = 1, search: string = '', category: string = ''): Promise<{ products: Product[], total: number }> => {
  let url = '';
  // Always use lite fields for listing requests
  const fields = LITE_FIELDS;
  
  if (category) {
    // Correct URL structure for category filtering
    url = `${BASE_URL}/category/${category}.json?page=${page}&fields=${fields}`;
  } else if (search) {
    url = `${BASE_URL}/cgi/search.pl?search_terms=${encodeURIComponent(search)}&json=true&page=${page}&fields=${fields}`;
  } else {
    // Default to popular/trending items for the discover page
    url = `${BASE_URL}/cgi/search.pl?search_terms=&json=true&page=${page}&sort_by=unique_scans_n&fields=${fields}`;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();
    
    return {
      products: data.products || [],
      total: data.count || 0
    };
  } catch (error) {
    console.error("API Error in fetchProducts:", error);
    return { products: [], total: 0 };
  }
};

export const fetchSuggestions = async (term: string): Promise<string[]> => {
  if (!term || term.length < 2) return [];
  try {
    const url = `${BASE_URL}/cgi/suggest.pl?term=${encodeURIComponent(term)}`;
    const response = await fetch(url);
    if (!response.ok) return [];
    return await response.json();
  } catch (e) {
    return [];
  }
};

export const fetchProductByBarcode = async (barcode: string): Promise<Product | null> => {
  const url = `${BASE_URL}/api/v2/product/${barcode}.json?fields=${RICH_FIELDS}`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    return data.status === 'success' || data.status === 1 ? data.product : null;
  } catch (error) {
    console.error("API Error in fetchProductByBarcode:", error);
    return null;
  }
};

export const fetchCategories = async (): Promise<Category[]> => {
  const url = `${BASE_URL}/categories.json?json=true`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    
    // Improved category filtering: include canonical en: prefixed IDs
    return (data.tags || [])
      .filter((t: any) => t.name && t.products > 5000)
      .slice(0, 50)
      .map((tag: any) => ({
        id: tag.id, // Keeping the full ID (e.g. 'en:beverages') for correct API routing
        name: tag.name,
        url: tag.url
      }));
  } catch (error) {
    console.error("API Error in fetchCategories:", error);
    return [];
  }
};

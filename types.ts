
export interface Product {
  code: string;
  product_name: string;
  image_url?: string;
  image_front_small_url?: string;
  categories?: string;
  ingredients_text?: string;
  nutrition_grades?: 'a' | 'b' | 'c' | 'd' | 'e';
  nutriments?: {
    "energy-kcal_100g"?: number;
    fat_100g?: number;
    "saturated-fat_100g"?: number;
    "monounsaturated-fat_100g"?: number;
    "polyunsaturated-fat_100g"?: number;
    "trans-fat_100g"?: number;
    sugars_100g?: number;
    proteins_100g?: number;
    salt_100g?: number;
    carbohydrates_100g?: number;
    fiber_100g?: number;
    cholesterol_100g?: number;
    // Vitamins
    "vitamin-a_100g"?: number;
    "vitamin-c_100g"?: number;
    "vitamin-d_100g"?: number;
    "vitamin-e_100g"?: number;
    "vitamin-b1_100g"?: number;
    "vitamin-b2_100g"?: number;
    "vitamin-b6_100g"?: number;
    "vitamin-b12_100g"?: number;
    // Minerals
    calcium_100g?: number;
    iron_100g?: number;
    magnesium_100g?: number;
    potassium_100g?: number;
    sodium_100g?: number;
    zinc_100g?: number;
    phosphorus_100g?: number;
    iodine_100g?: number;
    selenium_100g?: number;
  };
  labels?: string;
  labels_tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  url: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type SortCriteria = 'name_asc' | 'name_desc' | 'grade_asc' | 'grade_desc' | 'none';

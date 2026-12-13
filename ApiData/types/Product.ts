export interface Nutriments {
    'energy-kcal_100g'?: number;
    sugars_100g?: number;
    fat_100g?: number;
    'saturated-fat_100g'?: number;
    salt_100g?: number;
    proteins_100g?: number;
    fiber_100g?: number;
}

export interface Product {
    product_name?: string;
    brands?: string;
    image_front_small_url?: string;
    nutriscore_grade?: string;
    nutriments: Nutriments;
}

export interface ProductResponse {
    status: 0 | 1;
    product?: Product;
}
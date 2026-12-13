import { Product, ProductResponse } from '../types/Product';

const FIELDS = 'product_name,brands,image_front_small_url,nutriscore_grade,nutriments';

export async function fetchProduct(barcode: string): Promise<Product | null> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=${FIELDS}`);
  if (!res.ok) throw new Error('Verkkovirhe');
  const data: ProductResponse = await res.json();
  return data.status === 1 && data.product ? data.product : null;
}
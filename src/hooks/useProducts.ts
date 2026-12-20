import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export type CurrencyCode = 'USD' | 'EUR' | 'MAD';

export const formatPrice = (price: number | string, currency: CurrencyCode = 'USD'): string => {
  const numeric = typeof price === 'number' ? price : parseFloat(String(price).replace(/[^0-9.-]/g, ''));
  const value = Number.isFinite(numeric) ? numeric : 0;
  if (currency === 'EUR') return `€${value}`;
  if (currency === 'MAD') return `${value} DH`;
  return `$${value}`;
};

export interface Product {
  id: number;
  name: string;
  collection: string;
  price: string;
  currency?: CurrencyCode;
  image_url?: string;
  image: string;
  images?: string[];
  description?: string;
  sizes?: string[];
  status?: string;
  created_at?: string;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      const mappedProducts: Product[] = (data || []).map((item) => {
        return {
          id: item.id,
          name: item.name,
          collection: item.collection || '',
          price: formatPrice(item.price, item.currency || 'USD'),
          currency: (item.currency || 'USD') as CurrencyCode,
          image_url: item.image_url || '',
          image: item.image_url || item.images?.[0] || '',
          images: item.images || [],
          description: item.description || '',
          sizes: item.sizes || [],
          status: item.status || '',
          created_at: item.created_at
        };
      });

      setProducts(mappedProducts);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    const channel = supabase
      .channel('public:products')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { products, loading, error, refetch: fetchProducts };
}

import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        let data = res.data;
        if (category) {
          data = data.filter((p: Product) => p.category.toLowerCase() === category.toLowerCase());
        }
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-bold mb-8 text-center">
        {category ? `${category.charAt(0).toUpperCase() + category.slice(1)}s` : 'All Collection'}
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Categories</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/shop" className={!category ? 'text-primary font-medium' : ''}>See all categories</Link></li>
                <li><Link to="/shop?category=Lace Frontal - Closure - Wig" className={category === 'Lace Frontal - Closure - Wig' ? 'text-primary font-medium' : ''}>Lace Frontal - Closure - Wig</Link></li>
                <li><Link to="/shop?category=Keratin Hair" className={category === 'Keratin Hair' ? 'text-primary font-medium' : ''}>Keratin Hair</Link></li>
                <li><Link to="/shop?category=Tape Hair" className={category === 'Tape Hair' ? 'text-primary font-medium' : ''}>Tape Hair</Link></li>
                <li><Link to="/shop?category=Bulk Hair Bundles" className={category === 'Bulk Hair Bundles' ? 'text-primary font-medium' : ''}>Bulk Hair Bundles</Link></li>
                <li><Link to="/shop?category=Virgin Hair Unprocessed" className={category === 'Virgin Hair Unprocessed' ? 'text-primary font-medium' : ''}>Virgin Hair Unprocessed</Link></li>
                <li><Link to="/shop?category=Raw Hair" className={category === 'Raw Hair' ? 'text-primary font-medium' : ''}>Raw Hair</Link></li>
                <li><Link to="/shop?category=Ungrouped" className={category === 'Ungrouped' ? 'text-primary font-medium' : ''}>Ungrouped</Link></li>
              </ul>
            </div>
            {/* Add more filters like length, texture here later */}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <Link key={product._id} to={`/product/${product._id}`}>
                  <Card className="h-full overflow-hidden hover:shadow-md transition-shadow border-none bg-nude-50/50">
                    <div className="aspect-[4/5] overflow-hidden bg-muted">
                      <img 
                        src={product.images[0] || 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=400&auto=format&fit=crop'} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-serif font-medium text-lg truncate">{product.name}</h3>
                      <p className="text-muted-foreground mt-1">${product.price.toFixed(2)}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

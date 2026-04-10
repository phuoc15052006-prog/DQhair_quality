import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data.slice(0, 6)); // Show top 6 products
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-image.png" 
            alt="DQ Hair Logo" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            Vietnam Raw Hair Factory
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
            Premium quality raw hair, wholesale supply. Elevate your beauty with our luxurious, authentic Vietnamese hair extensions and wigs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="lg" className="w-full sm:w-auto bg-[#dcb914] hover:bg-[#c2a311] text-white border-none">
                Shop Collection
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#dcb914] text-[#dcb914] hover:bg-[#dcb914] hover:text-white">
                Wholesale Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="font-serif text-3xl font-bold text-center mb-12">Featured Products</h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-lg"></div>
            ))}
          </div>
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
        <div className="mt-12 text-center">
          <Link to="/shop">
            <Button variant="outline" className="border-[#dcb914] text-[#dcb914] hover:bg-[#dcb914] hover:text-white">
              View All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-nude-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-12">Why Choose DQ Hair?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-xl mb-3">100% Raw Human Hair</h3>
              <p className="text-muted-foreground">Unprocessed, cut directly from single donors. Cuticles aligned for tangle-free longevity.</p>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-3">Factory Direct Pricing</h3>
              <p className="text-muted-foreground">No middlemen. We source and manufacture in Vietnam to bring you the best wholesale prices.</p>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-3">Global Shipping</h3>
              <p className="text-muted-foreground">Fast and reliable shipping worldwide via DHL/FedEx. Secure payments via Stripe & PayPal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

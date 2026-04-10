import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { useCartStore } from '../store/cart';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  options: { name: string; values: string[] }[];
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/products/${id}`);
        setProduct(res.data);
        // Initialize options
        const initialOpts: Record<string, string> = {};
        res.data.options?.forEach((opt: any) => {
          if (opt.values.length > 0) initialOpts[opt.name] = opt.values[0];
        });
        setSelectedOptions(initialOpts);
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=400&auto=format&fit=crop',
      quantity,
      selectedOptions
    });
    navigate('/cart');
  };

  if (loading) return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  if (!product) return <div className="container mx-auto px-4 py-12 text-center">Product not found</div>;

  const images = product.images.length > 0 ? product.images : ['https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=800&auto=format&fit=crop'];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/5] bg-muted rounded-lg overflow-hidden">
            <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`w-20 h-24 shrink-0 rounded-md overflow-hidden border-2 ${activeImage === idx ? 'border-nude-900' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl text-nude-800 font-medium mb-6">${product.price.toFixed(2)}</p>
          
          <div className="prose prose-sm text-muted-foreground mb-8">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6 mb-8">
            {product.options?.map(opt => (
              <div key={opt.name}>
                <h3 className="font-medium mb-3">{opt.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {opt.values.map(val => (
                    <button
                      key={val}
                      onClick={() => setSelectedOptions(prev => ({ ...prev, [opt.name]: val }))}
                      className={`px-4 py-2 border rounded-md text-sm transition-colors ${
                        selectedOptions[opt.name] === val 
                          ? 'border-nude-900 bg-nude-900 text-white' 
                          : 'border-input hover:border-nude-900'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <h3 className="font-medium mb-3">Quantity</h3>
              <div className="flex items-center border rounded-md w-32">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-muted">-</button>
                <span className="flex-1 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-muted">+</button>
              </div>
            </div>
          </div>

          <Button size="lg" className="w-full bg-nude-900 hover:bg-nude-800 text-white" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

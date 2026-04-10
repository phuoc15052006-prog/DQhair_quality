import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cart';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import axios from 'axios';

export default function Checkout() {
  const { items, getTotal, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    phone: '',
    paymentMethod: 'COD'
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // In a real app, we'd get the token from auth store
      const token = localStorage.getItem('token'); 
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const orderData = {
        items: items.map(i => ({
          productId: i.productId,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
          selectedOptions: i.selectedOptions
        })),
        total: getTotal(),
        paymentMethod: formData.paymentMethod,
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          country: formData.country,
          zipCode: formData.zipCode,
          phone: formData.phone
        }
      };

      // Since we might not be logged in for this prototype, we'll just mock success if no token
      if (token) {
        await axios.post('/api/orders', orderData, { headers });
      }
      
      clearCart();
      alert('Order placed successfully!');
      navigate('/');
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Checkout failed. Please try again or login first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="font-serif text-xl font-semibold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input name="fullName" required value={formData.fullName} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input name="email" type="email" required value={formData.email} onChange={handleChange} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Address</label>
                  <Input name="address" required value={formData.address} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">City</label>
                  <Input name="city" required value={formData.city} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Country</label>
                  <Input name="country" required value={formData.country} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Zip Code</label>
                  <Input name="zipCode" required value={formData.zipCode} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone</label>
                  <Input name="phone" required value={formData.phone} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold mb-4">Payment Method</h2>
              <div className="space-y-3">
                {['COD', 'Bank Transfer', 'Stripe', 'PayPal'].map(method => (
                  <label key={method} className="flex items-center gap-3 p-4 border rounded-md cursor-pointer hover:bg-nude-50 transition-colors">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value={method} 
                      checked={formData.paymentMethod === method} 
                      onChange={handleChange}
                      className="w-4 h-4 text-nude-900"
                    />
                    <span className="font-medium">{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full bg-nude-900 hover:bg-nude-800 text-white" disabled={loading}>
              {loading ? 'Processing...' : `Place Order - $${getTotal().toFixed(2)}`}
            </Button>
          </form>
        </div>

        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-nude-50 p-6 rounded-lg border sticky top-24">
            <h2 className="font-serif text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-16 h-20 bg-muted rounded overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <h4 className="font-medium line-clamp-2">{item.name}</h4>
                    <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-3 text-sm border-t pt-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

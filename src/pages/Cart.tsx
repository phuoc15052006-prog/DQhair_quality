import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cart';
import { Button } from '../components/ui/button';
import { Trash2, MessageCircle, Mail } from 'lucide-react';

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold mb-6">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any items to your cart yet.</p>
        <Link to="/shop">
          <Button size="lg" className="bg-[#dcb914] hover:bg-[#c2a311] text-white">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  // Generate order text for WhatsApp/Email
  const generateOrderText = () => {
    let text = "Hello DQ HAIR, I would like to place an order:\n\n";
    items.forEach((item, index) => {
      text += `${index + 1}. ${item.name} (x${item.quantity})\n`;
      const options = Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ');
      if (options) {
        text += `   Options: ${options}\n`;
      }
      text += `   Price: $${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    text += `Total Estimated: $${getTotal().toFixed(2)}\n\n`;
    text += "Please let me know the shipping cost and payment details. Thank you!";
    return text;
  };

  const whatsappText = encodeURIComponent(generateOrderText());
  const emailSubject = encodeURIComponent("New Order Inquiry - DQ HAIR");
  const emailBody = encodeURIComponent(generateOrderText());

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-6 border-b pb-6">
              <div className="w-24 h-32 bg-muted rounded-md overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between mb-1">
                    <h3 className="font-serif font-medium text-lg"><Link to={`/product/${item.productId}`}>{item.name}</Link></h3>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    {Object.entries(item.selectedOptions).map(([key, val]) => (
                      <p key={key}>{key}: {val}</p>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border rounded-md w-28">
                    <button onClick={() => updateQuantity(item.productId, item.selectedOptions, Math.max(1, item.quantity - 1))} className="px-3 py-1 hover:bg-muted">-</button>
                    <span className="flex-1 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.selectedOptions, item.quantity + 1)} className="px-3 py-1 hover:bg-muted">+</button>
                  </div>
                  <button onClick={() => removeItem(item.productId, item.selectedOptions)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-nude-50 p-6 rounded-lg border">
            <h2 className="font-serif text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated by support</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <a href={`https://wa.me/84964882195?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" className="block">
                <Button size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2">
                  <MessageCircle className="h-5 w-5" /> Order via WhatsApp
                </Button>
              </a>
              <a href={`mailto:admin@dqhairvn.com?subject=${emailSubject}&body=${emailBody}`} className="block">
                <Button size="lg" variant="outline" className="w-full border-black text-black hover:bg-black hover:text-white flex items-center justify-center gap-2">
                  <Mail className="h-5 w-5" /> Order via Email
                </Button>
              </a>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-4">
              Clicking these buttons will open your messaging app with your order details pre-filled.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

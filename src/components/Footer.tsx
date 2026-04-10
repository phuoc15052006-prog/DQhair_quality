import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-nude-50 border-t py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-serif text-xl font-bold mb-4">DQ HAIR</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Premium raw hair supplier from Vietnam. We provide the highest quality wigs, bundles, and closures for our global customers.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/dqhair_vietnam9?igsh=emswNGxtMXprZXg3" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Instagram">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="https://wa.me/84964882195" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="WhatsApp">
              <MessageCircle className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/shop?category=Lace Frontal - Closure - Wig" className="hover:text-primary">Wigs & Closures</Link></li>
            <li><Link to="/shop?category=Bulk Hair Bundles" className="hover:text-primary">Bundles</Link></li>
            <li><Link to="/shop?category=Raw Hair" className="hover:text-primary">Raw Hair</Link></li>
            <li><Link to="/shop" className="hover:text-primary">All Products</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/factory" className="hover:text-primary">Our Factory</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Email: admin@dqhairvn.com</li>
            <li>WhatsApp: <a href="https://wa.me/84964882195" className="hover:text-primary">+84 964 882 195</a></li>
            <li>Alt Phone: 035 829 9899</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} DQ HAIR. All rights reserved.
      </div>
    </footer>
  );
}

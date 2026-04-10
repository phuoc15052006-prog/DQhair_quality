import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, LogOut, Settings, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-foreground shadow-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link to="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight">DQ HAIR</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">Home</Link>
          <div className="relative group">
            <Link to="/shop" className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
              Products <ChevronDown className="h-4 w-4" />
            </Link>
            {/* Simple CSS hover dropdown for Products */}
            <div className="absolute top-full left-0 hidden group-hover:block pt-4">
              <div className="bg-white text-black shadow-lg rounded-md py-2 w-48 flex flex-col border">
                <Link to="/shop?category=Lace Frontal - Closure - Wig" className="px-4 py-2 text-sm hover:bg-gray-100">Lace Frontal - Closure - Wig</Link>
                <Link to="/shop?category=Keratin Hair" className="px-4 py-2 text-sm hover:bg-gray-100">Keratin Hair</Link>
                <Link to="/shop?category=Tape Hair" className="px-4 py-2 text-sm hover:bg-gray-100">Tape Hair</Link>
                <Link to="/shop?category=Bulk Hair Bundles" className="px-4 py-2 text-sm hover:bg-gray-100">Bulk Hair Bundles</Link>
                <Link to="/shop?category=Virgin Hair Unprocessed" className="px-4 py-2 text-sm hover:bg-gray-100">Virgin Hair Unprocessed</Link>
                <Link to="/shop?category=Raw Hair" className="px-4 py-2 text-sm hover:bg-gray-100">Raw Hair</Link>
              </div>
            </div>
          </div>
          <div className="relative group">
            <Link to="/about" className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
              Company profile <ChevronDown className="h-4 w-4" />
            </Link>
            <div className="absolute top-full left-0 hidden group-hover:block pt-4">
              <div className="bg-white text-black shadow-lg rounded-md py-2 w-40 flex flex-col border">
                <Link to="/about" className="px-4 py-2 text-sm hover:bg-gray-100">About Us</Link>
                <Link to="/factory" className="px-4 py-2 text-sm hover:bg-gray-100">Our Factory</Link>
              </div>
            </div>
          </div>
          <Link to="/contact" className="text-sm font-medium transition-colors hover:text-primary">Contacts</Link>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-2">
              {user.role === 'admin' && (
                <Link to="/admin">
                  <Button variant="ghost" size="icon" title="Admin Dashboard">
                    <Settings className="h-5 w-5" />
                  </Button>
                </Link>
              )}
              <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="icon" title="Login">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          )}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

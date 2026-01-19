import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 lg:px-12 py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Shine Restaurant" 
              className="w-14 h-14 object-contain"
            />
          
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-orange-400 transition-colors font-medium">
              Home
            </Link>
            <Link to="/menu" className="text-white hover:text-orange-400 transition-colors font-medium">
              Menu
            </Link>
            <Link to="/contact" className="text-white hover:text-orange-400 transition-colors font-medium">
              Contact
            </Link>
            <a 
              href="tel:+919876543210"
              className="bg-orange-600 text-white px-6 py-2.5 rounded hover:bg-orange-700 transition-all font-medium"
            >
              Call Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/40 backdrop-blur-md border-t border-white/20">
          <nav className="flex flex-col p-6 space-y-4">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-orange-400 font-medium py-2">
              Home
            </Link>
            <Link to="/menu" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-orange-400 font-medium py-2">
              Menu
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-orange-400 font-medium py-2">
              Contact
            </Link>
            <a 
              href="tel:+919876543210"
              className="bg-orange-600 text-white px-6 py-3 rounded hover:bg-orange-700 transition-all font-medium text-center"
            >
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
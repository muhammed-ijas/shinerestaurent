import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/logo.png" 
                alt="Shine Restaurant" 
                className="w-12 h-12 object-contain opacity-90"
              />
              <div>
                <h3 className="text-xl font-serif text-orange-500 font-bold">Shine</h3>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">Since 1969</p>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Authentic Kerala cuisine served with passion and tradition in Poonoor.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-500">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-stone-400 hover:text-orange-500 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-stone-400 hover:text-orange-500 transition-colors text-sm">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="text-stone-400 hover:text-orange-500 transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-stone-400 hover:text-orange-500 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-500">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400 text-sm">SH34, Poonoor<br/>Kerala, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-stone-400 hover:text-orange-500 transition-colors text-sm">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400 text-sm">11 AM - 11 PM<br/>Open Daily</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-500">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-stone-800 hover:bg-orange-700 rounded-full flex items-center justify-center transition-all">
                <span className="text-sm">fb</span>
              </a>
              <a href="#" className="w-10 h-10 bg-stone-800 hover:bg-orange-700 rounded-full flex items-center justify-center transition-all">
                <span className="text-sm">ig</span>
              </a>
              <a href="https://wa.me/919876543210" className="w-10 h-10 bg-stone-800 hover:bg-orange-700 rounded-full flex items-center justify-center transition-all">
                <span className="text-sm">wa</span>
              </a>
            </div>
            <a 
              href="tel:+919876543210"
              className="bg-orange-700 text-white px-6 py-3 rounded hover:bg-orange-800 transition-all inline-block text-sm font-medium w-full text-center"
            >
              Reserve Table
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm">
              © 2025 Shine Restaurant. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-stone-500 hover:text-orange-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-stone-500 hover:text-orange-500 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
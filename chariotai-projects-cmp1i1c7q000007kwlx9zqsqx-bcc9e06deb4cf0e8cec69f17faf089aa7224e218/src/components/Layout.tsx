import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, Phone, Mail, Menu, MapPin, Hammer } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

export default function Layout({ children }: { children: ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-900">
      {/* Top Bar */}
      <div className="bg-stone-900 text-stone-300 py-2 text-sm hidden md:block">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:+15551234567" className="flex items-center hover:text-white transition-colors">
              <Phone className="w-4 h-4 mr-2 text-amber-500" />
              (508) 667-5507
            </a>
            <a href="mailto:contact@marvinlandscaping.com" className="flex items-center hover:text-white transition-colors">
              <Mail className="w-4 h-4 mr-2 text-amber-500" />
              contact@marvinlandscaping.com
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1 text-amber-500" />
              20 Ripley St #2, Worcester, MA 01610
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-stone-200 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-stone-900 p-2 rounded-lg group-hover:bg-amber-500 transition-colors">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-stone-900 leading-none tracking-tight">Marvin</h1>
              <p className="text-xs text-stone-500 font-medium uppercase tracking-widest mt-0.5">Landscaping & Masonry</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">Services</a>
            <a href="#about" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">About Us</a>
            <a href="#reviews" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">Reviews</a>
            <a href="#contact" className="bg-stone-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-amber-500 transition-colors">
              Get a Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-stone-200 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-stone-600 font-medium">Services</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-stone-600 font-medium">About Us</a>
              <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-stone-600 font-medium">Reviews</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-amber-600 font-bold">Get a Quote</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-950 text-stone-400 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <div className="bg-amber-500 p-2 rounded-lg">
                  <Hammer className="w-5 h-5 text-stone-900" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white leading-none tracking-tight">Marvin</h2>
                  <p className="text-xs text-stone-500 font-medium uppercase tracking-widest mt-0.5">Landscaping & Masonry</p>
                </div>
              </Link>
              <p className="text-stone-400 max-w-sm mb-6 leading-relaxed">
                Transforming outdoor spaces with premium landscaping and master masonry. Your vision, expertly crafted and built to last.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-stone-400 hover:text-white transition-colors">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-stone-400 hover:text-white transition-colors">
                  <FaInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 tracking-wide">Services</h3>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Landscape Design</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Custom Masonry</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Patios & Decks</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Stone Walls</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Garage Repairs</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 tracking-wide">Contact</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-amber-500 shrink-0" />
                  <span>Proudly serving our local community</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-amber-500 shrink-0" />
                  <span>(508) 667-5507</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-amber-500 shrink-0" />
                  <span>contact@marvinlandscaping.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-12 pt-8 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Marvin Landscaping & Masonry. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

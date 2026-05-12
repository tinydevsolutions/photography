import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.mjs';
import Menu from 'lucide-react/dist/esm/icons/menu.mjs';
import X from 'lucide-react/dist/esm/icons/x.mjs';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'Portfolio', 
      path: '/portfolio',
      dropdown: [
        { name: 'Wedding', filter: 'wedding' },
        { name: 'Haldi', filter: 'haldi' },
        { name: 'Mehandi', filter: 'mehandi' },
        { name: 'Baby Shower', filter: 'babyshower' },
        { name: 'Candid', filter: 'candid' },
        { name: 'Portrait', filter: 'portrait' },
        { name: 'All Work', filter: 'all' },
      ]
    },
    { 
      name: 'Services', 
      path: '/services',
      dropdown: [
        { name: 'Packages & Pricing', path: '/services' },
        { name: 'Wedding Photography', path: '/services/wedding' },
        { name: 'Event Photography', path: '/services/event' },
        { name: 'Portrait Sessions', path: '/services/portrait' },
      ]
    },
    { 
      name: 'Shop', 
      path: '/shop',
      dropdown: [
        { name: 'Photo Frames', filter: 'frames' },
        { name: 'Wedding Albums', filter: 'albums' },
        { name: 'Fine Art Prints', filter: 'prints' },
        { name: 'All Products', filter: 'all' },
      ]
    },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] px-[5vw] transition-all duration-400 ${scrolled ? 'bg-warm-white/92 backdrop-blur-md shadow-[0_8px_40px_rgba(26,26,24,0.08)] border-b border-gold/10' : 'bg-transparent border-b border-transparent'}`}>
      <div className="flex items-center justify-between h-20">
        <Link to="/" className="font-cormorant text-[26px] font-medium text-charcoal tracking-[2px]">
          Wedding <span className="text-gold italic">Photography</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-0 list-none">
          {navLinks.map((link) => (
            <li key={link.name} className="relative group">
              <Link 
                to={link.path} 
                className={`flex items-center gap-1.5 px-4.5 py-2.5 text-[12px] font-normal tracking-[2.5px] uppercase transition-colors duration-300 ${location.pathname === link.path ? 'text-gold' : 'text-warm-gray hover:text-gold'}`}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={10} className="transition-transform duration-300 group-hover:rotate-180" />}
              </Link>

              {link.dropdown && (
                <div className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 min-w-[200px] py-3 bg-warm-white border border-gold/25 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 shadow-xl">
                  {link.dropdown.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path || (sub.filter ? `${link.path}?filter=${sub.filter}` : link.path)}
                      className="block px-5.5 py-2.5 text-[11.5px] tracking-[1.5px] uppercase text-warm-gray hover:text-gold hover:bg-ivory border-l-2 border-transparent hover:border-gold transition-all duration-200"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden md:block">
          <button className="px-7 py-2.5 bg-transparent border border-gold text-gold font-jost text-[11px] tracking-[2.5px] uppercase transition-all duration-300 hover:bg-gold hover:text-warm-white">
            Book a Session
          </button>
        </Link>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1 text-charcoal">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-warm-white border-t border-gold/10 overflow-hidden"
          >
            <div className="flex flex-col py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-[14px] tracking-[2px] uppercase text-warm-gray px-4"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="px-4 mt-4">
                <button className="w-full py-3 bg-gold text-warm-white text-[12px] tracking-[3px] uppercase">
                  Book a Session
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

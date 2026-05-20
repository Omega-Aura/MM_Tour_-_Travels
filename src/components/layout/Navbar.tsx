import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Transparent on top, frosted glass on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const navLinks = [
    { name: 'Home',     path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Plans',    path: '/plans' },
    { name: 'Gallery',  path: '/gallery' },
    { name: 'Contact',  path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080c14]/90 backdrop-blur-xl border-b border-[#c9a227]/10 shadow-[0_4px_40px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex justify-between items-center h-[76px]">

            {/* Logo — MM monogram */}
            <Link to="/" className="flex items-center gap-3 group select-none">
              <div className="relative flex flex-col items-center">
                <span
                  className="font-serif text-3xl font-light tracking-[0.12em] leading-none"
                  style={{ color: '#c9a227', fontFamily: "'Cormorant Garamond', serif" }}
                >
                  MM
                </span>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent mt-1 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-[10px] font-medium tracking-[0.3em] uppercase leading-none"
                  style={{ color: 'rgba(220,232,245,0.6)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Tour &amp; Travels
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link-hover text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-[#c9a227] active'
                      : 'text-[rgba(220,232,245,0.65)] hover:text-[rgba(220,232,245,0.95)]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="btn-gold ml-2 px-6 py-2.5 rounded-sm"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-[rgba(220,232,245,0.8)] hover:text-[#c9a227] transition-colors duration-300 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen
                ? <X className="h-6 w-6" />
                : <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(8,12,20,0.97)', backdropFilter: 'blur(24px)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-[rgba(220,232,245,0.6)] hover:text-[#c9a227] transition-colors"
            >
              <X className="h-7 w-7" />
            </button>

            {/* Gold logo top */}
            <div className="absolute top-6 left-6">
              <span
                className="font-serif text-2xl font-light tracking-[0.15em]"
                style={{ color: '#c9a227', fontFamily: "'Cormorant Garamond', serif" }}
              >
                MM
              </span>
            </div>

            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-serif text-4xl font-light tracking-wide transition-colors duration-300 ${
                      isActive(link.path)
                        ? 'text-[#c9a227] italic'
                        : 'text-[rgba(220,232,245,0.8)] hover:text-white'
                    }`}
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="btn-gold px-10 py-3 rounded-sm"
                >
                  Book Now
                </Link>
              </motion.div>
            </nav>

            {/* Bottom decorative line */}
            <div className="absolute bottom-10 flex flex-col items-center gap-3 opacity-30">
              <div className="h-12 w-px bg-[#c9a227]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

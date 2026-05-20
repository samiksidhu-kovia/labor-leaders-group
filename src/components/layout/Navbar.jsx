import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const navItems = [
  { label: 'Services', type: 'page', page: 'Services' },
  { label: 'Industries', type: 'anchor', anchor: 'industries' },
  { label: 'Workers', type: 'page', page: 'Workers' },
  { label: 'About', type: 'page', page: 'About' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (item) => {
    setIsOpen(false);
    if (item.type === 'page') {
      navigate(createPageUrl(item.page));
    } else if (item.type === 'anchor') {
      if (location.pathname === '/' || location.pathname.includes('Home')) {
        const el = document.getElementById(item.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(createPageUrl('Home') + '#' + item.anchor);
      }
    }
  };

  const handleCTA = (page) => {
    setIsOpen(false);
    navigate(createPageUrl(page));
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0A0F1A]/90 backdrop-blur-xl border-b border-white/5' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-12">
        <Link to={createPageUrl('Home')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex-shrink-0">
          <img src="https://media.base44.com/images/public/6a08004d735e63057b386473/bb64b31eb_LaborLeadersGroupLogo.png" alt="Labor Leaders Group" className="h-12 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8 flex-1">
          {navItems.map(item => (
            <button
              key={item.label}
              onClick={() => handleNav(item)}
              className="text-[#94A3B8] hover:text-white transition-colors text-sm font-semibold whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => handleCTA('Contact')}
            className="px-6 py-2.5 text-[#D4621A] border border-[#D4621A]/40 hover:border-[#D4621A] text-sm font-bold transition-all"
          >
            Find Work
          </button>
          <button
            onClick={() => handleCTA('Contact')}
            className="px-6 py-2.5 bg-[#D4621A] hover:bg-[#B8541A] text-white text-sm font-bold transition-all"
          >
            Request Workers
          </button>
        </div>

        <button className="md:hidden text-white p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#161E2D] border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map(item => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item)}
                  className="text-left text-[#94A3B8] hover:text-white text-sm font-semibold transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                <button onClick={() => handleCTA('Contact')} className="py-3 text-[#D4621A] border border-[#D4621A]/40 text-sm font-bold">Find Work</button>
                <button onClick={() => handleCTA('Contact')} className="py-3 bg-[#D4621A] text-white text-sm font-bold">Request Workers</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
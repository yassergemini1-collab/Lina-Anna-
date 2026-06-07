import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, MessageSquare, Phone } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookConsultation: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onBookConsultation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'accueil', name: 'Accueil' },
    { id: 'collections', name: 'Collections' },
    { id: 'services', name: 'Services' },
    { id: 'ateliers', name: 'Ateliers & Studios' },
    { id: 'maisons', name: 'Grandes Maisons' },
    { id: 'blog', name: 'Journal & Tendances' },
    { id: 'contact', name: 'Contact & Booking' }
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0A0A0A]/95 border-b border-[#C5A880]/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          id="brand-logo-area"
          className="flex flex-col cursor-pointer group"
          onClick={() => handleTabClick('accueil')}
        >
          <span className="font-serif text-2xl md:text-3xl tracking-[0.25em] text-[#FCFBF7] group-hover:text-[#D4AF37] transition-colors duration-300">
            LINA ANNA
          </span>
          <span className="font-sans text-[8px] md:text-[9px] tracking-[0.5em] text-[#C5A880] uppercase">
            Fashion Designer & Creative Director
          </span>
        </div>

        {/* Navigation Links for Desktop */}
        <nav id="desktop-nav-links" className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleTabClick(item.id)}
              className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-2 ${
                activeTab === item.id 
                  ? 'text-[#D4AF37] font-medium' 
                  : 'text-[#FCFBF7]/70 hover:text-[#FCFBF7]'
              }`}
            >
              {item.name}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* External Quick Socials & CTA button */}
        <div id="quick-socials-cta" className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-4 border-r border-[#C5A880]/20 pr-6">
            <a 
              href="https://www.instagram.com/lina_annaoff" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram de Lina Anna"
              className="text-[#FCFBF7]/60 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://www.facebook.com/linaannaoff1" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook de Lina Anna"
              className="text-[#FCFBF7]/60 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <Facebook className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://wa.me/353873130058" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="WhatsApp de Lina Anna"
              className="text-[#FCFBF7]/60 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <MessageSquare className="w-4.5 h-4.5" />
            </a>
          </div>

          <button
            id="navbar-cta-btn"
            onClick={onBookConsultation}
            className="font-sans text-[10px] tracking-widest uppercase border border-[#C5A880] hover:border-[#D4AF37] px-5 py-2.5 bg-transparent hover:bg-[#C5A880]/10 text-[#FCFBF7] hover:text-[#D4AF37] transition-all duration-300 rounded shadow-[0_0_15px_rgba(197,168,128,0.1)]"
          >
            RÉSERVER UN DESIGN
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          id="mobile-menu-trigger"
          className="lg:hidden text-[#FCFBF7] hover:text-[#D4AF37] transition-colors duration-300 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden w-full bg-[#0E0E0E] border-b border-[#C5A880]/15 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleTabClick(item.id)}
                    className={`font-sans text-sm tracking-widest uppercase text-left py-2 border-b border-[#FCFBF7]/5 ${
                      activeTab === item.id 
                        ? 'text-[#D4AF37] font-semibold pl-2 border-[#D4AF37]/30' 
                        : 'text-[#FCFBF7]/70 hover:text-[#FCFBF7]'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {/* Mobile CTA and Socials */}
              <div className="pt-4 flex flex-col space-y-5">
                <button
                  id="mobile-cta-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onBookConsultation();
                  }}
                  className="w-full text-center font-sans text-xs tracking-widest uppercase border border-[#C5A880] py-3 text-[#FCFBF7] hover:text-[#D4AF37] bg-[#C5A880]/5 hover:bg-[#C5A880]/10 transition-colors duration-300 rounded"
                >
                  RÉSERVER UN DESIGN
                </button>

                <div className="flex justify-center space-x-8 pt-2">
                  <a 
                    href="https://www.instagram.com/lina_annaoff" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 border border-[#C5A880]/20 rounded-full text-[#FCFBF7]/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.facebook.com/linaannaoff1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 border border-[#C5A880]/20 rounded-full text-[#FCFBF7]/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://wa.me/353873130058" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 border border-[#C5A880]/20 rounded-full text-[#FCFBF7]/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

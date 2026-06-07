import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, ArrowDown } from 'lucide-react';

interface HeroProps {
  onLearnMore: (tabId: string) => void;
  onBookConsultation: () => void;
}

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1920&q=90',
    tagline: 'Haute Couture Internationale',
    title: 'LÉLÉGANCE ABSOLUE',
    subtitle: 'La haute couture sculptée à la main pour l’élite mondiale. Ateliers d’excellence à Dublin, Kiev et Saint-Pétersbourg.',
    actionText: 'Découvrir la Galerie',
    tabTarget: 'collections'
  },
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=90',
    tagline: 'Ateliers & Studios de Prestige',
    title: 'LART DE LIMAGE',
    subtitle: 'Services esthétiques sur-mesure et photographie de mode d’envergure internationale fondés sur la géométrie des émotions.',
    actionText: 'Explorer les Services',
    tabTarget: 'services'
  },
  {
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=90',
    tagline: 'Partenariats d’Élite Mondiale',
    title: 'GRANDES MAISONS',
    subtitle: 'Co-créations légendaires et collaborations prestigieuses aux côtés de Christian Dior, Armani et Gucci.',
    actionText: 'Voir nos Collaborations',
    tabTarget: 'maisons'
  }
];

export default function Hero({ onLearnMore, onBookConsultation }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section 
      id="cinematic-hero-section"
      className="relative w-full h-screen bg-[#060606] overflow-hidden flex items-center justify-center"
    >
      {/* Background Slideshow with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Dark radial visual filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/45 to-black/75 z-10" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
            <img
              src={SLIDES[currentIndex].image}
              alt={SLIDES[currentIndex].title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Text Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center select-none flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={`tag-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[10px] md:text-xs tracking-[0.6em] uppercase text-[#C5A880] mb-4 inline-block font-medium"
          >
            {SLIDES[currentIndex].tagline}
          </motion.span>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.h1
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-8xl tracking-[0.2em] text-[#FCFBF7] leading-tight mb-6"
          >
            {SLIDES[currentIndex].title}
          </motion.h1>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.p
            key={`sub-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-sans text-xs sm:text-sm md:text-base text-[#FCFBF7]/85 tracking-wide max-w-2xl leading-relaxed mb-10 font-light"
          >
            {SLIDES[currentIndex].subtitle}
          </motion.p>
        </AnimatePresence>

        {/* Buttons */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`btns-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto justify-center"
          >
            <button
              id={`hero-primary-btn-${currentIndex}`}
              onClick={() => onLearnMore(SLIDES[currentIndex].tabTarget)}
              className="font-sans text-xs tracking-[0.3em] uppercase bg-[#C5A880] hover:bg-[#D4AF37] text-black px-8 py-4 transition-all duration-300 rounded font-medium shadow-[0_4px_25px_rgba(197,168,128,0.35)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.5)]"
            >
              {SLIDES[currentIndex].actionText}
            </button>
            <button
              id={`hero-secondary-btn-${currentIndex}`}
              onClick={onBookConsultation}
              className="font-sans text-xs tracking-[0.3em] uppercase bg-black/50 hover:bg-[#FCFBF7]/10 text-[#FCFBF7] border border-[#C5A880]/40 hover:border-[#D4AF37] px-8 py-4 transition-all duration-300 rounded backdrop-blur-sm"
            >
              CONSEIL PRIVÉ
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slideshow Controls */}
      <button
        id="hero-slider-prev-arrow"
        onClick={handlePrev}
        className="absolute left-6 z-30 p-2.5 rounded-full border border-[#C5A880]/15 hover:border-[#D4AF37] bg-black/30 text-[#FCFBF7]/70 hover:text-[#D4AF37] hover:bg-black/60 transition-all duration-300 cursor-pointer hidden md:block"
        aria-label="Diapositive précédente"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        id="hero-slider-next-arrow"
        onClick={handleNext}
        className="absolute right-6 z-30 p-2.5 rounded-full border border-[#C5A880]/15 hover:border-[#D4AF37] bg-black/30 text-[#FCFBF7]/70 hover:text-[#D4AF37] hover:bg-black/60 transition-all duration-300 cursor-pointer hidden md:block"
        aria-label="Diapositive suivante"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Navigation Indicators */}
      <div id="hero-slider-dots" className="absolute bottom-12 z-30 flex items-center space-x-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all duration-500 rounded-full h-[3px] cursor-pointer ${
              currentIndex === i ? 'w-10 bg-[#D4AF37]' : 'w-2.5 bg-[#FCFBF7]/25'
            }`}
            aria-label={`Aller à la diapositive ${i + 1}`}
          />
        ))}
      </div>

      {/* Smooth Down Guidance Indicator */}
      <div className="absolute bottom-4 z-30 text-[#C5A880]/60 animate-bounce cursor-pointer flex flex-col items-center">
        <span className="font-sans text-[7px] tracking-[0.4em] uppercase mb-1">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </div>
    </section>
  );
}

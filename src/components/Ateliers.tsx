import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Camera, Check, ExternalLink, Globe } from 'lucide-react';
import { ATELIERS } from '../data/mockData';
import { Atelier } from '../types';

interface AteliersProps {
  onInquireAtelier: (atelierCity: string) => void;
}

export default function Ateliers({ onInquireAtelier }: AteliersProps) {
  const [activeAtelier, setActiveAtelier] = useState<Atelier>(ATELIERS[0]); // Default to Dublin
  const [timeState, setTimeState] = useState<Date>(new Date());

  // Set up live clock ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeState(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Time conversion helper based on UTC Offset of each city
  const renderLocalClockTime = (offsetHours: number) => {
    // Current UTC Time
    const utc = timeState.getTime() + (timeState.getTimezoneOffset() * 60000);
    // Add offset for city
    const nd = new Date(utc + (3600000 * offsetHours));
    return nd.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  // Helper coordinate pins for our gorgeous luxury vector map representation
  const mapPinsCoords = [
    { id: 'atl-dublin', city: 'Dublin', cx: '180', cy: '160', left: '17%', top: '35%' },
    { id: 'atl-kiev', city: 'Kiev', cx: '480', cy: '210', left: '46%', top: '44%' },
    { id: 'atl-spb', city: 'Saint Petersburg', cx: '510', cy: '120', left: '49%', top: '26%' }
  ];

  return (
    <section id="ateliers-loc-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#C5A880]">Notre Réseau de Façonnage</span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2">LES STUDIOS DE CONFECTION</h2>
            <p className="font-sans text-xs text-[#FCFBF7]/50 mt-2 max-w-lg leading-relaxed">
              Trois métropoles de haute tradition textile et photographique. Sélectionnez une ville sur l'appareil pour découvrir les installations.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-[#C5A880] font-mono text-[10px] uppercase tracking-wider bg-[#121212] border border-white/5 py-2 px-4 rounded">
            <Globe className="w-4 h-4 text-[#D4AF37] animate-spin-slow" />
            <span>Kiev — Dublin — Saint-Pétersbourg</span>
          </div>
        </div>

        {/* Global interactive grid splitting map and address card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Premium interactive vector styled map container */}
          <div className="lg:col-span-7 bg-[#121212] border border-white/[0.04] p-8 rounded relative shadow-2xl overflow-hidden min-h-[400px] flex flex-col justify-between">
            <div className="absolute inset-0 bg-radial-gradient-to-tr from-[#C5A880]/5 via-transparent to-transparent opacity-60" />
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <span className="font-sans text-[9px] tracking-widest text-[#C5A880] uppercase">Carte Interactive Européenne</span>
              <span className="font-mono text-[8px] text-white/30 hidden sm:block">GRID REF POINT: 53.3498° N, 6.2603° W</span>
            </div>

            {/* Simulated Luxury Coordinates vector grid overlay as background */}
            <div className="relative aspect-[16/9] w-full flex items-center justify-center bg-black/40 border border-white/5 rounded p-4">
              <svg 
                viewBox="0 0 800 400" 
                className="w-full h-full text-stone-900 absolute inset-0 opacity-45 pointer-events-none stroke-[#C5A880]/20 stroke-1"
              >
                {/* Horizontal Coordinate Latitudes lines */}
                <line x1="0" y1="100" x2="800" y2="100" />
                <line x1="0" y1="200" x2="800" y2="200" />
                <line x1="0" y1="300" x2="800" y2="300" />
                {/* Vertical Longitude lines */}
                <line x1="200" y1="0" x2="200" y2="400" />
                <line x1="400" y1="0" x2="400" y2="400" />
                <line x1="600" y1="0" x2="600" y2="400" />

                {/* Drawn luxury connections curves path in Gold */}
                <path 
                  d="M 180,160 Q 330,170 480,210 T 510,120" 
                  fill="none" 
                  className="stroke-[#C5A880]/40 stroke-1 stroke-dasharray-[5,5]" 
                />
              </svg>

              {/* Pins layer */}
              <div className="absolute inset-0 pointer-events-auto">
                {mapPinsCoords.map((p) => {
                  const isCurActive = activeAtelier.city === p.city;
                  const associatedAtelier = ATELIERS.find(a => a.city === p.city);
                  
                  return (
                    <button
                      key={p.id}
                      id={`map-pin-${p.id}`}
                      onClick={() => associatedAtelier && setActiveAtelier(associatedAtelier)}
                      style={{ left: p.left, top: p.top }}
                      className="absolute group/pin -translate-x-1/2 -translate-y-1/2 focus:outline-none z-20 cursor-pointer"
                    >
                      <span className="relative flex h-5 w-5 items-center justify-center">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isCurActive ? 'bg-[#D4AF37]' : 'bg-[#C5A880]/50'
                        }`} />
                        <span className={`relative inline-flex rounded-full h-3 w-3 border border-black ${
                          isCurActive ? 'bg-[#D4AF37] scale-120' : 'bg-[#C5A880]/70 group-hover/pin:bg-[#D4AF37]'
                        }`} />
                      </span>
                      
                      {/* Name label tag */}
                      <span className={`absolute top-6 left-1/2 -translate-x-1/2 font-serif text-[11px] tracking-widest py-1 px-2.5 rounded bg-black/90 border transition-all ${
                        isCurActive 
                          ? 'border-[#D4AF37] text-[#D4AF37] bg-black shadow-lg scale-110' 
                          : 'border-white/5 text-white/50 group-hover/pin:text-white group-hover/pin:border-white/20'
                      }`}>
                        {p.city}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SVG Map of European outlines simulation styled in subtle gold lines */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
                <Globe className="w-64 h-64 text-[#C5A880]" />
              </div>
            </div>

            {/* Quick city tabs under the interactive map */}
            <div className="grid grid-cols-3 gap-4 mt-6 z-10 relative">
              {ATELIERS.map((atelier) => (
                <button
                  key={atelier.id}
                  id={`atelier-tab-btn-${atelier.id}`}
                  onClick={() => setActiveAtelier(atelier)}
                  className={`py-3 px-4 rounded font-serif text-sm tracking-widest uppercase transition-all duration-300 border text-center cursor-pointer ${
                    activeAtelier.id === atelier.id
                      ? 'border-[#D4AF37] bg-black text-[#D4AF37]'
                      : 'border-white/5 hover:border-white/10 text-white/50 bg-[#0E0E0E]'
                  }`}
                >
                  {atelier.city}
                </button>
              ))}
            </div>

          </div>

          {/* RIGHT: Detailed address of the active selected city card */}
          <div className="lg:col-span-5 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAtelier.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-[#121212] border border-white/[0.04] p-8 md:p-10 rounded shadow-2xl h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-5 mb-6">
                    <div>
                      <p className="font-sans text-[8px] tracking-[0.4em] uppercase text-[#C5A880]">Lina Anna European Atelier</p>
                      <h4 className="font-serif text-3xl font-semibold tracking-wider text-[#FCFBF7] mt-1">{activeAtelier.city}</h4>
                    </div>
                    {/* Live clock bubble widget */}
                    <div className="bg-black/80 border border-[#C5A880]/30 shadow-[0_0_15px_rgba(197,168,128,0.1)] px-4 py-2.5 rounded text-right flex flex-col justify-center">
                      <span className="font-sans text-[7px] text-[#C5A880] tracking-widest uppercase block mb-0.5">HEURE LOCALE</span>
                      <span className="font-mono text-xs text-white tracking-widest font-semibold">
                        {renderLocalClockTime(activeAtelier.timezoneOffset)}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-[#FCFBF7]/80 leading-relaxed font-light mb-8">
                    {activeAtelier.description}
                  </p>

                  <div className="space-y-6">
                    {/* Contact detail rows */}
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-sans text-[9px] tracking-widest uppercase text-white/40 mb-1">Adresse de Visite</h5>
                        <p className="font-sans text-xs text-[#FCFBF7] font-medium leading-relaxed">{activeAtelier.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <Phone className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-sans text-[9px] tracking-widest uppercase text-white/40 mb-1">Téléphone de la Réception</h5>
                        <a 
                          href={`tel:${activeAtelier.phone.replace(/\s+/g, '')}`} 
                          className="font-sans text-xs text-[#FCFBF7] font-medium hover:text-[#D4AF37] transition-colors"
                        >
                          {activeAtelier.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 border-t border-white/[0.04] pt-6">
                      <Camera className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-sans text-[9px] tracking-widest uppercase text-white/40 mb-1">Plateau de Photographie d’Art</h5>
                        <p className="font-sans text-xs text-[#C5A880] font-light leading-relaxed">{activeAtelier.studioPhotographyCap}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/[0.04]">
                  <button
                    id={`book-consultation-atelier-${activeAtelier.id}`}
                    onClick={() => onInquireAtelier(activeAtelier.city)}
                    className="w-full text-center bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-4 uppercase rounded font-bold transition-all"
                  >
                    RÉSERVER UN ESSAYAGE À {activeAtelier.city.toUpperCase()}
                  </button>
                  <a 
                    href="https://wa.me/353873130058"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 text-white/40 hover:text-[#D4AF37] font-sans text-[9px] tracking-widest uppercase mt-4 transition-colors"
                  >
                    <span>Prendre contact via WhatsApp Direct</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

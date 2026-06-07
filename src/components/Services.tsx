import { motion } from 'motion/react';
import { Sparkles, Camera, ClipboardList, Scissors, Image, ShieldCheck, Heart } from 'lucide-react';
import { SERVICES } from '../data/mockData';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="aesthetic-photo-services-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#C5A880]">Services de Prestige d'Atelier</span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2 mb-4">L'ESTHÉTIQUE & L'IMAGE</h2>
          <div className="w-12 h-[1px] bg-[#C5A880] mx-auto my-4" />
          <p className="font-sans text-xs text-[#FCFBF7]/60 leading-relaxed font-light">
            Une synergie d'exception entre le conseil d'image haute couture de Lina Anna et ses studios de photographie argentique et numérique.
          </p>
        </div>

        {/* comparative split side-by-side or alternating block layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {SERVICES.map((srv, idx) => (
            <div 
              key={srv.id}
              id={`service-card-${srv.id}`}
              className="bg-[#121212] border border-white/[0.04] p-8 md:p-12 rounded flex flex-col justify-between group hover:border-[#C5A880]/40 transition-all duration-500 shadow-xl relative overflow-hidden"
            >
              {/* Subtle architectural background decoration */}
              <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-bl from-[#C5A880]/5 to-transparent -z-10" />

              <div>
                {/* Header categories */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 rounded bg-black border border-[#C5A880]/20 text-[#D4AF37]">
                    {srv.category === 'aesthetic' ? <Sparkles className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                  </div>
                  <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C5A880]">
                    {srv.category === 'aesthetic' ? 'Conseil d\'Image' : 'Studio Photo'}
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl tracking-wider text-[#FCFBF7] mb-1 group-hover:text-[#D4AF37] transition-colors">
                  {srv.title}
                </h3>
                <span className="font-sans text-xs font-semibold text-[#D4AF37] tracking-wider block mb-6">
                  {srv.price}
                </span>

                {/* Cover Image frame */}
                <div className="w-full h-64 overflow-hidden rounded mb-8 relative border border-white/[0.03]">
                  <img 
                    src={srv.image} 
                    alt={srv.title} 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 font-light"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent z-10 flex items-end p-6">
                    <p className="font-serif italic text-xs text-[#FCFBF7]/90 leading-relaxed font-light">
                      {srv.quote}
                    </p>
                  </div>
                </div>

                <p className="font-sans text-xs text-[#FCFBF7]/75 leading-relaxed font-light mb-8">
                  {srv.description}
                </p>

                {/* Exclusive Features list */}
                <div className="space-y-3 mb-10">
                  <h4 className="font-sans text-[9px] tracking-widest text-white/50 uppercase mb-4">Prestations incluses :</h4>
                  {srv.features.map((feat, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 flex-shrink-0" />
                      <p className="font-sans text-xs text-[#FCFBF7]/85 font-light leading-relaxed">{feat}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action booking trigger */}
              <button
                id={`book-service-${srv.id}`}
                onClick={() => onSelectService(srv.title)}
                className="w-full text-center font-sans text-xs tracking-[0.25em] uppercase border border-[#C5A880] py-4 bg-transparent hover:bg-[#C5A880]/10 text-[#FCFBF7] hover:text-[#D4AF37] transition-all duration-300 rounded"
              >
                RÉSERVER CETTE PRESTATION
              </button>

            </div>
          ))}
        </div>

        {/* General Trust Quality Banner */}
        <div className="mt-16 bg-gradient-to-r from-stone-950 via-zinc-950 to-stone-950 border border-white/[0.04] p-8 md:p-12 rounded flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start space-x-5">
            <div className="p-3 bg-black border border-[#C5A880]/30 text-[#D4AF37] rounded-full hidden sm:block">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg tracking-wider text-[#FCFBF7] uppercase">Prestations Sur-Mesure à l'International</h4>
              <p className="font-sans text-xs text-[#FCFBF7]/60 mt-1 max-w-xl leading-relaxed">
                Afin de garantir une discrétion absolue et un calibrage de haute précision, Lina Anna supervise personnellement chaque demande. Des déplacements à domicile sont envisageables pour les essayages finaux.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/353873130058"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-[#C5A880] hover:bg-[#D4AF37] text-black px-6 py-4 font-sans text-xs tracking-widest uppercase rounded font-semibold transition-colors text-center w-full md:w-auto"
          >
            WhatsApp Prise de RDV Directe
          </a>
        </div>

      </div>
    </section>
  );
}

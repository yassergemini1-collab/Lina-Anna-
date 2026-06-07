import { motion } from 'motion/react';
import { Award, Landmark, Building, MapPin, Sparkles } from 'lucide-react';
import { GRANDES_MAISONS } from '../data/mockData';

export default function GrandesMaisons() {
  return (
    <section id="grandes-maisons-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-sans text-[9px] tracking-[0.5em] uppercase text-[#C5A880]">Partenaires & Maisons Co-affiliées</span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2 mb-4">LES GRANDES MAISONS</h2>
          <div className="w-12 h-[1px] bg-[#C5A880] mx-auto my-4" />
          <p className="font-sans text-xs text-[#FCFBF7]/60 leading-relaxed font-light">
            Une immersion au cœur des capitales mondiales de la haute couture. Découvrez les adresses prestigieuses et les jalons créatifs posés par Lina Anna en collaboration avec Dior, Armani et Gucci.
          </p>
        </div>

        {/* Dynamic Card Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {GRANDES_MAISONS.map((maison) => (
            <div
              key={maison.id}
              id={`maison-card-${maison.id}`}
              className="bg-[#121212] border border-white/[0.04] rounded hover:border-[#C5A880]/40 transition-all duration-500 overflow-hidden flex flex-col justify-between group shadow-2xl relative"
            >
              <div>
                {/* Header visual block */}
                <div className="w-full h-56 relative overflow-hidden bg-black border-b border-white/[0.03]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent z-10" />
                  <img
                    src={maison.image}
                    alt={maison.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-1000 ease-out font-light"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating house emblem tag */}
                  <span className={`absolute top-4 left-4 z-20 border text-[9px] font-sans font-medium uppercase tracking-[0.3em] px-4 py-2 rounded backdrop-blur-md ${maison.emblemColor}`}>
                    {maison.name}
                  </span>
                </div>

                {/* Body details text block */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4 text-[#C5A880] font-sans text-[9px] uppercase tracking-widest border-b border-white/[0.05] pb-3">
                    <span className="flex items-center space-x-1.5">
                      <Landmark className="w-3.5 h-3.5" />
                      <span>Maison de Couture</span>
                    </span>
                    <span>Fondation : {maison.founded}</span>
                  </div>

                  <h3 className="font-serif text-2xl tracking-wider text-[#FCFBF7] mb-4 group-hover:text-[#D4AF37] transition-colors">
                    {maison.name}
                  </h3>
                  
                  <p className="font-sans text-xs text-[#FCFBF7]/65 leading-relaxed font-light mb-6">
                    {maison.history}
                  </p>

                  {/* Lina Anna Artistic contribution box */}
                  <div className="bg-[#1A1A1A]/75 border border-[#C5A880]/20 p-5 rounded relative overflow-hidden mb-6">
                    <div className="flex items-center space-x-2.5 mb-2.5 text-[#D4AF37]">
                      <Award className="w-4 h-4" />
                      <span className="font-sans text-[9px] tracking-widest uppercase font-semibold">CO-CRÉATION LINA ANNA</span>
                    </div>
                    <p className="font-sans text-[11px] text-[#FCFBF7]/90 leading-relaxed font-light italic">
                      {maison.collaborationNotes}
                    </p>
                  </div>
                </div>
              </div>

              {/* Headquarters and location block */}
              <div className="p-8 pt-0 border-t border-white/[0.04] mt-4 bg-black/20">
                <div className="flex items-start space-x-3 text-[#FCFBF7]/60 pt-4">
                  <MapPin className="w-4.5 h-4.5 text-[#C5A880] mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-sans text-[8px] tracking-widest uppercase text-stone-500 mb-0.5">Siège Mondial & Flagship</h4>
                    <p className="font-sans text-xs text-[#FCFBF7]/90 leading-relaxed font-medium">{maison.headquarters}</p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Global Travel Consultation Callout */}
        <div className="mt-16 bg-gradient-to-t from-stone-950 via-[#C5A880]/5 to-stone-950 border border-[#C5A880]/15 p-8 md:p-12 rounded text-center max-w-4xl mx-auto">
          <Sparkles className="w-6 h-6 text-[#D4AF37] mx-auto mb-4" />
          <h3 className="font-serif text-xl md:text-2xl tracking-wider text-[#FCFBF7] uppercase">VOTRE PARCOURS HAUTE COUTURE</h3>
          <p className="font-sans text-xs text-[#FCFBF7]/70 mt-2 max-w-2xl mx-auto leading-relaxed font-light">
            Grâce à nos accréditations privilégiées, nous pouvons organiser pour nos clientes d'élite des visites privées des ateliers historiques Dior, Armani et Gucci à Paris, Milan et Florence, associées à des séances de styling personnelles menées par Lina Anna.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/353873130058"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-3 px-8 uppercase rounded font-bold transition-all"
            >
              Contacter le Desk de Dublin
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

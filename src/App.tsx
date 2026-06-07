import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Ateliers from './components/Ateliers';
import GrandesMaisons from './components/GrandesMaisons';
import Blog from './components/Blog';
import Contact from './components/Contact';
import { Product } from './types';
import { ArrowUp, Instagram, Facebook, MessageSquare, Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('accueil');
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledCity, setPrefilledCity] = useState<string>('');

  // Callback to handle service booking jump
  const handleSelectService = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    setActiveTab('contact');
    setTimeout(() => {
      document.getElementById('contact-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Callback to handle fitting booking jump from Map/Atelier
  const handleInquireAtelier = (city: string) => {
    setPrefilledCity(city);
    setPrefilledService('Commande Spéciale Haute Couture (Lina Anna Collection)');
    setActiveTab('contact');
    setTimeout(() => {
      document.getElementById('contact-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Callback to handle dress inquiry jump from Gallery
  const handleInquireDress = (product: Product) => {
    setPrefilledService(`Commande de Robe Haute Couture : ${product.name} (${product.price})`);
    setActiveTab('contact');
    setTimeout(() => {
      document.getElementById('contact-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleBookGeneralConsult = () => {
    setPrefilledService('Conseil en Image & Relooking d\'Élite');
    setActiveTab('contact');
    setTimeout(() => {
      document.getElementById('contact-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleLearnMoreHero = (targetTab: string) => {
    setActiveTab(targetTab);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FCFBF7] font-sans overflow-x-hidden selection:bg-[#C5A880] selection:text-black">
      
      {/* Upper Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onBookConsultation={handleBookGeneralConsult} 
      />

      {/* Main Dynamic Workspace Layout */}
      <main className="pt-0">
        
        {/* TAB 1: ACCUEIL */}
        {activeTab === 'accueil' && (
          <div id="home-view-group" className="animate-fadeIn">
            {/* Cinematic slideshow hero banner */}
            <Hero 
              onLearnMore={handleLearnMoreHero} 
              onBookConsultation={handleBookGeneralConsult} 
            />
            {/* Profile bios and Instagram feed */}
            <About />

            {/* Quick Teaser Box promoting collections and ateliers on the index */}
            <section className="bg-black py-20 border-b border-[#C5A880]/15 relative overflow-hidden">
              <div className="max-w-5xl mx-auto px-6 text-center">
                <Sparkles className="w-5 h-5 text-[#D4AF37] mx-auto mb-4 animate-pulse" />
                <h3 className="font-serif text-3xl tracking-widest text-[#FCFBF7] mb-4">L'IMMERSION DES SENS</h3>
                <p className="font-sans text-xs text-[#FCFBF7]/60 max-w-2xl mx-auto leading-relaxed font-light mb-8">
                  Chaque création de Lina Anna est l’expression d’un engagement suprême envers le façonnage artisanal. Nous vous convions à explorer nos galeries thématiques pour découvrir ces pièces d’exception.
                </p>
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => setActiveTab('collections')}
                    className="font-sans text-[10px] tracking-widest uppercase border border-[#C5A880] hover:border-[#D4AF37] py-3.5 px-6 rounded transition-colors text-[#FCFBF7]"
                  >
                    Voir les Collections
                  </button>
                  <button
                    onClick={() => setActiveTab('ateliers')}
                    className="font-sans text-[10px] tracking-widest uppercase bg-[#C5A880] text-black py-3.5 px-6 rounded font-semibold transition-colors"
                  >
                    Découvrir nos Ateliers
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: COLLECTIONS / GALLERY */}
        {activeTab === 'collections' && (
          <div id="collections-view-group" className="pt-20">
            <Gallery onInquire={handleInquireDress} />
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {activeTab === 'services' && (
          <div id="services-view-group" className="pt-20">
            <Services onSelectService={handleSelectService} />
          </div>
        )}

        {/* TAB 4: ATELIERS & STUDIOS MAP */}
        {activeTab === 'ateliers' && (
          <div id="ateliers-view-group" className="pt-20">
            <Ateliers onInquireAtelier={handleInquireAtelier} />
          </div>
        )}

        {/* TAB 5: GRANDES MAISONS COLLABORATIONS */}
        {activeTab === 'maisons' && (
          <div id="maisons-view-group" className="pt-20">
            <GrandesMaisons />
          </div>
        )}

        {/* TAB 6: JOURNAL & BLOG */}
        {activeTab === 'blog' && (
          <div id="blog-view-group" className="pt-20">
            <Blog />
          </div>
        )}

        {/* TAB 7: CONTACT / BOOKING FORM */}
        {activeTab === 'contact' && (
          <div id="contact-view-group" className="pt-20">
            <Contact 
              prefilledService={prefilledService} 
              prefilledCity={prefilledCity} 
            />
          </div>
        )}

      </main>

      {/* Elegant structural haute couture footer */}
      <footer id="main-editorial-footer" className="bg-[#060606] border-t border-[#C5A880]/15 py-16 text-center md:text-left">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/[0.04] pb-12 mb-10">
          
          {/* Col 1 Brand logo */}
          <div className="flex flex-col space-y-4">
            <span className="font-serif text-2xl tracking-[0.2em] text-[#FCFBF7]">LINA ANNA</span>
            <p className="font-sans text-[10px] tracking-widest text-[#C5A880] uppercase">Fashion Designer & Creative Director</p>
            <p className="font-sans text-xs text-[#FCFBF7]/40 leading-relaxed font-light">
              L'excellence intemporelle de la haute couture française et slave façonnée pour l'élite contemporaine internationale.
            </p>
          </div>

          {/* Col 2 Quick sitemap links */}
          <div className="flex flex-col space-y-3.5">
            <h4 className="font-sans text-[10px] tracking-widest text-white/50 uppercase font-semibold">Maison & Navigation</h4>
            <div className="flex flex-col space-y-2 font-sans text-xs text-[#FCFBF7]/70 font-light">
              <button onClick={() => setActiveTab('accueil')} className="hover:text-[#D4AF37] text-left transition-colors cursor-pointer">Accueil (Bio & Actus)</button>
              <button onClick={() => setActiveTab('collections')} className="hover:text-[#D4AF37] text-left transition-colors cursor-pointer">Le Portfolio Modèles</button>
              <button onClick={() => setActiveTab('services')} className="hover:text-[#D4AF37] text-left transition-colors cursor-pointer">Nos Services d'Image</button>
              <button onClick={() => setActiveTab('ateliers')} className="hover:text-[#D4AF37] text-left transition-colors cursor-pointer">Ateliers de Confection</button>
            </div>
          </div>

          {/* Col 3 Ateliers list */}
          <div className="flex flex-col space-y-3.5">
            <h4 className="font-sans text-[10px] tracking-widest text-white/50 uppercase font-semibold text-left">Nos Ateliers & Studios</h4>
            <div className="flex flex-col space-y-2.5 text-xs text-[#FCFBF7]/60 font-sans font-light">
              <p className="flex items-start justify-center md:justify-start space-x-2">
                <span className="text-[#C5A880]">🇮🇪</span>
                <span>Dublin, Irlande (Fitzwilliam Square)</span>
              </p>
              <p className="flex items-start justify-center md:justify-start space-x-2">
                <span className="text-[#C5A880]">🇺🇦</span>
                <span>Kiev, Ukraine (Kiev Street 18)</span>
              </p>
              <p className="flex items-start justify-center md:justify-start space-x-2">
                <span className="text-[#C5A880]">🇷🇺</span>
                <span>St-Pétersbourg, Russie (Nevsky Avenue)</span>
              </p>
            </div>
          </div>

          {/* Col 4 Certifications and contacts */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[10px] tracking-widest text-white/50 uppercase font-semibold">Secrétariat Central</h4>
            <p className="font-sans text-xs text-[#FCFBF7]/70 font-light">
              Tél: <span className="text-[#FCFBF7] font-medium">+353 87 313 0058</span><br/>
              Du Lundi au Samedi (09h30 - 19h00 CET)
            </p>
            
            {/* Quick trust security seals */}
            <div className="flex items-center space-x-2.5 pt-2 justify-center md:justify-start">
              <Shield className="w-4 h-4 text-[#C5A880]" />
              <span className="font-sans text-[8px] text-[#FCFBF7]/40 tracking-wider uppercase">Données Chiffrées SSL — Liaison WhatsApp Certifiée</span>
            </div>
          </div>
        </div>

        {/* Outer credit bar */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-[#FCFBF7]/40 font-sans text-[10px] tracking-widest gap-4">
          <p className="uppercase">
            © 2026 LINA ANNA — HAUTE COUTURE. Tous droits réservés.
          </p>
          <div className="flex space-x-6 uppercase">
            <a href="https://www.instagram.com/lina_annaoff" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">Instagram</a>
            <a href="https://www.facebook.com/linaannaoff1" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">Facebook</a>
            <a href="https://wa.me/353873130058" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors font-semibold">WhatsApp Desk</a>
          </div>
        </div>
      </footer>

      {/* Persistent floating button to scroll to top */}
      <button
        id="scroll-to-top-floating"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-40 p-3 bg-black/80 border border-[#C5A880]/30 hover:border-[#D4AF37] rounded-full text-[#C5A880] hover:text-[#D4AF37] hover:bg-[#C5A880]/15 transition-all shadow-md cursor-pointer hover:scale-105"
        aria-label="Retourner en haut"
      >
        <ArrowUp className="w-4.5 h-4.5" />
      </button>

    </div>
  );
}

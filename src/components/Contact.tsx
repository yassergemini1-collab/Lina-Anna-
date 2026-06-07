import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Mail, Calendar, MapPin, Check, Send, Sparkles, Clock } from 'lucide-react';

interface ContactProps {
  prefilledService?: string;
  prefilledCity?: string;
}

export default function Contact({ prefilledService = '', prefilledCity = '' }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [service, setService] = useState('Conseil en Image & Styling');
  const [city, setCity] = useState('Dublin');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('https://wa.me/353873130058');

  // Sync inputs on prefill shifts
  useEffect(() => {
    if (prefilledService) setService(prefilledService);
    if (prefilledCity) setCity(prefilledCity);
  }, [prefilledService, prefilledCity]);

  // Dynamically format WhatsApp message parameters depending on state values
  useEffect(() => {
    const baseText = `Bonjour Maison Lina Anna, je souhaite réserver une consultation.\n\n*Détails de ma demande:*\n• Nom: ${name || '[Votre Nom]'}\n• Service: ${service}\n• Atelier souhaité: ${city}\n• Téléphone: ${tel || '[Non renseigné]'}\n• Notes de style: ${notes || 'Aucune spécifiée.'}`;
    const encodedText = encodeURIComponent(baseText);
    setWhatsAppUrl(`https://wa.me/353873130058?text=${encodedText}`);
  }, [name, tel, service, city, notes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Simulate submission to the secure server queue
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setTel('');
      setNotes('');
    }, 5000);
  };

  return (
    <section id="contact-form-anchor" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT COLUMN: Luxury Headquarters Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#C5A880]">Demandes de design et fitting</span>
              <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2 mb-6">PRENDRE CONTACT</h2>
              <p className="font-sans text-xs text-[#FCFBF7]/60 leading-relaxed font-light mb-10 max-w-sm">
                Pour toute commande de pièce couture, robe de mariée sur-mesure, séance de relooking d’élite ou réservation de plateau photo.
              </p>

              <div className="space-y-8">
                {/* Contact Cards */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-neutral-900 border border-[#C5A880]/20 rounded-full text-[#D4AF37]">
                    <MessageSquare className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-[#FCFBF7] tracking-wider">Assistance Directe WhatsApp</h4>
                    <p className="font-sans text-[11px] text-[#C5A880] mt-0.5">Discussions instantanées & envois de croquis :</p>
                    <a 
                      href={whatsAppUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-sans text-sm text-[#FCFBF7] hover:text-[#D4AF37] font-medium block mt-1 transition-colors underline decoration-[#C5A880]/30 underline-offset-4"
                    >
                      +353 87 313 0058 (Secrétariat Dublin)
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-neutral-900 border border-[#C5A880]/20 rounded-full text-[#D4AF37]">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-[#FCFBF7] tracking-wider">Courriel de la Direction</h4>
                    <p className="font-sans text-[11px] text-[#C5A880] mt-0.5">Demandes corporate & dossiers presses :</p>
                    <a 
                      href="mailto:atelier@linaanna.com" 
                      className="font-sans text-sm text-[#FCFBF7] hover:text-[#D4AF37] font-medium block mt-1 transition-colors"
                    >
                      atelier@linaanna.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-neutral-900 border border-[#C5A880]/20 rounded-full text-[#D4AF37]">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-[#FCFBF7] tracking-wider">Disponibilités des Fitting</h4>
                    <p className="font-sans text-xs text-[#FCFBF7]/70 mt-1 leading-relaxed font-light">
                      Lundi au Samedi : 09:30 — 19:00 (Heures locales de chaque atelier)<br/>
                      Dimanche : Entretiens sur convocation privilégiée uniquement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote of luxury */}
            <div className="border-t border-white/[0.04] pt-8 mt-12 bg-black/10 rounded-b p-6">
              <span className="font-sans text-[8px] text-[#C5A880] tracking-widest uppercase block mb-1">Réseau Certifié Haute Couture</span>
              <p className="font-sans text-[11px] text-stone-400 font-light leading-relaxed">
                Notre secrétariat traite vos requêtes sous deux heures ouvrées. Les séances de conseil d’image initiales se font via visio sécurisée ou sur site à Dublin, Kiev ou Saint-Pétersbourg.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: The Interactive Form / Success feedback frame */}
          <div className="lg:col-span-7 bg-[#121212] border border-white/[0.04] p-8 md:p-10 rounded shadow-2xl relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form-viewport"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center space-x-2 mb-6">
                    <Calendar className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="font-serif text-xl tracking-wider text-[#FCFBF7] uppercase">Formulaire de Convocation</h3>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Votre Nom complet*</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Elizabeth Bennett"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Courriel de contact*</label>
                        <input 
                          type="email" 
                          required
                          placeholder="elizabeth@domain.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Numéro de Téléphone (WhatsApp)</label>
                        <input 
                          type="tel" 
                          placeholder="e.g. +33 6 12 34 56 78"
                          value={tel}
                          onChange={(e) => setTel(e.target.value)}
                          className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Atelier Attitré</label>
                        <select 
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                        >
                          <option value="Dublin">Flagship Dublin — Irlande</option>
                          <option value="Kiev">Atelier Kiev — Ukraine</option>
                          <option value="Saint Petersburg">Imperial St-Pétersbourg — Russie</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Prestation Demandée</label>
                      <select 
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      >
                        <option value="Conseil en Image & Styling">Conseil en Image & Relooking d'Élite</option>
                        <option value="Campagne de Photographie Mode">Campagne / Shooting Photo Professionnel</option>
                        <option value="Commande de Robe Haute Couture">Commande Spéciale Haute Couture (Lina Anna Collection)</option>
                        <option value="Dior, Armani & Special Consult">Visite Privée Grandes Maisons & Co-Création</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Notes stylistiques & Mensurations préliminaires</label>
                      <textarea 
                        rows={4}
                        placeholder="Veuillez spécifier vos préférences stylistiques, l'occasion spéciale (gala, défilé, mariage), ou toute contrainte d'agenda particulier..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880] transition-colors"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-3">
                      <button
                        type="submit"
                        className="flex-1 bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-4 uppercase rounded font-bold transition-all flex items-center justify-center space-x-2 shadow-lg"
                      >
                        <Send className="w-4 h-4" />
                        <span>TRANSMETTRE LA SÉLECTION</span>
                      </button>

                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-black hover:bg-[#C5A880]/10 border border-[#C5A880] text-[#FCFBF7] hover:text-[#D4AF37] font-sans text-xs tracking-widest py-4 uppercase rounded font-bold transition-all flex items-center justify-center space-x-2 text-center"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-500" />
                        <span>RÉSERVER VIA WHATSAPP (INSTANTANÉ)</span>
                      </a>
                    </div>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="form-success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="py-16 text-center flex flex-col items-center justify-center h-full"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C5A880]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6 animate-pulse">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#C5A880] mb-2">Message Transmis avec Succès</span>
                  <h3 className="font-serif text-3xl text-[#FCFBF7] tracking-wider mb-4 uppercase">Rapport de Style Reçu</h3>
                  
                  <div className="max-w-md text-stone-400 font-sans text-xs leading-relaxed space-y-4 mb-8 font-light">
                    <p>
                      Mère d'art, notre secrétariat d'élite à Dublin a enregistré votre convocation. 
                    </p>
                    <p>
                      Une invitation officielle de drapage vous sera expédiée d'ici quelques instants à l'attention de <strong className="text-white">{name}</strong>.
                    </p>
                    <p className="text-[#C5A880]">
                      * Pour une confirmation encore plus prompte, vous pouvez cliquer sur le lien WhatsApp ci-dessous pour initier un dialogue sécurisé avec Lina Anna.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm justify-center">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-950/40 border border-emerald-900/40 hover:bg-emerald-900/30 text-emerald-300 px-6 py-3.5 font-sans text-[10px] uppercase tracking-widest rounded text-center transition-all"
                    >
                      Poursuivre sur WhatsApp
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="bg-[#1A1A1A] border border-white/5 hover:border-white/10 text-white px-6 py-3.5 font-sans text-[10px] uppercase tracking-widest rounded cursor-pointer transition-all"
                    >
                      Nouveau Formulaire
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

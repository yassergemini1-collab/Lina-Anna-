import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Share2, Heart, MessageSquare, Check, X, Send } from 'lucide-react';
import { INITIAL_INSTAGRAM_POSTS } from '../data/mockData';
import { InstagramPost } from '../types';

export default function About() {
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>(INITIAL_INSTAGRAM_POSTS);
  const [activeStory, setActiveStory] = useState<InstagramPost | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [activeSharePost, setActiveSharePost] = useState<string | null>(null);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setInstagramPosts(prev => prev.map(post => {
      if (post.id === id) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  };

  const handleShareClick = (platform: 'facebook' | 'whatsapp' | 'copy', postCaption?: string) => {
    const shareText = postCaption 
      ? `Regardez cette création de Lina Anna : "${postCaption.slice(0, 50)}..."`
      : "Découvrez l'univers haute couture de Lina Anna — Créatrice de mode internationale.";
    
    const pageUrl = window.location.href;
    
    if (platform === 'facebook') {
      const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareText)}`;
      window.open(fbUrl, '_blank', 'noreferrer');
    } else if (platform === 'whatsapp') {
      const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + pageUrl)}`;
      window.open(waUrl, '_blank', 'noreferrer');
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(pageUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <section id="bio-socials-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Creative Director Bio Part */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-28">
          
          {/* Portrait Image container with designer gold accent frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-2 border border-[#C5A880]/30 rounded transition-all duration-500 group-hover:scale-101 group-hover:border-[#D4AF37]/50" />
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-[#C5A880]/5 -z-10 blur-xl" />
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80" 
              alt="Lina Anna - Creative Director"
              className="w-full h-[550px] object-cover rounded shadow-[0_10px_50px_rgba(0,0,0,0.9)] grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out relative z-10"
              referrerPolicy="no-referrer"
            />
            {/* Visual credential badge */}
            <div className="absolute bottom-6 left-6 z-20 bg-black/85 border border-[#C5A880]/40 px-5 py-3 backdrop-blur-sm rounded">
              <p className="font-serif text-xs tracking-widest text-[#D4AF37] uppercase">Art Direction</p>
              <p className="font-sans text-[9px] text-[#FCFBF7]/60 tracking-wider">Lina Anna © 2026</p>
            </div>
          </div>

          {/* Biography Text Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A880] mb-3">
              L’Âme de la Haute Couture
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mb-8 leading-tight">
              LINA ANNA
            </h2>
            <p className="font-sans text-xs tracking-widest text-[#C5A880] uppercase mb-6 font-medium">
              Fashion Designer & Creative Director
            </p>
            
            <div className="space-y-6 text-[#FCFBF7]/80 font-sans text-sm font-light leading-relaxed mb-8">
              <p>
                Créatrice d’envergure internationale, <strong className="text-[#FCFBF7] font-semibold">Lina Anna</strong> façonne une mode où l’architecture structurelle rencontre la pureté poétique. De ses débuts, nourris par la grandeur impériale d’Europe de l’Est, aux podiums cosmopolites de Paris et Milan, elle imagine des silhouettes audacieuses et sophistiquées.
              </p>
              <p>
                Ses collaborations acclamées avec des maisons de prestige telles que <strong className="text-[#D4AF37] hover:underline cursor-pointer">Christian Dior</strong>, <strong className="text-[#D4AF37] hover:underline cursor-pointer">Armani</strong>, et <strong className="text-[#D4AF37] hover:underline cursor-pointer">Gucci</strong> témoignent de sa vision sans compromis et de son autorité artistique. Chaque modèle Lina Anna est conçu à la manière d’une œuvre d’art totale : des drapés techniques complexes, valorisant la grâce souveraine des femmes modernes.
              </p>
              <p>
                Aujourd’hui, elle dirige trois ateliers signatures à <strong className="text-[#FCFBF7]">Dublin, Kiev, et Saint-Pétersbourg</strong>, fusionnant la rigueur du tailleur classique, les services esthétiques d’élite et une photographie de mode profondément cinématique.
              </p>
            </div>

            {/* Quick Quotation box */}
            <div className="border-l-2 border-[#C5A880]/40 pl-6 py-2 bg-gradient-to-r from-[#C5A880]/5 to-transparent rounded-r mb-8">
              <p className="font-serif italic text-[#FCFBF7] text-base">
                "La mode n'est pas faite pour décorer le corps. Elle est bâtie pour conférer un sentiment de dignité souveraine et de calme absolu."
              </p>
              <span className="font-sans text-[10px] tracking-widest text-[#C5A880] uppercase mt-2 block">— LINA ANNA</span>
            </div>

            {/* Links and sharing info */}
            <div className="flex flex-wrap gap-4 items-center pt-2">
              <button
                id="share-profile-btn"
                onClick={() => setShareOpen(true)}
                className="flex items-center space-x-2 border border-[#C5A880]/40 hover:border-[#D4AF37] py-2.5 px-5 bg-transparent hover:bg-white/[0.04] text-[#C5A880] hover:text-[#D4AF37] text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Partager le Profil</span>
              </button>
              
              <a 
                href="https://wa.me/353873130058"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C5A880]/15 hover:bg-[#C5A880]/25 text-[#FCFBF7] hover:text-[#D4AF37] border border-[#C5A880]/20 py-2.5 px-5 text-xs font-sans tracking-widest uppercase transition-colors duration-300 rounded flex items-center space-x-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>WhatsApp Conseiller</span>
              </a>
            </div>
          </div>
        </div>

        {/* Brand Direct Social Link Banner */}
        <div className="border-t border-b border-[#C5A880]/15 py-10 mb-20 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-black via-[#C5A880]/5 to-black rounded px-8">
          <div>
            <h3 className="font-serif text-xl tracking-wider text-[#FCFBF7]">Suivez la Maison d'Art</h3>
            <p className="font-sans text-xs text-[#FCFBF7]/60 mt-1">Flux réguliers de nos plus récents prototypes sur nos canaux certifiés.</p>
          </div>
          <div className="flex items-center space-x-6">
            <a 
              href="https://www.instagram.com/lina_annaoff" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 group"
            >
              <div className="p-3 rounded-full bg-black border border-[#C5A880]/25 group-hover:border-[#D4AF37] group-hover:bg-[#C5A880]/10 transition-all duration-300">
                <Instagram className="w-5 h-5 text-[#FCFBF7] group-hover:text-[#D4AF37]" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="font-sans text-[10px] text-[#FCFBF7]/50 uppercase tracking-widest">Instagram</p>
                <p className="font-sans text-xs text-[#FCFBF7] group-hover:text-[#D4AF37] font-medium">@lina_annaoff</p>
              </div>
            </a>

            <a 
              href="https://www.facebook.com/linaannaoff1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 group"
            >
              <div className="p-3 rounded-full bg-black border border-[#C5A880]/25 group-hover:border-[#D4AF37] group-hover:bg-[#C5A880]/10 transition-all duration-300">
                <Facebook className="w-5 h-5 text-[#FCFBF7] group-hover:text-[#D4AF37]" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="font-sans text-[10px] text-[#FCFBF7]/50 uppercase tracking-widest">Facebook</p>
                <p className="font-sans text-xs text-[#FCFBF7] group-hover:text-[#D4AF37] font-medium">Lina Anna Off</p>
              </div>
            </a>
          </div>
        </div>

        {/* Instagram Integration Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#C5A880]">Instagram Feed</span>
              <h3 className="font-serif text-2xl md:text-3xl tracking-widest text-[#FCFBF7] mt-1">@LINA_ANNAOFF LIVE</h3>
            </div>
            <a 
              href="https://www.instagram.com/lina_annaoff" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-[#C5A880] hover:text-[#D4AF37] tracking-widest uppercase transition-colors"
            >
              Voir sur l'app
            </a>
          </div>

          {/* Stories highlights bar */}
          <div id="stories-highlights-wrapper" className="flex space-x-6 overflow-x-auto pb-6 mb-10 scrollbar-none">
            {instagramPosts.filter(p => p.type === 'story' || p.type === 'image').map((story, i) => (
              <div 
                key={`story-${story.id}-${i}`}
                onClick={() => setActiveStory(story)}
                className="flex flex-col items-center flex-shrink-0 cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-full p-[2.5px] bg-gradient-to-tr from-[#C5A880] via-[#D4AF37] to-amber-900 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-full bg-[#0A0A0A] p-[2px]">
                    <img 
                      src={story.mediaUrl} 
                      alt="Story" 
                      className="w-full h-full rounded-full object-cover filter brightness-90 group-hover:brightness-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <span className="font-sans text-[9px] text-[#FCFBF7]/70 mt-2 tracking-widest uppercase scale-90 group-hover:text-[#D4AF37]">
                  {i === 0 ? 'Paris Backstage' : i === 1 ? 'Fitting Kiev' : i === 2 ? 'New Links' : 'Saint-P.'}
                </span>
              </div>
            ))}
          </div>

          {/* Grid of posts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instagramPosts.map((post) => (
              <div 
                key={post.id}
                id={`ig-post-${post.id}`}
                className="bg-[#121212] border border-white/[0.04] hover:border-[#C5A880]/30 rounded overflow-hidden group transition-all duration-300 hover:shadow-[0_15px_30px_rgba(0,0,0,0.8)] relative"
              >
                {/* Media frame */}
                <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => setActiveStory(post)}>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center space-x-6">
                    <button 
                      id={`ig-post-like-${post.id}`}
                      onClick={(e) => handleLike(post.id, e)}
                      className="flex items-center space-x-2 text-[#FCFBF7] hover:text-[#D4AF37] transition-colors"
                    >
                      <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                      <span className="font-sans text-sm font-medium">{post.likes}</span>
                    </button>
                    <div className="flex items-center space-x-2 text-[#FCFBF7]">
                      <MessageSquare className="w-5 h-5" />
                      <span className="font-sans text-sm font-medium">{post.commentsCount}</span>
                    </div>
                  </div>
                  <img 
                    src={post.mediaUrl} 
                    alt="Instagram Post" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {post.type === 'video' && (
                    <span className="absolute top-3 right-3 bg-black/75 text-[#FCFBF7] font-sans text-[8px] tracking-widest px-2 py-1 uppercase rounded border border-white/10 z-10">
                      Vidéo
                    </span>
                  )}
                  {post.type === 'story' && (
                    <span className="absolute top-3 right-3 bg-[#D4AF37] text-black font-sans text-[8px] tracking-widest px-2 py-1 uppercase rounded font-bold z-10">
                      Story
                    </span>
                  )}
                </div>

                {/* Body caption summary */}
                <div className="p-4 flex flex-col justify-between h-40">
                  <p className="font-sans text-xs text-[#FCFBF7]/75 line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-white/[0.04] pt-3 mt-2">
                    <span className="font-sans text-[9px] text-[#C5A880] tracking-widest uppercase">@lina_annaoff</span>
                    <button
                      id={`share-post-btn-${post.id}`}
                      onClick={() => setActiveSharePost(post.id)}
                      className="text-[#FCFBF7]/40 hover:text-[#D4AF37] transition-all p-1"
                      aria-label="Partager ce post"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Inline share dropdown overlay per post */}
                <AnimatePresence>
                  {activeSharePost === post.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute inset-x-0 bottom-0 bg-[#0E0E0E] border-t border-[#C5A880]/30 z-20 p-4"
                    >
                      <div className="flex items-center justify-between mb-3 border-b border-white/[0.04] pb-2">
                        <span className="font-sans text-[9px] tracking-widest text-[#C5A880] uppercase">Partager l'œuvre</span>
                        <button onClick={() => setActiveSharePost(null)} className="text-[#FCFBF7]/50 hover:text-[#FCFBF7]">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => {
                            handleShareClick('whatsapp', post.caption);
                            setActiveSharePost(null);
                          }}
                          className="bg-emerald-950/40 border border-emerald-900/35 hover:bg-emerald-900/30 text-emerald-300 py-2.5 font-sans text-[9px] uppercase tracking-widest rounded transition-all text-center"
                        >
                          WhatsApp
                        </button>
                        <button
                          onClick={() => {
                            handleShareClick('facebook', post.caption);
                            setActiveSharePost(null);
                          }}
                          className="bg-blue-950/40 border border-blue-900/35 hover:bg-blue-900/30 text-blue-300 py-2.5 font-sans text-[9px] uppercase tracking-widest rounded transition-all text-center"
                        >
                          Facebook
                        </button>
                        <button
                          onClick={() => {
                            handleShareClick('copy', post.caption);
                            setActiveSharePost(null);
                          }}
                          className="bg-stone-900 border border-zinc-800 hover:bg-zinc-800 text-stone-300 py-2.5 font-sans text-[9px] uppercase tracking-widest rounded transition-all text-center"
                        >
                          {copiedLink ? 'Copié !' : 'Copier'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Full screen Instagram story/post light-box modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-110 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setActiveStory(null)}
              className="absolute top-6 right-6 text-[#FCFBF7]/75 hover:text-[#FCFBF7] p-3 rounded-full hover:bg-white/5 transition-all cursor-pointer z-120"
              aria-label="Fermer la vue"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="bg-[#0E0E0E] border border-[#C5A880]/30 rounded max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <div className="md:w-1/2 aspect-square md:aspect-auto md:h-[600px] overflow-hidden bg-black flex items-center">
                <img 
                  src={activeStory.mediaUrl} 
                  alt="Story Visual representation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-between h-full bg-[#0E0E0E]">
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 rounded-full border border-[#C5A880] p-[2px]">
                      <div className="w-full h-full bg-[#1A1A1A] rounded-full flex items-center justify-center font-serif text-amber-500 font-bold text-xs">LA</div>
                    </div>
                    <div>
                      <h4 className="font-serif text-sm text-[#FCFBF7] tracking-widest font-semibold uppercase">LINA ANNA</h4>
                      <p className="font-sans text-[8px] text-[#C5A880] tracking-widest uppercase">Creative Director</p>
                    </div>
                  </div>
                  <p className="font-sans text-sm text-[#FCFBF7]/85 leading-relaxed font-light mt-4">
                    {activeStory.caption}
                  </p>
                </div>

                <div className="border-t border-white/[0.04] pt-6 mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <button 
                      onClick={(e) => handleLike(activeStory.id, e)}
                      className="flex items-center space-x-2 text-[#FCFBF7] hover:text-[#D4AF37] transition-all"
                    >
                      <Heart className={`w-5 h-5 ${activeStory.isLiked ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                      <span className="font-sans text-xs tracking-wider">{activeStory.likes} J'aime</span>
                    </button>
                    <span className="font-sans text-[9px] text-[#FCFBF7]/40 tracking-widest">PUBLICATION OFFICIELLE</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <button
                      onClick={() => handleShareClick('whatsapp', activeStory.caption)}
                      className="bg-emerald-950/40 border border-emerald-900/30 hover:bg-emerald-900/20 text-emerald-400 py-2.5 font-sans text-[10px] uppercase tracking-widest rounded text-center"
                    >
                      WhatsApp
                    </button>
                    <button
                      onClick={() => handleShareClick('facebook', activeStory.caption)}
                      className="bg-blue-950/40 border border-blue-900/30 hover:bg-blue-900/20 text-blue-400 py-2.5 font-sans text-[10px] uppercase tracking-widest rounded text-center"
                    >
                      Facebook
                    </button>
                    <button
                      onClick={() => handleShareClick('copy', activeStory.caption)}
                      className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-stone-300 py-2.5 font-sans text-[10px] uppercase tracking-widest rounded text-center"
                    >
                      {copiedLink ? 'Copié !' : 'Copier'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global general bio-share modal */}
      <AnimatePresence>
        {shareOpen && (
          <div className="fixed inset-0 bg-black/85 z-110 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#121212] border border-[#C5A880]/30 rounded p-8 max-w-sm w-full relative"
            >
              <button 
                onClick={() => setShareOpen(false)} 
                className="absolute top-4 right-4 text-[#FCFBF7]/60 hover:text-[#FCFBF7]"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-serif text-lg tracking-wider text-[#FCFBF7] mb-2 uppercase">Partager Lina Anna</h3>
              <p className="font-sans text-xs text-[#FCFBF7]/60 mb-6 leading-relaxed">
                Invitez vos contacts à explorer l'excellence internationale et la haute couture de Lina Anna.
              </p>

              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => {
                    handleShareClick('whatsapp');
                    setShareOpen(false);
                  }}
                  className="w-full bg-[#128C7E] hover:bg-[#075E54] text-white py-3 rounded text-xs font-sans uppercase tracking-[0.2em]"
                >
                  Partager via WhatsApp
                </button>
                <button
                  onClick={() => {
                    handleShareClick('facebook');
                    setShareOpen(false);
                  }}
                  className="w-full bg-[#3B5998] hover:bg-[#2D4373] text-white py-3 rounded text-xs font-sans uppercase tracking-[0.2em]"
                >
                  Partager via Facebook
                </button>
                <button
                  onClick={() => {
                    handleShareClick('copy');
                    setShareOpen(false);
                  }}
                  className="w-full bg-[#1A1A1A] text-[#C5A880] border border-[#C5A880]/30 hover:bg-neutral-800 py-3 rounded text-xs font-sans uppercase tracking-[0.2em] transition-all"
                >
                  {copiedLink ? 'Lien de page Copié !' : 'Copier le lien du site'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Heart, BookOpen, Clock, X, ChevronRight, Share2, Plus, PenTool } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedSubCat, setSelectedSubCat] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [showAddArticle, setShowAddArticle] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [newCategory, setNewCategory] = useState<BlogPost['category']>('Tutorial');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('lina_anna_editorial_posts');
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {
        setPosts(INITIAL_BLOG_POSTS);
      }
    } else {
      setPosts(INITIAL_BLOG_POSTS);
    }
  }, []);

  const savePosts = (updated: BlogPost[]) => {
    setPosts(updated);
    localStorage.setItem('lina_anna_editorial_posts', JSON.stringify(updated));
  };

  const handleLikeArticle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = posts.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    savePosts(updated);
  };

  const handleReadArticle = (post: BlogPost) => {
    // Increment simulated view
    const updated = posts.map(p => {
      if (p.id === post.id) {
        return { ...p, views: p.views + 1 };
      }
      return p;
    });
    savePosts(updated);
    setActiveArticle({ ...post, views: post.views + 1 });
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost: BlogPost = {
      id: `blog-${Date.now()}`,
      title: newTitle,
      excerpt: newExcerpt || 'Récit exclusif de notre atelier, détaillant les innovations stylistiques et l’idéal créateur de la maison.',
      content: newContent,
      readTime: `${Math.max(3, Math.ceil(newContent.split(' ').length / 150))} min read`,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      category: newCategory,
      author: 'Lina Anna',
      image: newCategory === 'Behind The Scenes' 
        ? 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
        : 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
      views: 12,
      likes: 1
    };

    const updated = [newPost, ...posts];
    savePosts(updated);

    // Reset Form
    setNewTitle('');
    setNewExcerpt('');
    setNewContent('');
    setShowAddArticle(false);
  };

  const filteredPosts = selectedSubCat === 'All'
    ? posts
    : posts.filter(p => p.category === selectedSubCat);

  return (
    <section id="runway-journal-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#C5A880]">L'Édito Mode & Backstage</span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2">LE JOURNAL & LES COULISSES</h2>
            <p className="font-sans text-xs text-[#FCFBF7]/50 mt-2 max-w-lg leading-relaxed">
              Tutoriels de drapés, décryptage stylistique, reportages exclusifs au cœur de nos ateliers de Dublin, Kiev, et Saint-Pétersbourg.
            </p>
          </div>

          <button
            id="write-article-trigger"
            onClick={() => setShowAddArticle(true)}
            className="flex items-center space-x-2 bg-[#121212] border border-[#C5A880]/30 hover:border-[#D4AF37] hover:bg-[#C5A880]/10 text-[#C5A880] hover:text-[#D4AF37] px-5 py-3 text-xs font-sans tracking-widest uppercase transition-all rounded shadow-lg cursor-pointer"
          >
            <PenTool className="w-4 h-4" />
            <span>RÉDIGER UNE ACTUALITÉ</span>
          </button>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-4 border-b border-white/[0.05] pb-5 mb-12">
          {['All', 'Tutorial', 'Trend', 'Behind The Scenes'].map((sub) => (
            <button
              key={sub}
              id={`blog-cat-btn-${sub.toLowerCase().replace(' ', '-')}`}
              onClick={() => setSelectedSubCat(sub)}
              className={`font-sans text-[10px] tracking-widest uppercase py-2 px-5 transition-all duration-300 rounded border ${
                selectedSubCat === sub
                  ? 'border-[#D4AF37] bg-white/[0.04] text-[#D4AF37]'
                  : 'border-transparent text-[#FCFBF7]/70 hover:text-[#FCFBF7] hover:border-white/10'
              }`}
            >
              {sub === 'All' ? 'Tous les articles' : sub === 'Behind The Scenes' ? 'Coulisses' : sub}
            </button>
          ))}
        </div>

        {/* Editorial Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                id={`blog-card-${post.id}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="bg-[#121212] border border-white/[0.04] hover:border-[#C5A880]/30 rounded overflow-hidden flex flex-col justify-between group hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => handleReadArticle(post)}
              >
                <div>
                  {/* Aspect ratio picture */}
                  <div className="w-full h-56 overflow-hidden relative bg-black border-b border-white/[0.03]">
                    <span className="absolute top-4 left-4 z-20 bg-black/80 border border-[#C5A880]/30 font-sans text-[8px] tracking-widest px-3 py-1.5 uppercase text-[#C5A880] rounded">
                      {post.category}
                    </span>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-1000 ease-out font-light"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-8 pb-5">
                    <div className="flex items-center space-x-4 text-white/40 font-sans text-[9px] uppercase tracking-widest mb-3">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-[#C5A880]" />
                        <span>{post.readTime}</span>
                      </span>
                      <span>•</span>
                      <span>By {post.author}</span>
                    </div>

                    <h3 className="font-serif text-xl md:text-2xl tracking-wider text-[#FCFBF7] mb-3 group-hover:text-[#D4AF37] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="font-sans text-xs text-[#FCFBF7]/70 leading-relaxed font-light line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0 border-t border-white/[0.03] mt-2 flex items-center justify-between">
                  <span className="font-sans text-[10px] tracking-widest text-[#D4AF37] uppercase flex items-center group-hover:translate-x-2 transition-transform">
                    <span>Lire la suite</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </span>

                  <div className="flex items-center space-x-4 text-white/30 text-xs">
                    <span className="flex items-center space-x-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{post.views}</span>
                    </span>
                    <button
                      id={`like-blog-btn-${post.id}`}
                      onClick={(e) => handleLikeArticle(post.id, e)}
                      className="flex items-center space-x-1 hover:text-[#D4AF37] transition-colors"
                    >
                      <Heart className="w-3.5 h-3.5" />
                      <span>{post.likes}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Global Art Article Reading Viewport Overlap Modal */}
        <AnimatePresence>
          {activeArticle && (
            <div className="fixed inset-0 bg-black/95 z-110 flex items-center justify-center p-4 backdrop-blur-md">
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-6 right-6 text-white/75 hover:text-white p-3 rounded-full hover:bg-white/5 transition-all z-120 cursor-pointer"
                aria-label="Fermer le journal"
              >
                <X className="w-8 h-8" />
              </button>

              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 35 }}
                className="bg-[#0E0E0E] border border-[#C5A880]/30 rounded max-w-3xl w-full overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
              >
                {/* Header picture frame */}
                <div className="w-full h-80 relative overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-black/40 to-[#0E0E0E]/60 z-10" />
                  <span className="absolute top-8 left-8 z-20 bg-[#D4AF37] text-black font-sans text-[9px] tracking-widest px-4 py-2 uppercase font-semibold">
                    {activeArticle.category}
                  </span>
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-8 left-8 right-8 z-20">
                    <p className="font-sans text-[10px] tracking-widest text-[#C5A880] uppercase mb-1">
                      Maison Lina Anna — {activeArticle.date}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#FCFBF7] tracking-wider leading-tight">
                      {activeArticle.title}
                    </h3>
                  </div>
                </div>

                {/* Body paragraph copy scrolled */}
                <div className="p-8 md:p-12 overflow-y-auto leading-relaxed text-sm font-sans text-stone-300 font-light space-y-6">
                  
                  {/* Split formatted body rows render helper */}
                  <div className="border-b border-white/[0.04] pb-6 mb-4 flex justify-between items-center text-xs text-stone-500">
                    <div className="flex items-center space-x-6">
                      <span className="uppercase tracking-widest">Auteur : {activeArticle.author}</span>
                      <span className="flex items-center space-x-1 uppercase tracking-widest">
                        <Clock className="w-3.5 h-3.5 mr-1" /> {activeArticle.readTime}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center text-xs">
                        <Eye className="w-4 h-4 mr-1.5" /> {activeArticle.views} vues
                      </span>
                      <button
                        onClick={(e) => {
                          if (activeArticle) {
                            handleLikeArticle(activeArticle.id, e);
                            setActiveArticle(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
                          }
                        }}
                        className="flex items-center text-xs text-[#FCFBF7] hover:text-[#D4AF37] transition-all"
                      >
                        <Heart className="w-4 h-4 mr-1.5 fill-[#D4AF37]/20" /> {activeArticle.likes} J'aime
                      </button>
                    </div>
                  </div>

                  {/* Manual splitting layout of raw content content tags */}
                  <div id="blog-content-body-rendered" className="space-y-6">
                    {activeArticle.content.split('\n\n').map((paragraph, i) => {
                      if (paragraph.startsWith('### ')) {
                        return (
                          <h4 key={i} className="font-serif text-2xl tracking-wider text-[#D4AF37] pt-4 mb-2">
                            {paragraph.replace('### ', '')}
                          </h4>
                        );
                      }
                      if (paragraph.startsWith('**Key styling tips for 2026:**') || paragraph.startsWith('**Key styling tips for**')) {
                        return (
                          <p key={i} className="font-sans text-xs tracking-wider text-[#C5A880] uppercase mt-4 mb-2 font-medium">
                            {paragraph}
                          </p>
                        );
                      }
                      if (paragraph.startsWith('- ')) {
                        return (
                          <ul key={i} className="list-disc pl-5 space-y-2 text-stone-300 font-sans text-xs font-light">
                            {paragraph.split('\n').map((li, liIdx) => (
                              <li key={liIdx}>{li.replace('- ', '')}</li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={i} className="text-[#FCFBF7]/90 leading-relaxed text-sm font-sans font-light">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>

                  <div className="pt-10 border-t border-white/[0.04] mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-sans text-[9px] text-[#C5A880] tracking-widest uppercase italic">
                      "Dessiner, c'est sculpter une intention sur le tissu du temps."
                    </span>
                    <button
                      onClick={() => {
                        setActiveArticle(null);
                        const contactAnchor = document.getElementById('contact-form-anchor');
                        if (contactAnchor) {
                          contactAnchor.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="bg-stone-900 border border-zinc-800 hover:border-[#D4AF37] text-white py-2 px-6 rounded text-xs font-sans tracking-widest uppercase transition-colors"
                    >
                      Discuter du sujet à l'Atelier
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dynamic Add Article Panel simulation */}
        <AnimatePresence>
          {showAddArticle && (
            <div className="fixed inset-0 bg-black/95 z-110 flex items-center justify-center p-4 backdrop-blur-md">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-[#0E0E0E] border border-[#C5A880]/35 rounded p-8 max-w-xl w-full relative shadow-2xl"
              >
                <button
                  onClick={() => setShowAddArticle(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-6 border-b border-white/[0.05] pb-4">
                  <PenTool className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <h3 className="font-serif text-lg tracking-wider text-[#FCFBF7] uppercase">Raconter l'actualité de la Maison</h3>
                    <p className="font-sans text-[9px] text-[#C5A880] tracking-widest uppercase">Publiez une note, tutoriel ou backstage diariste</p>
                  </div>
                </div>

                <form onSubmit={handleCreatePost} className="space-y-4">
                  <div>
                    <label className="block text-stone-400 font-sans text-[9px] tracking-widest uppercase mb-1">Titre de l'Article*</label>
                    <input
                      type="text"
                      required
                      placeholder="ex: Le drapé asymétrique du lin bio"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-400 font-sans text-[9px] tracking-widest uppercase mb-1">Catégorie*</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as BlogPost['category'])}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      >
                        <option value="Tutorial">Tutorial / Technique</option>
                        <option value="Trend">Trend / Tendances</option>
                        <option value="Behind The Scenes">Behind The Scenes (Ateliers)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-stone-400 font-sans text-[9px] tracking-widest uppercase mb-1">Court Résumé (Excerpt)</label>
                      <input
                        type="text"
                        placeholder="Une brève accroche séduisante d'une phrase..."
                        value={newExcerpt}
                        onChange={(e) => setNewExcerpt(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-400 font-sans text-[9px] tracking-widest uppercase mb-1">Contenu de l'Article*</label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Utilisez ### pour vos sous-titres de blog élégants...&#10;&#10;Décrivez les points clés de votre processus créatif, de l'esquisse de Lina Anna aux essayages à Dublin ou Kiev."
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-3.5 uppercase rounded font-bold transition-all"
                    >
                      PUBLIER SUR LE JOURNAL PRIVÉ
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

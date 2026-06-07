import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Eye, Heart, Camera, X, Check, HelpCircle, ArrowUpRight } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface GalleryProps {
  onInquire: (product: Product) => void;
}

const LUXURY_IMAGE_PRESETS = [
  { url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80', label: 'Robes Satin Ivoire' },
  { url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', label: 'Couture Noire Moderne' },
  { url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80', label: 'Tailleur Midnight Studio' },
  { url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80', label: 'Plaid Classique Parisien' },
  { url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80', label: 'Imperial Velvet & Accessoires' }
];

export default function Gallery({ onInquire }: GalleryProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Form states for simulated daily uploader
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<Product['category']>('Haute Couture');
  const [newProdPrice, setNewProdPrice] = useState('€12,500');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdNotes, setNewProdNotes] = useState('');
  const [selectedPresetImage, setSelectedPresetImage] = useState(LUXURY_IMAGE_PRESETS[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [newProdSizes, setNewProdSizes] = useState<string[]>(['FR 36', 'FR 38']);

  useEffect(() => {
    const saved = localStorage.getItem('lina_anna_dynamic_collections');
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }
  }, []);

  const saveProducts = (updated: Product[]) => {
    setProducts(updated);
    localStorage.setItem('lina_anna_dynamic_collections', JSON.stringify(updated));
  };

  const handleLikeProduct = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = products.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    saveProducts(updated);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const newProd: Product = {
      id: `custom-${Date.now()}`,
      name: newProdName,
      description: newProdDesc || 'Bespoke high luxury couture garment drafted under special creative supervision in the Lina Anna European network.',
      category: newProdCategory,
      price: newProdPrice,
      image: customImageUrl.trim() || selectedPresetImage,
      designerNote: newProdNotes || 'Crafted manually in response to the architectural curves of modern high-fashion aesthetics.',
      likes: Math.floor(Math.random() * 15) + 1,
      sizes: newProdSizes.length > 0 ? newProdSizes : ['Standard / Custom Fitted']
    };

    const updated = [newProd, ...products];
    saveProducts(updated);

    // Reset Form
    setNewProdName('');
    setNewProdDesc('');
    setNewProdNotes('');
    setShowUploadModal(false);
  };

  const toggleSizeCategory = (sz: string) => {
    if (newProdSizes.includes(sz)) {
      setNewProdSizes(prev => prev.filter(s => s !== sz));
    } else {
      setNewProdSizes(prev => [...prev, sz]);
    }
  };

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="collections-galerie-section" className="bg-[#0A0A0A] py-24 border-b border-[#C5A880]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-[#C5A880]">Collections Haute Couture & Pret-A-Porter</span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FCFBF7] mt-2">LE PORTFOLIO DES MODÈLES</h2>
            <p className="font-sans text-xs text-[#FCFBF7]/50 mt-2 max-w-lg leading-relaxed">
              Explorez nos chefs-d'œuvre de couture contemporaine drapés à la main. Pièces uniques de designer et collections haut de gamme.
            </p>
          </div>

          <button
            id="open-upload-portal"
            onClick={() => setShowUploadModal(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-stone-900 to-black hover:from-[#C5A880]/15 hover:to-[#C5A880]/5 text-[#C5A880] hover:text-[#D4AF37] border border-[#C5A880]/30 hover:border-[#D4AF37]/50 py-3 px-6 text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)] h-fit"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>AJOUTER UN MODÈLE (Atelier)</span>
          </button>
        </div>

        {/* Gallery Interactive Category Filter Navbar */}
        <div className="flex flex-wrap items-center gap-4 border-b border-white/[0.05] pb-6 mb-12">
          {['All', 'Haute Couture', 'Pret-A-Porter', 'Accessoire'].map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(' ', '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`font-sans text-[10px] tracking-widest uppercase py-2 px-5 transition-all duration-300 rounded-full border ${
                selectedCategory === cat
                  ? 'border-[#D4AF37] bg-[#C5A880]/10 text-[#D4AF37]'
                  : 'border-white/5 hover:border-white/20 text-[#FCFBF7]/70'
              }`}
            >
              {cat === 'All' ? 'Toutes Créations' : cat}
            </button>
          ))}
        </div>

        {/* Products Dynamic Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                id={`model-card-${prod.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative cursor-pointer"
                onClick={() => setActiveProduct(prod)}
              >
                {/* Visual Image card box with luxury golden margins */}
                <div className="aspect-[3/4] overflow-hidden bg-black border border-white/[0.05] relative rounded">
                  {/* Absolute category tag */}
                  <span className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-md border border-[#C5A880]/30 font-sans text-[8px] tracking-widest px-3 py-1.5 uppercase text-[#C5A880] rounded">
                    {prod.category}
                  </span>

                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* High luxury frame glow on hover */}
                  <div className="absolute inset-0 border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/35 transition-all duration-500 z-10 p-6 flex flex-col justify-between bg-gradient-to-t from-[#0A0A0A]/95 via-black/20 to-transparent opacity-0 group-hover:opacity-100">
                    
                    <div className="flex justify-end pt-2">
                      <button
                        id={`like-prod-btn-${prod.id}`}
                        onClick={(e) => handleLikeProduct(prod.id, e)}
                        className="p-2 border border-white/10 hover:border-[#D4AF37]/50 rounded-full bg-black/60 text-white hover:text-[#D4AF37] transition-all"
                        aria-label="Aimer cette création"
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Quick view text group */}
                    <div className="flex flex-col text-left">
                      <p className="font-sans text-[9px] tracking-widest text-[#C5A880] uppercase mb-1">{prod.category}</p>
                      <h3 className="font-serif text-xl tracking-wider text-[#FCFBF7] font-medium">{prod.name}</h3>
                      <p className="font-sans text-xs text-[#D4AF37]/80 mt-1 font-semibold">{prod.price}</p>
                      
                      <div className="flex items-center space-x-2 text-[#FCFBF7]/50 text-[10px] mt-4 hover:text-[#D4AF37] transition-colors">
                        <span className="tracking-widest uppercase">Inspecter les détails</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Plain/Subtle Label for screen readers or standard desktop when not hovered */}
                <div id={`model-details-${prod.id}`} className="mt-4 flex justify-between items-start group-hover:opacity-60 transition-opacity">
                  <div>
                    <h4 className="font-serif text-base tracking-wider text-[#FCFBF7]">{prod.name}</h4>
                    <p className="font-sans text-[10px] text-[#C5A880] uppercase tracking-widest mt-1">Lina Anna Original</p>
                  </div>
                  <span className="font-sans text-xs text-[#D4AF37] font-semibold">{prod.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Global Product inspect detail drawer modal */}
        <AnimatePresence>
          {activeProduct && (
            <div className="fixed inset-0 bg-black/95 z-110 flex items-center justify-center p-4 backdrop-blur-md">
              <button
                onClick={() => setActiveProduct(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/5 transition-all cursor-pointer z-120"
                aria-label="Fermer"
              >
                <X className="w-8 h-8" />
              </button>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="bg-[#0E0E0E] border border-[#C5A880]/30 rounded max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
              >
                {/* Product Photo section */}
                <div className="md:w-1/2 aspect-square md:aspect-auto md:h-[650px] overflow-hidden bg-black p-4 flex items-center justify-center relative">
                  <span className="absolute top-8 left-8 bg-black/85 backdrop-blur-sm border border-[#C5A880]/20 font-sans text-[9px] tracking-widest px-4 py-2 uppercase text-[#D4AF37]">
                    {activeProduct.category}
                  </span>
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="w-full h-full object-cover rounded"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Detailed description panel */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto max-h-[60vh] md:max-h-[650px]">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A880]">Lina Anna Premium</span>
                      <span className="font-sans text-xs text-[#FCFBF7]/50">Réf: LA-{activeProduct.id.slice(0, 5).toUpperCase()}</span>
                    </div>

                    <h3 className="font-serif text-3xl tracking-widest text-[#FCFBF7] mb-3">{activeProduct.name}</h3>
                    <p className="font-sans text-lg text-[#D4AF37] font-semibold mb-6">{activeProduct.price}</p>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-sans text-[9px] tracking-widest uppercase text-[#FCFBF7]/50 mb-1.5">Description</h4>
                        <p className="font-sans text-xs text-[#FCFBF7]/80 leading-relaxed font-light">{activeProduct.description}</p>
                      </div>

                      <div>
                        <h4 className="font-sans text-[9px] tracking-widest uppercase text-[#FCFBF7]/50 mb-1.5">Note du Designer</h4>
                        <div className="bg-white/[0.02] border border-white/[0.04] p-3.5 rounded flex items-start space-x-3">
                          <span className="font-serif text-[#D4AF37] italic text-xl">"</span>
                          <p className="font-sans text-[11px] text-[#C5A880] leading-relaxed italic">{activeProduct.designerNote}</p>
                        </div>
                      </div>

                      {activeProduct.collaborations && activeProduct.collaborations.length > 0 && (
                        <div>
                          <h4 className="font-sans text-[9px] tracking-widest uppercase text-[#FCFBF7]/50 mb-1.5">Atelier & Maison de Collaboration</h4>
                          <div className="flex flex-wrap gap-2">
                            {activeProduct.collaborations?.map((collab, i) => (
                              <span key={i} className="bg-black border border-[#C5A880]/30 font-sans text-[9px] text-[#FCFBF7] tracking-wider py-1 px-3 rounded">
                                {collab}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <h4 className="font-sans text-[9px] tracking-widest uppercase text-[#FCFBF7]/50 mb-1.5">Tailles Disponibles</h4>
                        <div className="flex gap-2">
                          {activeProduct.sizes.map((sz, i) => (
                            <span key={i} className="border border-white/10 font-sans text-[10px] text-[#FCFBF7] py-1 px-2.5 rounded hover:border-[#D4AF37] transition-all">
                              {sz}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/[0.04] mt-8 flex flex-col space-y-3">
                    <button
                      id="inquire-couture-btn"
                      onClick={() => {
                        onInquire(activeProduct);
                        setActiveProduct(null);
                      }}
                      className="w-full bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-3.5 uppercase rounded font-medium transition-colors"
                    >
                      COMMANDER / RÉSERVER UN ESSAYAGE
                    </button>
                    <p className="font-sans text-[8px] text-center text-[#FCFBF7]/40 uppercase tracking-widest">
                      * Une pièce couture fait l'objet d'essayages physiques à Dublin, Kiev ou Saint-Pétersbourg.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Brand New Dress Daily Upload Simulator Modal */}
        <AnimatePresence>
          {showUploadModal && (
            <div className="fixed inset-0 bg-black/90 z-110 flex items-center justify-center p-4 backdrop-blur-md">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-[#0E0E0E] border border-[#C5A880]/35 rounded p-8 max-w-2xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="absolute top-4 right-4 text-white/60 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-6">
                  <Camera className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <h3 className="font-serif text-xl tracking-wider text-[#FCFBF7] uppercase">Créateur d'Atelier - Upload Quotidien</h3>
                    <p className="font-sans text-[10px] text-[#C5A880] tracking-widest uppercase">Ajout instantané de nouveaux modèles dans la galerie</p>
                  </div>
                </div>

                <form onSubmit={handleAddProduct} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Nom du Vêtement*</label>
                      <input
                        type="text"
                        required
                        placeholder="ex: Robe impériale en dentelle d'argent"
                        value={newProdName}
                        onChange={(e) => setNewProdName(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Prix Estimé</label>
                      <input
                        type="text"
                        placeholder="ex: €14,000"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Catégorie Haute*</label>
                      <select
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value as Product['category'])}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      >
                        <option value="Haute Couture">Haute Couture</option>
                        <option value="Pret-A-Porter">Pret-A-Porter</option>
                        <option value="Accessoire">Accessoire</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Sizes requis</label>
                      <div className="flex gap-2 pt-1 flex-wrap">
                        {['FR 34', 'FR 36', 'FR 38', 'FR 40', 'Standard'].map(sz => (
                          <button
                            type="button"
                            key={sz}
                            onClick={() => toggleSizeCategory(sz)}
                            className={`px-3 py-1 text-[9px] font-sans rounded border ${
                              newProdSizes.includes(sz)
                                ? 'border-[#D4AF37] text-[#D4AF37] bg-[#C5A880]/10'
                                : 'border-white/10 text-white/50 hover:border-white/30'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* High Resolution Image Selection */}
                  <div>
                    <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Sélectionner une photo HD Couture</label>
                    
                    {/* Presets */}
                    <div className="grid grid-cols-5 gap-2.5 mb-3.5">
                      {LUXURY_IMAGE_PRESETS.map((preset, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedPresetImage(preset.url);
                            setCustomImageUrl('');
                          }}
                          className={`cursor-pointer aspect-square rounded overflow-hidden relative border-2 ${
                            selectedPresetImage === preset.url && !customImageUrl
                              ? 'border-[#D4AF37]'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>

                    <div className="relative">
                      <span className="font-sans text-[8px] text-[#C5A880] uppercase tracking-wider block mb-1">ou saisir l'URL d'une autre image HD</span>
                      <input
                        type="url"
                        placeholder="ex: https://images.unsplash.com/photo-..."
                        value={customImageUrl}
                        onChange={(e) => setCustomImageUrl(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Description du Modèle</label>
                    <textarea
                      rows={2}
                      placeholder="ex: Gilet croisé muni d'ornements baroques cousus d'or..."
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3.5 py-2 px-3 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 font-sans text-[10px] tracking-widest uppercase mb-1">Notes Artistiques du Designer</label>
                    <textarea
                      rows={2}
                      placeholder="ex: Inspiré par l'art floral des archives privées de 1950..."
                      value={newProdNotes}
                      onChange={(e) => setNewProdNotes(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3.5 py-2.5 font-sans text-xs text-white focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#C5A880] hover:bg-[#D4AF37] text-black font-sans text-xs tracking-widest py-3.5 uppercase rounded font-bold transition-all"
                    >
                      IMPORTER DANS LA COLLECTION EN DIRECT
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

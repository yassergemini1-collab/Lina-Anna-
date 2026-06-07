import { Product, Service, Atelier, Maison, BlogPost, InstagramPost } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'l-01',
    name: 'Aurelia Gilded Ballgown',
    description: 'An exceptional hand-embroidered silk-faille gown featuring cascading gold-leaf filigree along the waistline and a structured architectural bodice. Each bead is manually sewn by master artisans.',
    category: 'Haute Couture',
    price: '€18,500',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    designerNote: 'Inspired by the baroque architecture of Kiev and St. Petersburg. Created using raw silk sourced directly from Lyon.',
    collaborations: ['Christian Dior Haute Couture Atelier'],
    likes: 148,
    sizes: ['FR 34 (Custom fitted)', 'FR 36', 'FR 38']
  },
  {
    id: 'l-02',
    name: 'Midnight Crepe Tuxedo Set',
    description: 'Double-breasted tailored pantsuit in bespoke midnight-black wool-crepe. Satin lapels and custom champagne-gold buttons stamped with the Lina Anna emblem.',
    category: 'Pret-A-Porter',
    price: '€3,200',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    designerNote: 'An exploration of modern power-dressing with masculine shoulders and deeply accentuated femine waist lines.',
    collaborations: ['Armani Privé Studio Milan'],
    likes: 92,
    sizes: ['FR 36', 'FR 38', 'FR 40', 'FR 42']
  },
  {
    id: 'l-03',
    name: 'Champagne Silk Organza Cape',
    description: 'Whisper-weight pure organza cape with structured micro-pleating and gold dust finish. Designed to glide beautifully with the motion of the wind.',
    category: 'Haute Couture',
    price: '€8,700',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
    designerNote: 'Meant to be worn as a layer over a minimal satin gown. Weightless elegance realized through twenty-two hours of meticulous pleating.',
    collaborations: ['Gucci Special Projects Division'],
    likes: 215,
    sizes: ['One Size (Custom Length)']
  },
  {
    id: 'l-04',
    name: 'Lustrous Onyx Corset Top',
    description: 'A structural, fully-boned satin corset crafted with double-layered French lace. Features custom back fastings and hand-pinned gold thread stars.',
    category: 'Pret-A-Porter',
    price: '€1,950',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    designerNote: 'Designed to transition effortlessly from atelier styling sessions into prestigious international dinners.',
    likes: 124,
    sizes: ['FR 34', 'FR 36', 'FR 38']
  },
  {
    id: 'l-05',
    name: 'The Dublin Golden Link Choker',
    description: 'An architectural choker forged in solid brass with 24k gold electroplating and black lacquer accents. Designed by Lina Anna in her Dublin photography studio.',
    category: 'Accessoire',
    price: '€850',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    designerNote: 'An geometric tribute to Dublin\'s industrial structural bridges paired with pure, elite high-fashion minimalism.',
    likes: 88,
    sizes: ['Standard Adjustable']
  },
  {
    id: 'l-06',
    name: 'Monogram Imperial Gold Clutch',
    description: 'Stiff geometric clutch lined in top-grain calfskin with hand-carved gold tone hardware framing the front locking panel.',
    category: 'Accessoire',
    price: '€2,400',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    designerNote: 'Sleek, heavy in the hand, and perfectly fitted for a modern luxury flagship experience.',
    likes: 104,
    sizes: ['Unique Size']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-01',
    category: 'aesthetic',
    title: 'Exquis Image Consulting & Styling',
    description: 'A transformative, bespoke image analysis that refines your visual voice. Lina Anna and her styling experts curate a precise, timeless personal aesthetic aligned with your lifestyle, professional prominence, and architectural facial structures.',
    price: 'From €1,500 / Session',
    features: [
      'Comprehensive high-luxury color and silhouette analysis',
      'Exclusive Wardrobe Audit & curated edit of historical luxury garments',
      'Personal digital lookbook of 25 custom styled outfits with designer insights',
      'Priority access to future couture order releases with private fitting queues',
      'Direct WhatsApp access to the personal styling desk'
    ],
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    quote: '"Style is the profound visual shorthand of your soul. It should speak before you formulate a word."'
  },
  {
    id: 'srv-02',
    category: 'photography',
    title: 'High-Fashion & Campaign Photography',
    description: 'Unlock stunning, high-fashion editorial imagery in our ultra-modern photo studios. Whether creating a private heirloom archival portrait, a conceptual lookbook, or high-budget global campaign, Lina Anna directing with elite lighting and digital art production delivers cinematic results.',
    price: 'From €3,500 / Project',
    features: [
      'Art Direction directly by Lina Anna with professional high-fashion sets',
      'Master stylist on-site to execute outfit changes, hair, and makeup styling',
      'State-of-the-art phase-one medium format cameras and bespoke lighting set',
      'Stunning dark-room editing & professional color grading service',
      'Immersive digital review portal and 12 custom fine-art physical prints'
    ],
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80',
    quote: '"Every photograph must be a painting, capturing the silent conversation between fabric, lens, and high posture."'
  }
];

export const ATELIERS: Atelier[] = [
  {
    id: 'atl-dublin',
    city: 'Dublin',
    country: 'Ireland',
    address: 'Georgian Quarter, Fitzwilliam Square East, Dublin 2, Ireland',
    phone: '+353 87 313 0058',
    timezoneOffset: 1, // Irish Standard Time (GMT+1 in summer, GMT in winter)
    description: 'Nestled in Dublin\'s historic Georgian Quarter, this flagship space features highly polished white marble floors, gold brass accents, and minimalist clothing galleries. It operates as our primary Western European couture salon and photography darkroom.',
    studioPhotographyCap: 'Full Phase-One Equipped, cyclorama backdrop, soft north-facing light setup.',
    image: 'https://images.unsplash.com/photo-1554057009-6798ab3f4104?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'atl-kiev',
    city: 'Kiev',
    country: 'Ukraine',
    address: 'Kiev Street 18, Pechersk Luxury District, Kiev, Ukraine',
    phone: '+380 44 235 9090',
    timezoneOffset: 3, // Eastern European Summer Time (EEST, GMT+3)
    description: 'Our Pechersk location is the historical origin of Lina Anna\'s exquisite tailoring drafts. Housing twenty highly skilled seamstresses, this industrial-chic studio focuses on heavy structural embroidery and intricate lace-making.',
    studioPhotographyCap: 'Gothic-industrial brick setting, state-of-the-art Profoto lighting kits.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'atl-spb',
    city: 'Saint Petersburg',
    country: 'Russia',
    address: 'Nevsky Avenue 44, Imperial Promenade, St. Petersburg, Russia',
    phone: '+7 812 571 8080',
    timezoneOffset: 3, // Moscow Standard Time (MSK, GMT+3)
    description: 'Exuding Czarist grandeur and imperial luxury, our St. Petersburg branch overlooks the gorgeous canals. Characterized by antique crystal chandeliers, gold leaf furniture, and high velvet curtains, it offers tailored dress fittings alongside high-concept campaigns.',
    studioPhotographyCap: 'Double-height baroque ceilings, natural cathedral window frames for natural portraits.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
  }
];

export const GRANDES_MAISONS: Maison[] = [
  {
    id: 'm-dior',
    name: 'Christian Dior',
    history: 'Founded in 1946 by Christian Dior on Avenue Montaigne in Paris, Dior reinvented the post-war silhouette with the "New Look". Characterized by structural female lines, extreme elegance, and romantic floral themes, Dior remains at the very summit of world high fashion.',
    collaborationNotes: 'Lina Anna collaborated with Dior\'s Haute Couture workshop on the "Golden Age" winter collection. Her signature heavy hand-embroidery patterns and gilded corsages were featured in the Dior flagship showcases in Paris and Tokyo.',
    headquarters: '30 Avenue Montaigne, 75008 Paris, France',
    founded: '1946 (Paris)',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    emblemColor: 'border-amber-700/40 text-amber-100 bg-black/60'
  },
  {
    id: 'm-armani',
    name: 'Armani',
    history: 'Created by Giorgio Armani in 1975, Armani defined the visual language of modern executive luxury. Utilizing fluid materials, neutral greige shades, and unstructured sleek blazers, Armani represents quiet luxury, prestige, and Hollywood red carpet excellence.',
    collaborationNotes: 'During her tenure in Milan, Lina Anna worked directly under Giorgio Armani on the Armani Privé Spring/Summer line. She spearheaded the design of three structured velvet silk suits, earning high architectural acclaim in the luxury business sector.',
    headquarters: 'Via Borgonuovo 11, 20121 Milan, Italy',
    founded: '1975 (Milan)',
    image: 'https://images.unsplash.com/photo-1445205170230-053b830c6038?auto=format&fit=crop&w=800&q=80',
    emblemColor: 'border-slate-700/50 text-slate-100 bg-neutral-900/70'
  },
  {
    id: 'm-gucci',
    name: 'Gucci',
    history: 'Established in 1921 by Guccio Gucci in Florence, the brand started as a luxury equestrian leather workshop. Today, Gucci is renowned for high-octane luxury excess, maximalist color pairings, equestrian green-red stripes, and legendary double-G craftsmanship.',
    collaborationNotes: 'Lina Anna designed a capsule of limited-edition gilded velvet bags and structured capes for Gucci\'s Special Projects Division. The pieces was showcased exclusively in Rome\'s Via Condotti showroom and Rodeo Drive, California.',
    headquarters: 'Via Tornabuoni 73/r, 50123 Florence, Italy',
    founded: '1921 (Florence)',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    emblemColor: 'border-[#9E2A2B]/40 text-[#FCFBF7] bg-stone-900/80'
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'b-01',
    title: 'The Architecture of Drape: A Guide to French Silk Faille',
    excerpt: 'An elite technical deep-dive into how structural weight dictates the silhouettes of modern Haute Couture ballgowns.',
    content: '### Mastering Fabric Tension\n\nFor a dress to hold dynamic volume without relying on heavy steel underskirts, the modern designer relies on the architecture of **French Silk Faille**. Faille possesses a distinctive ribbed texture that absorbs directional tension beautifully.\n\nIn our Kiev and Dublin workshops, we draping raw faille over custom wire mannequins aligned with the exact measurements of our clientele. Here is our three-stage technique to achieve the perfect structural flow:\n\n1. **Horizontal Bias Pitching**: Pinning the fabric on the diagonal grain ensures the shoulders relax gracefully while the lower flare retains a rigid shape.\n2. **Double-Basting Inner Panels**: We reinforce the interior seams with structured silk organza lining to prevent fabric slouching over long evening events.\n3. **Gilded Tension Anchor Points**: Small, concealed weights of hand-carved gold brass are woven into the hem to guarantee a perfect vertical fall during fast movements on the runway.\n\nWhen collaborating on the Dior winter collection, these meticulous details allowed us to build garments that looked weightless yet retained a sculpture-like majesty under high studio lights.',
    readTime: '6 mins read',
    date: 'May 28, 2026',
    category: 'Tutorial',
    author: 'Lina Anna',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
    views: 421,
    likes: 83
  },
  {
    id: 'b-02',
    title: 'Sartorial Trends 2026: The Resurgence of Gold Thread Embroidery',
    excerpt: 'Analyzing the shift from sterile modern micro-minimalism back to rich, custom-crafted historical baroque luxury.',
    content: '### The Gold Thread Revival\n\nOver the past five years, high-fashion was heavily saturated with extreme, sterile minimalism. While clean lines have their place, the international collector is now seeking raw, high-value visual narrative. We are observing an explosive return of intricate, historically-infused hand embroidery.\n\nAt our St. Petersburg atelier, we are incorporating **24k gold metal-spun yarn** directly into satin corset structures. By blending this rich metal thread with dark onyx silk, we create an incredible relief effect that shimmers differently depending on the light direction.\n\n**Key styling tips for 2026:**\n- Pair a highly-ornate gilded accessory with a stark, plain tailored black blouson or tuxedo jacket.\n- Ground heavy baroque gold motifs with matte fabrics to avoid looking costume-like.\n- Mix metallic threads with raw linen details to convey a relaxed, high-society weekend feel.',
    readTime: '4 mins read',
    date: 'June 03, 2026',
    category: 'Trend',
    author: 'Lina Anna',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    views: 310,
    likes: 67
  },
  {
    id: 'b-03',
    title: 'Behind the Curtain: 48 Hours inside our Dublin Photostudio',
    excerpt: 'Step behind the heavy velvet doors during the production of our latest "Celestial Gold" high-concept campaign.',
    content: '### Creating the Cinematic Universe\n\nPhotography is not merely about recording a dress; it is about immortalizing an emotion. Over a intense forty-eight hour span, our Dublin Fitzwilliam Square studio was converted into a high-drama stage.\n\nWith soft rain tapping on the tall Victorian sash windows, we blended heavy tungsten floor keylights with the natural gray overcast Dublin sky, casting a moody, painting-like glow on our lead model.\n\nLina Anna spent six hours matching unique antique link chokers with the new Aurelia collection. "When the metal matches the mood of the model\'s posture, that\'s where the camera stops being a mechanical recording device and becomes an instruments of high art," she remarked during editing.',
    readTime: '8 mins read',
    date: 'June 06, 2026',
    category: 'Behind The Scenes',
    author: 'Editorial Desk',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80',
    views: 590,
    likes: 112
  }
];

export const INITIAL_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    type: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&h=400&q=80',
    caption: 'Quiet Luxury. Crafting tailored suits that tell stories. Custom midnight-black suit set modeled live in Dublin studio. ✨👔 #LinaAnna #HauteCouture #DublinFashion #ArmaniCollab #LuxuryStyle',
    likes: 852,
    commentsCount: 42,
    isLiked: false
  },
  {
    id: 'ig-2',
    type: 'story',
    mediaUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&h=400&q=80',
    caption: 'Backstage Kiev studio. Final fitting of the Aurelia dress before shipment to Paris. Handcrafted gold thread perfection. 🇺🇦💫 #KievAtelier #DiorWinter #EmbroideryArt',
    likes: 1205,
    commentsCount: 96,
    isLiked: true
  },
  {
    id: 'ig-3',
    type: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&h=400&q=80',
    caption: 'The way silk organza captures Dublin'+"'"+'s moody natural light. Absolutely celestial. Styled by Lina Anna for the upcoming campaigns. #AestheticStyling #FitzwilliamStudio #FashionPhotography',
    likes: 712,
    commentsCount: 29,
    isLiked: false
  },
  {
    id: 'ig-4',
    type: 'video',
    mediaUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&h=400&q=80',
    caption: 'Fashion Film snippet: The St. Petersburg Imperial collection. Movements of raw, textured French velvet and crystal details. 🇷🇺👑 #NevskyAtelier #ImperialFashion #CoutureFilm',
    likes: 1943,
    commentsCount: 154,
    isLiked: false
  }
];

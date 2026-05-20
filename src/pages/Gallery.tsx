import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  { id: 1,  category: 'wild',      img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=800&q=80',  title: 'Bengal Tiger, Ranthambore' },
  { id: 2,  category: 'landscape', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',  title: 'Himalayan Peaks' },
  { id: 3,  category: 'stay',      img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',  title: 'Premium Room Service' },
  { id: 4,  category: 'landscape', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',  title: 'Pristine Sea Beach' },
  { id: 5,  category: 'journey',   img: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80',  title: 'Luxury Train Travel' },
  { id: 6,  category: 'stay',      img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',  title: 'Palace Courtyard Dinner' },
  { id: 7,  category: 'wild',      img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',  title: 'Wildlife Sanctuary' },
  { id: 8,  category: 'landscape', img: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',  title: 'Andaman Coastline' },
  { id: 9,  category: 'journey',   img: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&w=800&q=80',  title: 'Mountain Railways' },
  { id: 10, category: 'landscape', img: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=800&q=80',  title: 'Munnar Tea Gardens' },
  { id: 11, category: 'stay',      img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',  title: 'Luxury Pool Villa' },
  { id: 12, category: 'wild',      img: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80',  title: 'Leopard Safari' },
];

const filters = [
  { id: 'all',       label: 'All' },
  { id: 'wild',      label: 'Untamed Wild' },
  { id: 'stay',      label: 'Heritage & Stays' },
  { id: 'landscape', label: 'Scenic Landscapes' },
  { id: 'journey',   label: 'The Journey' },
];

export default function Gallery() {
  const [filter, setFilter]           = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = filter === 'all'
    ? galleryItems
    : galleryItems.filter(i => i.category === filter);

  const openLightbox  = useCallback((idx: number) => { setLightboxIdx(idx); }, []);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(() => setLightboxIdx(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null), [filtered.length]);
  const next = useCallback(() => setLightboxIdx(i => i !== null ? (i + 1) % filtered.length : null), [filtered.length]);

  return (
    <div style={{ background: '#080c14', minHeight: '100vh' }}>

      {/* ── Hero Header ── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ paddingTop: '76px', minHeight: '340px' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.55) 60%, rgba(8,12,20,0.35) 100%)'
          }} />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-16 pt-20 text-center">
          <span className="section-label mb-4 block">Visual Portfolio</span>
          <h1
            className="font-serif font-light"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(220,232,245,0.95)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            }}
          >
            The Visual Feast
          </h1>
          <div className="gold-divider mt-6 mb-5" />
          <p className="text-base font-light" style={{ color: 'rgba(138,155,181,0.75)' }}>
            A glimpse into the extraordinary moments curated by MM Tour and Travels.
          </p>
        </div>
      </section>

      {/* ── Main gallery content ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 pb-24">

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {filters.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className="px-5 py-2 rounded-full text-xs font-medium tracking-[0.15em] uppercase transition-all duration-300"
              style={{
                background: filter === cat.id ? '#c9a227' : 'rgba(15,22,34,0.8)',
                color:      filter === cat.id ? '#080c14' : 'rgba(138,155,181,0.8)',
                border:     filter === cat.id ? '1px solid #c9a227' : '1px solid rgba(201,162,39,0.18)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className="relative group overflow-hidden break-inside-avoid rounded-sm cursor-pointer"
                style={{ border: '1px solid rgba(201,162,39,0.1)' }}
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                  style={{ display: 'block' }}
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: 'linear-gradient(to top, rgba(8,12,20,0.92) 0%, transparent 60%)' }}
                >
                  <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                    <p
                      className="font-serif text-base font-light"
                      style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                    >
                      {item.title}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase mt-1" style={{ color: '#c9a227', opacity: 0.8 }}>
                      View Full
                    </p>
                  </div>
                </div>
                {/* Gold border glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-sm"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(201,162,39,0.35)' }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════════════════════════════
          LIGHTBOX MODAL
          ══════════════════════════════════════ */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: 'rgba(4,7,12,0.96)', backdropFilter: 'blur(12px)' }}
            onClick={closeLightbox}
          >
            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl w-full mx-6"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIdx].img}
                alt={filtered[lightboxIdx].title}
                className="w-full max-h-[80vh] object-contain rounded-sm"
                style={{ border: '1px solid rgba(201,162,39,0.2)' }}
              />
              {/* Title */}
              <div className="text-center mt-4">
                <p
                  className="font-serif text-xl font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.85)' }}
                >
                  {filtered[lightboxIdx].title}
                </p>
                <p className="text-xs tracking-[0.2em] uppercase mt-1" style={{ color: 'rgba(201,162,39,0.6)' }}>
                  {lightboxIdx + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>

            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 text-[rgba(220,232,245,0.5)] hover:text-[#c9a227] transition-colors"
            >
              <X className="h-7 w-7" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[rgba(220,232,245,0.4)] hover:text-[#c9a227] transition-colors p-2"
            >
              <ChevronLeft className="h-9 w-9" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(220,232,245,0.4)] hover:text-[#c9a227] transition-colors p-2"
            >
              <ChevronRight className="h-9 w-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

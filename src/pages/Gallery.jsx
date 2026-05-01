import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const galleryItems = [
  { emoji: '🏫', label: 'School Building', bg: 'linear-gradient(135deg,#1a2f52,#0a1628)', category: 'Campus' },
  { emoji: '🔬', label: 'Science Lab', bg: 'linear-gradient(135deg,#1a4a3a,#0d2a22)', category: 'Academic' },
  { emoji: '📚', label: 'Library', bg: 'linear-gradient(135deg,#4a1a2a,#2a0a14)', category: 'Academic' },
  { emoji: '⚽', label: 'Sports Day', bg: 'linear-gradient(135deg,#3a2a0a,#1a1200)', category: 'Sports' },
  { emoji: '🎨', label: 'Art Exhibition', bg: 'linear-gradient(135deg,#1a3a4a,#0a1e2a)', category: 'Events' },
  { emoji: '🏆', label: 'Prize Ceremony', bg: 'linear-gradient(135deg,#2a1a4a,#14082a)', category: 'Events' },
  { emoji: '🎭', label: 'Cultural Program', bg: 'linear-gradient(135deg,#4a3a0a,#2a1e00)', category: 'Events' },
  { emoji: '💻', label: 'Computer Lab', bg: 'linear-gradient(135deg,#0a3a3a,#052020)', category: 'Academic' },
  { emoji: '🤸', label: 'Yoga & Fitness', bg: 'linear-gradient(135deg,#3a0a1a,#1e0509)', category: 'Sports' },
  { emoji: '🎓', label: 'Graduation Day', bg: 'linear-gradient(135deg,#0a1a3a,#05091e)', category: 'Events' },
  { emoji: '🌳', label: 'School Campus', bg: 'linear-gradient(135deg,#1a3a1a,#0a1e0a)', category: 'Campus' },
  { emoji: '🥋', label: 'Karate Class', bg: 'linear-gradient(135deg,#3a1a0a,#1e0a05)', category: 'Sports' },
  { emoji: '🎵', label: 'Music Class', bg: 'linear-gradient(135deg,#2a0a3a,#15051e)', category: 'Events' },
  { emoji: '🧪', label: 'Chemistry Lab', bg: 'linear-gradient(135deg,#0a2a3a,#05121e)', category: 'Academic' },
  { emoji: '🏃', label: 'Annual Race', bg: 'linear-gradient(135deg,#3a1a1a,#1e0a0a)', category: 'Sports' },
  { emoji: '🎪', label: 'Annual Function', bg: 'linear-gradient(135deg,#2a3a0a,#121e05)', category: 'Events' },
]

const categories = ['All', 'Academic', 'Sports', 'Events', 'Campus']

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    active === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === active)

  return (
    <PageWrapper>
      <PageHero
        title="School Gallery"
        subtitle="Glimpses of life at Jaypee Public School — moments of learning, joy, and achievement."
        breadcrumb="Gallery"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Filter Tabs */}
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className="px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300"
                  style={{
                    background: active === cat ? '#c9a84c' : '#fdfaf5',
                    color: active === cat ? '#0a1628' : '#666',
                    border: active === cat ? '2px solid #c9a84c' : '2px solid #e5e7eb',
                    transform: active === cat ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.label}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="rounded-2xl overflow-hidden cursor-pointer group relative"
                  style={{
                    background: item.bg,
                    height: i % 5 === 0 ? 260 : 200,
                  }}
                  onClick={() => setSelected(item)}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <div className="text-6xl mb-2">{item.emoji}</div>
                    <div className="text-white text-sm font-semibold">{item.label}</div>
                  </div>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300"
                    style={{ background: 'rgba(201,168,76,0.2)', backdropFilter: 'blur(2px)' }}
                  >
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                      style={{ background: '#c9a84c', color: '#0a1628' }}
                    >
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="rounded-3xl overflow-hidden flex flex-col items-center justify-center relative"
              style={{ background: selected.bg, width: 380, height: 380 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-9xl mb-4">{selected.emoji}</div>
              <div className="font-playfair font-bold text-white text-2xl">{selected.label}</div>
              <span
                className="mt-3 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ background: '#c9a84c', color: '#0a1628' }}
              >
                {selected.category}
              </span>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.15)' }}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
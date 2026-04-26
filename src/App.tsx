/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Leaf, Zap, ChevronRight, BookOpen, Menu, X } from 'lucide-react';
import { POEMS } from './constants';
import { Category, Poem } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredPoems = useMemo(() => {
    if (selectedCategory === 'all') return POEMS;
    return POEMS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const categories = [
    { id: 'all', label: 'Semua', icon: BookOpen },
    { id: 'hati', label: 'Puisi Hati', icon: Heart },
    { id: 'kehidupan', label: 'Puisi Kehidupan', icon: Leaf },
    { id: 'motivasi', label: 'Puisi Motivasi', icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-warm-bg text-warm-p">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-warm-bg/80 backdrop-blur-md border-b border-warm-muted">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-warm-a rounded-full flex items-center justify-center text-white font-serif italic text-xl">
              G
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">Gema Sanubari</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`text-sm font-medium transition-colors hover:text-warm-a ${
                  selectedCategory === cat.id ? 'text-warm-a underline underline-offset-8' : 'text-warm-p/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-warm-bg pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id as any);
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-2xl font-serif py-4 border-b border-warm-muted"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-1 bg-warm-a mx-auto rounded-full"
          />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-warm-a"
          >
            Gema Sanubari
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-warm-p/80 max-w-2xl mx-auto font-serif italic"
          >
            "Tempat di mana setiap kata menemukan rumahnya, dan setiap rasa menemukan barisnya."
          </motion.p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-20">
        {/* Category Selector (Desktop Sticky Sidebar or Top Bar) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all ${
                selectedCategory === cat.id
                  ? 'bg-warm-a text-white border-warm-a shadow-lg scale-105'
                  : 'bg-white border-warm-muted text-warm-p/60 hover:border-warm-a/50'
              }`}
            >
              <cat.icon size={18} />
              <span className="font-medium">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Poem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPoems.map((poem, index) => (
            <motion.div
              layout
              key={poem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedPoem(poem)}
              className="group relative cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-warm-muted"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={`${poem.imageUrl}?v=${index}`}
                  alt={poem.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                  <span className="text-xs uppercase tracking-widest bg-warm-a/80 px-2 py-1 rounded mb-2 inline-block">
                    {poem.category}
                  </span>
                  <h3 className="text-2xl font-serif font-bold">{poem.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-warm-p/40">
                  <span className="text-sm font-serif italic">Berdasarkan {poem.author}</span>
                  <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Poem Detail Modal */}
      <AnimatePresence>
        {selectedPoem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8"
          >
            <div 
              className="absolute inset-0 bg-warm-p/20 backdrop-blur-sm"
              onClick={() => setSelectedPoem(null)}
            />
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-full bg-warm-bg rounded-3xl shadow-2xl overflow-hidden overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedPoem(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-warm-muted rounded-full hover:bg-warm-a hover:text-white transition-colors"
                id="close-modal-btn"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto min-h-[400px] relative">
                  <img
                    src={selectedPoem.imageUrl}
                    alt={selectedPoem.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-warm-a/10 mix-blend-overlay" />
                </div>
                
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-sm uppercase tracking-[0.2em] text-warm-a font-medium mb-4 block">
                    {selectedPoem.category}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-warm-a mb-8 leading-tight">
                    {selectedPoem.title}
                  </h2>
                  <div className="markdown-body text-lg md:text-xl text-warm-p/90 whitespace-pre-wrap italic">
                    {selectedPoem.content}
                  </div>
                  <div className="mt-12 pt-8 border-t border-warm-muted flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-warm-muted flex items-center justify-center font-serif text-warm-a font-bold">
                      {selectedPoem.author[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">Karya {selectedPoem.author}</p>
                      <p className="text-xs text-warm-p/50">Ditulis dengan hati untuk jiwa yang sehangat senja.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-warm-muted py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="font-serif italic text-lg">"Puisi adalah detak jantung yang tertuang dalam tinta."</p>
          <p className="text-sm text-warm-p/40 font-medium tracking-widest uppercase">
            &copy; 2026 Gema Sanubari &bull; Kumpulan Puisi Hangat
          </p>
        </div>
      </footer>
    </div>
  );
}

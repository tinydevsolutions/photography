import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { shopData } from '../data/shopData';
import SectionHeader from '../components/ui/SectionHeader';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const [filter, setFilter] = useState(initialFilter);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setFilter(searchParams.get('filter') || 'all');
  }, [searchParams]);

  const filteredItems = filter === 'all' 
    ? shopData 
    : shopData.filter(item => item.cat === filter);

  const categories = [
    { name: 'All Products', value: 'all' },
    { name: 'Photo Frames', value: 'frames' },
    { name: 'Wedding Albums', value: 'albums' },
    { name: 'Fine Art Prints', value: 'prints' },
  ];

  const handleFilterChange = (val) => {
    setSearchParams({ filter: val });
  };

  const addToEnquiry = (e, name) => {
    e.stopPropagation();
    setToast(name);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Page Hero */}
      <section className="pt-40 pb-15 px-[5vw] bg-cream relative overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <SectionHeader 
            eyebrow="Artisan Products"
            title="Frames & <em>Albums</em>"
          />
        </motion.div>
        <div className="absolute right-[5vw] top-1/2 -translate-y-1/2 font-cormorant text-[clamp(100px,15vw,180px)] font-light text-gold/5 select-none pointer-events-none whitespace-nowrap">
          Shop
        </div>
      </section>

      {/* Categories */}
      <div className="px-[5vw] pt-10">
        <div className="flex bg-gold/5 p-0.5">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleFilterChange(cat.value)}
              className={`flex-1 py-4.5 font-jost text-[11px] tracking-[2.5px] uppercase transition-all duration-300 ${filter === cat.value ? 'bg-charcoal text-warm-white' : 'text-warm-gray hover:bg-ivory'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-[5vw] py-12 pb-20">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, i) => (
            <motion.div
              layout
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group cursor-none"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-4 bg-ivory">
                <div className={`photo-placeholder ${item.style} h-full transition-transform duration-500 group-hover:scale-105`}>
                  {item.name}
                </div>
                {item.badge && (
                  <div className="absolute top-3 left-3 bg-gold text-charcoal text-[8px] tracking-[1.5px] uppercase px-2.5 py-1">
                    {item.badge}
                  </div>
                )}
                <button 
                  onClick={(e) => addToEnquiry(e, item.name)}
                  className="absolute bottom-0 left-0 right-0 bg-charcoal text-warm-white font-jost text-[10px] tracking-[2px] uppercase py-3 text-center translate-y-full transition-transform duration-300 group-hover:translate-y-0"
                >
                  Add to Enquiry
                </button>
              </div>
              <div className="text-[9px] tracking-[2px] uppercase text-gold mb-1.5">{item.cat}</div>
              <h3 className="font-cormorant text-[18px] text-charcoal mb-1.5">{item.name}</h3>
              <p className="text-[12px] text-warm-gray font-light mb-3 leading-relaxed">{item.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="font-cormorant text-[22px] text-charcoal">{item.price}</span>
                  {item.old && <span className="text-[13px] text-warm-gray line-through ml-2">{item.old}</span>}
                </div>
                <div className="flex gap-0.5 text-gold text-[10px]">
                  {'★'.repeat(item.rating)}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-8 right-8 bg-charcoal text-warm-white px-6 py-4 text-[12px] tracking-wide z-[2000] flex items-center gap-3 border-l-4 border-gold shadow-2xl"
          >
            <span className="text-gold">✦</span> {toast} added to enquiry list
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

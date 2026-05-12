import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from '../components/ui/SectionHeader';

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const [filter, setFilter] = useState(initialFilter);

  useEffect(() => {
    setFilter(searchParams.get('filter') || 'all');
  }, [searchParams]);

  const filteredItems = filter === 'all' 
    ? portfolioData 
    : portfolioData.filter(item => item.cat === filter);

  const filters = [
    { name: 'All', value: 'all' },
    { name: 'Wedding', value: 'wedding' },
    { name: 'Haldi', value: 'haldi' },
    { name: 'Mehandi', value: 'mehandi' },
    { name: 'Baby Shower', value: 'babyshower' },
    { name: 'Candid', value: 'candid' },
    { name: 'Portrait', value: 'portrait' },
  ];

  const handleFilterChange = (val) => {
    setSearchParams({ filter: val });
  };

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Page Hero */}
      <section className="pt-40 pb-15 px-[5vw] bg-cream relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeader 
            eyebrow="Visual Gallery"
            title="Our <em>Portfolio</em>"
          />
        </motion.div>
        <div className="absolute right-[5vw] top-1/2 -translate-y-1/2 font-cormorant text-[clamp(100px,15vw,180px)] font-light text-gold/5 tracking-[-5px] select-none pointer-events-none whitespace-nowrap">
          Gallery
        </div>
      </section>

      {/* Filters */}
      <div className="flex gap-0 px-[5vw] py-10 border-b border-gold/15 overflow-x-auto no-scrollbar">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => handleFilterChange(f.value)}
            className={`px-6 py-2.5 font-jost text-[11px] tracking-[2px] uppercase transition-all duration-300 border-b-2 whitespace-nowrap ${filter === f.value ? 'text-gold border-gold' : 'text-warm-gray border-transparent hover:text-gold'}`}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 p-1">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, i) => (
            <motion.div
              layout
              key={item.name + i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`relative overflow-hidden group cursor-none ${i % 4 === 0 ? 'row-span-2' : ''}`}
            >
              <div className={`photo-placeholder ${item.style} transition-transform duration-700 group-hover:scale-105 ${i % 4 === 0 ? 'min-h-[600px]' : 'min-h-[300px]'}`}>
                {item.name}
              </div>
              <div className="absolute inset-0 bg-charcoal/0 flex items-center justify-center transition-all duration-300 group-hover:bg-charcoal/45">
                <div className="text-center opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <h4 className="font-cormorant text-[20px] text-white font-normal mb-1">{item.name}</h4>
                  <p className="text-[10px] tracking-[2px] uppercase text-gold-light">{item.cat} · {item.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

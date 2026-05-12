import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Services() {
  const packages = [
    {
      icon: '✦',
      name: 'The Essentials',
      duration: '4 Hours Coverage',
      price: '25,000',
      features: [
        '4 hours of photography',
        '1 professional photographer',
        '250+ edited digital images',
        'Private online gallery',
        'HD digital delivery',
        '14-day turnaround',
      ]
    },
    {
      icon: '◆',
      name: 'The Heritage',
      duration: 'Full Day · 10 Hours',
      price: '65,000',
      featured: true,
      features: [
        'Full day coverage',
        '2 photographers + videographer',
        '600+ edited digital images',
        '10-min highlight reel',
        'Premium online gallery',
        'One luxury album included',
        'Complimentary pre-shoot session',
      ]
    },
    {
      icon: '★',
      name: 'The Grand Affair',
      duration: 'Multi-Day Coverage',
      price: '1,40,000',
      features: [
        '3-day ceremony coverage',
        '3 photographers + 2 videographers',
        '1500+ edited digital images',
        'Cinematic wedding film (30 min)',
        'Two luxury albums',
        'Canvas prints included',
        'Drone photography',
        'Same-day edit preview',
      ]
    }
  ];

  const addons = [
    { icon: '🎬', name: 'Highlight Reel', price: '₹12,000' },
    { icon: '🚁', name: 'Drone Coverage', price: '₹8,000' },
    { icon: '📸', name: 'Photo Booth', price: '₹6,000' },
    { icon: '🖼️', name: 'Canvas Prints', price: '₹2,500' },
    { icon: '💍', name: 'Pre-wedding Shoot', price: '₹15,000' },
    { icon: '📔', name: 'Extra Album', price: '₹9,500' },
    { icon: '🎞️', name: 'Film Photography', price: '₹18,000' },
    { icon: '⚡', name: 'Rush Delivery', price: '₹5,000' },
  ];

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Page Hero */}
      <section className="pt-40 pb-15 px-[5vw] bg-cream relative overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <SectionHeader 
            eyebrow="Investment"
            title="Packages & <em>Pricing</em>"
          />
        </motion.div>
        <div className="absolute right-[5vw] top-1/2 -translate-y-1/2 font-cormorant text-[clamp(100px,15vw,180px)] font-light text-gold/5 select-none pointer-events-none">
          Services
        </div>
      </section>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-[5vw] py-20">
        {packages.map((pkg, i) => (
          <motion.div 
            key={pkg.name}
            {...fadeUp}
            transition={{ delay: i * 0.1 }}
            className={`p-11 border transition-all duration-400 relative ${pkg.featured ? 'bg-charcoal border-charcoal scale-105 z-10 shadow-2xl' : 'bg-warm-white border-gold/25 hover:border-gold hover:-translate-y-1.5'}`}
          >
            {pkg.featured && (
              <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-gold text-charcoal text-[9px] tracking-[2px] uppercase px-4.5 py-1.5 font-medium">
                Most Popular
              </div>
            )}
            <div className={`w-13 h-13 border flex items-center justify-center text-[22px] mb-6 ${pkg.featured ? 'border-gold/30 text-gold' : 'border-gold/25 text-charcoal'}`}>
              {pkg.icon}
            </div>
            <h3 className={`font-cormorant text-[22px] font-normal mb-2 ${pkg.featured ? 'text-warm-white' : 'text-charcoal'}`}>{pkg.name}</h3>
            <div className="text-[10px] tracking-[2px] uppercase text-gold mb-5">{pkg.duration}</div>
            <div className={`font-cormorant text-[38px] font-light mb-6 leading-none ${pkg.featured ? 'text-gold' : 'text-charcoal'}`}>
              <sup className="text-[18px] align-top mt-2">₹</sup>{pkg.price}
            </div>
            <ul className="mb-8 flex flex-col gap-4.5">
              {pkg.features.map((f) => (
                <li key={f} className={`text-[13px] font-light flex gap-2.5 items-start ${pkg.featured ? 'text-white/65' : 'text-warm-gray'}`}>
                  <span className="text-gold text-[8px] mt-1.5">◆</span> {f}
                </li>
              ))}
            </ul>
            <Link to="/contact">
              <button className={`w-full py-3.5 text-[10px] tracking-[3px] uppercase border transition-all duration-300 ${pkg.featured ? 'bg-gold border-gold text-charcoal hover:bg-gold-dark hover:border-gold-dark hover:text-warm-white' : 'bg-transparent border-gold/25 text-charcoal hover:bg-charcoal hover:border-charcoal hover:text-warm-white'}`}>
                Book This Package
              </button>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Add-ons */}
      <section className="px-[5vw] pb-20">
        <SectionHeader 
          eyebrow="Enhance Your Package"
          title="Add-on <em>Services</em>"
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/15 border border-gold/15">
          {addons.map((addon) => (
            <motion.div 
              key={addon.name}
              whileHover={{ backgroundColor: '#f5f0e8' }}
              className="p-7 bg-warm-white transition-colors duration-300"
            >
              <div className="text-[24px] mb-3">{addon.icon}</div>
              <h4 className="font-cormorant text-[17px] text-charcoal mb-1.5">{addon.name}</h4>
              <div className="text-[12px] text-gold tracking-wider">From {addon.price}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specialty Types */}
      <section className="px-[5vw] py-20 bg-cream">
        <SectionHeader 
          eyebrow="Event Types"
          title="Ceremonies we <em>specialise in</em>"
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🌸', title: 'Wedding Day', desc: 'Full ceremony, reception, family portraits, and candid storytelling across your entire celebration.' },
            { icon: '💛', title: 'Haldi & Mehandi', desc: 'Pre-wedding celebrations captured with energy and intimacy — the joy before the ceremony.' },
            { icon: '👶', title: 'Baby Shower', desc: 'Maternity, Seemantham, and baby shower celebrations documented with warmth and tenderness.' }
          ].map((item) => (
            <div key={item.title} className="p-8 bg-warm-white border border-gold/25">
              <div className="text-[28px] mb-4">{item.icon}</div>
              <h3 className="font-cormorant text-[20px] text-charcoal mb-2.5">{item.title}</h3>
              <p className="text-[13px] text-warm-gray font-light leading-[1.7]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

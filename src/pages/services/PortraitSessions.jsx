import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import User from 'lucide-react/dist/esm/icons/user.mjs';
import Users from 'lucide-react/dist/esm/icons/users.mjs';
import Sun from 'lucide-react/dist/esm/icons/sun.mjs';
import Palette from 'lucide-react/dist/esm/icons/palette.mjs';
import SectionHeader from '../../components/ui/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function PortraitSessions() {
  const styles = [
    { icon: <User size={20} />, title: 'Personal Branding', desc: 'Professional headshots and lifestyle portraits that define your character.' },
    { icon: <Users size={20} />, title: 'Family Legacy', desc: 'Generational portraits that preserve your family\'s story for years to come.' },
    { icon: <Sun size={20} />, title: 'Outdoor Lifestyle', desc: 'Natural light sessions at beautiful locations that capture your authentic self.' },
    { icon: <Palette size={20} />, title: 'Creative Studio', desc: 'Concept-driven sessions with stylized lighting and artistic direction.' },
  ];

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal/20 z-10"></div>
        <div className="absolute inset-0 bg-[url('/assets/portrait.png')] bg-cover bg-center"></div>
        <motion.div 
          className="relative z-20 text-center px-[5vw]"
          {...fadeUp}
        >
          <div className="text-gold tracking-[5px] uppercase text-[10px] mb-4">Individual & Family</div>
          <h1 className="font-cormorant text-[clamp(48px,8vw,80px)] text-warm-white font-light leading-tight mb-8">
            Portrait <em className="italic text-gold">Sessions</em>
          </h1>
          <Link to="/contact" className="btn-primary">Book a Session</Link>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="py-24 px-[5vw] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div {...fadeUp}>
           <div className="h-[500px] overflow-hidden shadow-2xl">
              <div className="photo-placeholder pp-portrait h-full w-full">Portrait Sample</div>
           </div>
        </motion.div>
        <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
          <SectionHeader 
            eyebrow="The Art of the Individual"
            title="Reveal your <em>truest</em> self"
            subtitle="Every person has a unique light. Our portrait sessions are designed to make you feel comfortable and confident, resulting in images that are both authentic and extraordinarily beautiful."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
            {styles.map((s) => (
              <div key={s.title}>
                <div className="text-gold mb-3">{s.icon}</div>
                <h3 className="font-cormorant text-[19px] text-charcoal mb-2">{s.title}</h3>
                <p className="text-[13px] text-warm-gray font-light leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Gallery Highlight */}
      <section className="py-24 px-[5vw] bg-cream">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-[400px] overflow-hidden"><div className="photo-placeholder pp-portrait h-full w-full"></div></div>
          <div className="h-[400px] overflow-hidden"><div className="photo-placeholder pp-portrait h-full w-full"></div></div>
          <div className="h-[400px] overflow-hidden"><div className="photo-placeholder pp-portrait h-full w-full"></div></div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-[5vw] text-center bg-ivory">
        <motion.div {...fadeUp}>
           <h2 className="font-cormorant text-[clamp(32px,5vw,52px)] text-charcoal font-light mb-8">
             Your story deserves <em className="italic text-gold">to be seen.</em>
           </h2>
           <Link to="/contact" className="btn-primary">Reserve Your Date</Link>
        </motion.div>
      </section>
    </div>
  );
}

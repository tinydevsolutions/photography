import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Calendar from 'lucide-react/dist/esm/icons/calendar.mjs';
import Bolt from 'lucide-react/dist/esm/icons/bolt.mjs';
import ImageIcon from 'lucide-react/dist/esm/icons/image.mjs';
import Mic from 'lucide-react/dist/esm/icons/mic.mjs';
import SectionHeader from '../../components/ui/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function EventPhotography() {
  const services = [
    { icon: <Calendar size={20} />, title: 'Corporate Events', desc: 'Conferences, galas, and brand launches captured with professionalism.' },
    { icon: <Bolt size={20} />, title: 'Social Celebrations', desc: 'Anniversaries, birthdays, and private parties documented artfully.' },
    { icon: <ImageIcon size={20} />, title: 'Exhibitions', desc: 'Documenting the space, the scale, and the visitor experience.' },
    { icon: <Mic size={20} />, title: 'Performances', desc: 'Dynamic shots of live music, theater, and cultural performances.' },
  ];

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal/40 z-10"></div>
        <div className="absolute inset-0 bg-[url('/assets/candid.png')] bg-cover bg-center"></div>
        <motion.div 
          className="relative z-20 text-center px-[5vw]"
          {...fadeUp}
        >
          <div className="text-gold tracking-[5px] uppercase text-[10px] mb-4">Corporate & Social</div>
          <h1 className="font-cormorant text-[clamp(48px,8vw,80px)] text-warm-white font-light leading-tight mb-8">
            Event <em className="italic text-gold">Photography</em>
          </h1>
          <Link to="/contact" className="btn-primary">Book an Event</Link>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="py-24 px-[5vw] max-w-5xl mx-auto text-center">
        <motion.div {...fadeUp}>
          <SectionHeader 
            eyebrow="Dynamic Documentation"
            title="Capturing the <em>energy</em> of the moment"
            subtitle="From high-stakes corporate summits to intimate family milestones, we provide professional documentation that preserves the scale, atmosphere, and key moments of your event."
            centered
          />
        </motion.div>
      </section>

      {/* Service Types */}
      <section className="pb-24 px-[5vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 border border-gold/15 bg-gold/15">
          {services.map((s, i) => (
            <motion.div 
              key={s.title}
              className="p-10 bg-warm-white hover:bg-ivory transition-colors duration-300"
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-gold mb-5">{s.icon}</div>
              <h3 className="font-cormorant text-[20px] text-charcoal mb-3">{s.title}</h3>
              <p className="text-[14px] text-warm-gray font-light leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Image/Video Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-1 bg-gold/15 border-y border-gold/15">
        <div className="h-[500px] overflow-hidden">
           <div className="photo-placeholder pp-candid h-full w-full">Event Image</div>
        </div>
        <div className="h-[500px] bg-charcoal flex flex-col justify-center p-15 lg:p-20">
          <div className="text-gold tracking-[3px] uppercase text-[9px] mb-5">Video Highlights</div>
          <h2 className="font-cormorant text-[32px] text-warm-white font-light mb-6 leading-tight">
            Cinematic event coverage that <em className="italic text-gold">moves you.</em>
          </h2>
          <p className="text-[14px] text-white/50 font-light mb-10 leading-relaxed">
            Short-form highlight reels optimized for social media and long-form archival videos are available for all event types.
          </p>
          <div className="flex gap-5">
             <button className="btn-outline border-white text-white hover:bg-white hover:text-charcoal">View Reel</button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-[5vw] text-center">
        <motion.div {...fadeUp}>
           <h2 className="font-cormorant text-[clamp(32px,5vw,52px)] text-charcoal font-light mb-8">
             Have an <em className="italic text-gold">upcoming</em> event?
           </h2>
           <Link to="/contact" className="btn-primary">Enquire for Pricing</Link>
        </motion.div>
      </section>
    </div>
  );
}

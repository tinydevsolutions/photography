import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Camera from 'lucide-react/dist/esm/icons/camera.mjs';
import Heart from 'lucide-react/dist/esm/icons/heart.mjs';
import Users from 'lucide-react/dist/esm/icons/users.mjs';
import Clock from 'lucide-react/dist/esm/icons/clock.mjs';
import CheckCircle from 'lucide-react/dist/esm/icons/check-circle.mjs';
import SectionHeader from '../../components/ui/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function WeddingPhotography() {
  const highlights = [
    { icon: <Camera size={20} />, title: 'Full Day Coverage', desc: 'From getting ready to the last dance of the night.' },
    { icon: <Heart size={20} />, title: 'Emotional Storytelling', desc: 'Capturing the authentic moments that define your love.' },
    { icon: <Users size={20} />, title: 'Multiple Perspectives', desc: 'Two lead photographers to ensure every angle is covered.' },
    { icon: <Clock size={20} />, title: 'Fast Delivery', desc: 'Teaser gallery within 48 hours and full gallery in 3 weeks.' },
  ];

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal/30 z-10"></div>
        <div className="absolute inset-0 bg-[url('/assets/wedding.png')] bg-cover bg-center transition-transform duration-[10s] hover:scale-105"></div>
        <motion.div 
          className="relative z-20 text-center px-[5vw]"
          {...fadeUp}
        >
          <div className="text-gold tracking-[5px] uppercase text-[10px] mb-4">Our Signature Service</div>
          <h1 className="font-cormorant text-[clamp(48px,8vw,80px)] text-warm-white font-light leading-tight mb-8">
            Wedding <em className="italic text-gold">Photography</em>
          </h1>
          <Link to="/contact" className="btn-primary">Check Availability</Link>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-24 px-[5vw] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
          <SectionHeader 
            eyebrow="The Experience"
            title="Capturing the <em>soul</em> of your celebration"
            subtitle="Your wedding is a once-in-a-lifetime event. We don't just take pictures; we document the legacy of your family through artful, cinematic storytelling."
          />
          <div className="flex flex-col gap-8 mt-12">
            {highlights.map((h, i) => (
              <div key={h.title} className="flex gap-5 items-start">
                <div className="w-11 h-11 border border-gold flex items-center justify-center text-gold shrink-0">
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-cormorant text-[20px] text-charcoal mb-1">{h.title}</h3>
                  <p className="text-[14px] text-warm-gray font-light leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="relative h-[600px] overflow-hidden group"
          {...fadeUp}
          transition={{ delay: 0.4 }}
        >
          {/* Video Placeholder */}
          <div className="absolute inset-0 bg-ivory flex items-center justify-center overflow-hidden">
            <div className="photo-placeholder pp-wedding h-full w-full"></div>
            <div className="absolute inset-0 bg-charcoal/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <div className="w-20 h-20 border border-white rounded-full flex items-center justify-center text-white">
                 <div className="ml-1 w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent"></div>
               </div>
            </div>
            <div className="absolute bottom-10 left-10 text-white font-cormorant italic text-[18px]">Watch Highlight Reel</div>
          </div>
        </motion.div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 px-[5vw] bg-cream">
        <div className="text-center mb-15">
          <SectionHeader 
            eyebrow="The Workflow"
            title="A seamless <em>journey</em>"
            centered
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { step: '01', title: 'Pre-Wedding Consultation', desc: 'We discuss your timeline, shot list, and stylistic preferences.' },
            { step: '02', title: 'Sacred Documentation', desc: 'Our team captures your day with grace and technical precision.' },
            { step: '03', title: 'Post-Production', desc: 'Each image is hand-edited to ensure a consistent, timeless look.' }
          ].map((item) => (
            <div key={item.step} className="p-10 border border-gold/15 bg-warm-white">
              <div className="text-gold/20 font-cormorant text-[64px] leading-none mb-4">{item.step}</div>
              <h4 className="font-cormorant text-[22px] text-charcoal mb-3">{item.title}</h4>
              <p className="text-[14px] text-warm-gray font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-[5vw] text-center bg-charcoal">
        <motion.div {...fadeUp}>
           <h2 className="font-cormorant text-[clamp(32px,5vw,52px)] text-warm-white font-light mb-8">
             Ready to tell your <em className="italic text-gold">wedding story?</em>
           </h2>
           <Link to="/contact" className="btn-primary">Request a Custom Proposal</Link>
        </motion.div>
      </section>
    </div>
  );
}

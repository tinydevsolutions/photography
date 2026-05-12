import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function Home() {
  const stats = [
    { number: '800+', label: 'Weddings Captured' },
    { number: '12', label: 'Years of Excellence' },
    { number: '15', label: 'Skilled Artists' },
    { number: '4.9★', label: 'Client Rating' },
  ];

  const specialties = [
    { tag: 'Signature Service', name: 'Wedding Photography', desc: 'Full-day coverage from the sacred rituals of the morning to the last dance of the evening.', style: 'pp-wedding', span: 'md:col-span-2' },
    { tag: 'Pre-wedding', name: 'Haldi Ceremony', desc: 'Bold yellows, joyful chaos, and golden-hour light — the most colourful celebration captured.', style: 'pp-haldi' },
    { tag: 'Pre-wedding', name: 'Mehandi', desc: 'Intricate patterns, intimate moments, and the quiet joy of a bride at peace.', style: 'pp-mehandi' },
    { tag: 'Family', name: 'Baby Shower', desc: 'Tender, glowing, anticipatory — the celebration of new life deserves its own artistry.', style: 'pp-baby', span: 'md:col-span-2' },
    { tag: 'Lifestyle', name: 'Candid', desc: 'Unscripted, authentic, and deeply human — the moments between the moments.', style: 'pp-candid' },
    { tag: 'Studio', name: 'Portrait', desc: 'Individual, couple, and family portraits that reveal character through light and composition.', style: 'pp-portrait' },
  ];

  const processSteps = [
    { num: '01', title: 'Discovery Call', desc: 'We begin with a conversation — understanding your vision, your rituals, and what moments matter most to you.' },
    { num: '02', title: 'Custom Proposal', desc: 'A tailored package designed around your specific celebration, timeline, and aesthetic preferences.' },
    { num: '03', title: 'The Shoot', desc: 'Our team arrives prepared, unobtrusive, and attuned — capturing your day with artful precision.' },
    { num: '04', title: 'Curated Delivery', desc: 'Edited images delivered in a private gallery, along with premium print products and a custom album if chosen.' },
  ];

  const testimonials = [
    { text: 'Rasa Moments captured our entire wedding with such sensitivity and artistry. Every photo feels like a painting. We will treasure these forever.', author: 'Priya & Arjun Sharma', event: 'Wedding · Chennai', style: 'pp-wedding' },
    { text: 'The haldi photos are absolutely breathtaking. They captured the laughter, the colour, and the love so perfectly. Truly artists behind the lens.', author: 'Kavitha Nair', event: 'Haldi · Madurai', style: 'pp-haldi' },
    { text: 'Our baby shower album from Rasa Moments is the most beautiful thing we own. The way they captured the tenderness and joy is simply magical.', author: 'Meena & Raj Pillai', event: 'Baby Shower · Coimbatore', style: 'pp-baby' },
  ];

  return (
    <div className="bg-warm-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#f9f4e8_0%,#fdf8f0_50%,#f5ede0_100%)]"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[url('data:image/svg+xml,%3Csvg_width=%2280%22_height=%2280%22_viewBox=%220_0_80_80%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg_fill=%22none%22_fill-rule=%22evenodd%22%3E%3Cg_fill=%22%23c9a84c%22_fill-opacity=%221%22%3E%3Cpath_d=%22M40_40c0-11_9-20_20-20s20_9_20_20-9_20-20_20-20-9-20-20zm-40_0c0-11_9-20_20-20s20_9_20_20-9_20-20_20S0_51_0_40zm40-40c0_11-9_20-20_20S0_11_0_0h80c0_11-9_20-20_20S40_11_40_0zm0_80C40_69_31_60_20_60S0_69_0_80h80c0-11-9-20-20-20s-20_9-20_20z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative z-10 px-[5vw] max-w-4xl">
          <motion.div {...fadeUp} transition={{ delay: 0.3 }} className="section-eyebrow">
            Indian Photography Studio
          </motion.div>
          <motion.h1 {...fadeUp} transition={{ delay: 0.5 }} className="font-cormorant text-[clamp(52px,8vw,100px)] font-light leading-none text-charcoal mb-7">
            Preserving<br />
            <em className="italic text-gold">Sacred</em><br />
            Moments
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.7 }} className="text-[15px] font-light tracking-wide text-warm-gray leading-[1.9] max-w-[480px] mb-12">
            Where ancient traditions meet the art of photography — every frame a testament to the beauty, colour and emotion of Indian celebrations.
          </motion.p>
          <motion.div {...fadeUp} transition={{ delay: 0.9 }} className="flex gap-5 items-center">
            <Link to="/portfolio" className="btn-primary">Explore Portfolio</Link>
            <Link to="/contact" className="btn-outline">Begin Your Story</Link>
          </motion.div>
        </div>

        <div className="absolute right-0 top-0 w-[52%] h-full hidden lg:block overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1.2, delay: 1 }}
            className="grid grid-cols-2 grid-rows-3 gap-1.5 p-20 pt-32 h-full"
          >
            <div className="row-span-2 overflow-hidden">
              <div className="photo-placeholder pp-wedding h-full">Wedding</div>
            </div>
            <div className="overflow-hidden">
              <div className="photo-placeholder pp-haldi h-full">Haldi</div>
            </div>
            <div className="row-span-2 overflow-hidden">
              <div className="photo-placeholder pp-mehandi h-full">Mehandi</div>
            </div>
            <div className="overflow-hidden">
              <div className="photo-placeholder pp-portrait h-full">Portrait</div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-[5vw] flex flex-col items-center gap-2.5 opacity-0 animate-fade-in [animation-delay:1.5s] [animation-fill-mode:forwards]">
          <div className="w-[1px] h-15 bg-gold origin-top animate-scroll-line"></div>
          <span className="text-[9px] tracking-[4px] uppercase text-warm-gray [writing-mode:vertical-lr]">Scroll</span>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-[5vw] bg-cream grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-hidden">
        <motion.div {...fadeUp} className="relative h-[560px]">
          <div className="absolute top-0 right-0 w-3/4 h-3/4 overflow-hidden">
            <div className="photo-placeholder pp-wedding h-full"></div>
          </div>
          <div className="absolute bottom-0 left-0 w-[55%] h-[55%] border-8 border-warm-white overflow-hidden shadow-2xl">
            <div className="photo-placeholder pp-mehandi h-full"></div>
          </div>
          <div className="absolute bottom-15 -right-5 bg-warm-white p-6 border-l-3 border-gold max-w-[200px] font-cormorant italic text-[15px] text-charcoal z-10 shadow-lg">
            "Every ceremony holds within it a universe of emotion."
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
          <SectionHeader 
            eyebrow="Our Philosophy"
            title="Stories told in<br /><em>light & shadow</em>"
            subtitle="We believe that Indian celebrations are not just events — they are living art. From the vibrancy of haldi powder to the intricate lattice of mehandi, we document the poetry woven into every ritual."
          />
          
          <div className="flex items-center gap-4 my-10">
            <div className="flex-grow h-[1px] bg-gold/20"></div>
            <div className="w-1.5 h-1.5 bg-gold rotate-45"></div>
            <div className="flex-grow h-[1px] bg-gold/20"></div>
          </div>

          <p className="text-[14px] font-light text-warm-gray leading-[1.9] mb-8">
            Founded in Chennai with roots across Tamil Nadu, our studio brings a deeply personal touch to every assignment — because we understand the cultural significance of each moment we are trusted to preserve.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6 border border-gold/25 bg-warm-white transition-all hover:border-gold">
                <div className="font-cormorant text-[40px] font-light text-gold leading-none mb-1.5">{stat.number}</div>
                <div className="text-[10px] tracking-[2px] uppercase text-warm-gray">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Specialties Section */}
      <section className="py-24 px-[5vw] bg-warm-white">
        <motion.div {...fadeUp}>
          <SectionHeader 
            eyebrow="Specialties"
            title="Every occasion,<br /><em>artfully witnessed</em>"
            className="max-w-[600px] mb-15"
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
          {specialties.map((spec, i) => {
            const getPath = (name) => {
              if (name.includes('Wedding')) return '/services/wedding';
              if (name.includes('Portrait')) return '/services/portrait';
              if (name.includes('Event') || name.includes('Candid')) return '/services/event';
              return '/portfolio';
            };
            return (
              <motion.div 
                key={spec.name}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className={`relative h-[400px] overflow-hidden group cursor-none ${spec.span || ''}`}
              >
                <Link to={getPath(spec.name)} className="block h-full">
                  <div className={`photo-placeholder ${spec.style} h-full transition-transform duration-700 group-hover:scale-105`}>
                    {spec.name}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent p-8 flex flex-col justify-end group-hover:from-charcoal/90 transition-all duration-300">
                    <div className="text-[9px] tracking-[3px] uppercase text-gold-light mb-2">{spec.tag}</div>
                    <h3 className="font-cormorant text-[28px] text-white mb-2">{spec.name}</h3>
                    <p className="text-[13px] text-white/75 font-light max-w-[280px] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      {spec.desc}
                    </p>
                    <div className="absolute top-7 right-7 w-10 h-10 border border-white/30 flex items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100">→</div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-[5vw] bg-warm-white border-t border-gold/10">
        <motion.div {...fadeUp} className="text-center mb-15">
          <SectionHeader 
            eyebrow="Our Process"
            title="From first enquiry<br />to <em>forever keepsake</em>"
            centered
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gold/25">
          {processSteps.map((step, i) => (
            <motion.div 
              key={step.num}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
              className="p-11 border-b sm:border-b-0 sm:border-r border-gold/25 last:border-0 hover:bg-ivory transition-colors duration-300"
            >
              <div className="font-cormorant text-[52px] font-light text-gold/20 leading-none mb-4">{step.num}</div>
              <h3 className="font-cormorant text-[20px] text-charcoal mb-3">{step.title}</h3>
              <p className="text-[13px] font-light text-warm-gray leading-[1.7]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-[5vw] bg-cream">
        <motion.div {...fadeUp} className="text-center mb-15">
          <SectionHeader 
            eyebrow="Testimonials"
            title="What our <em>clients say</em>"
            subtitle="Every kind word is a reminder of the privilege we have to witness your most sacred moments."
            centered
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={t.author}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
              className="p-9 bg-warm-white border border-gold/25 relative"
            >
              <div className="absolute top-7 right-7 text-gold text-[12px] tracking-[2px]">★★★★★</div>
              <div className="font-cormorant text-[60px] text-gold-light leading-[0.5] mb-5">"</div>
              <p className="text-[14px] font-light text-warm-gray leading-[1.8] italic mb-7">{t.text}</p>
              <div className="flex items-center gap-3 pt-5 border-t border-gold/25">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <div className={`photo-placeholder ${t.style} h-full`}></div>
                </div>
                <div>
                  <div className="text-[13px] font-medium text-charcoal mb-0.5">{t.author}</div>
                  <div className="text-[10px] tracking-[1.5px] uppercase text-gold">{t.event}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-[5vw] bg-charcoal text-center overflow-hidden">
        <motion.div {...fadeUp}>
          <div className="text-[10px] tracking-[4px] uppercase text-gold mb-4">Start Your Journey</div>
          <h2 className="font-cormorant text-[clamp(36px,5vw,64px)] font-light text-warm-white mb-6 leading-[1.1]">
            Your story deserves<br />
            <em className="italic text-gold">to be seen</em>
          </h2>
          <p className="text-[15px] font-light text-white/50 mb-11 max-w-[480px] mx-auto leading-[1.8]">
            Limited bookings accepted each season to ensure every client receives our full creative attention.
          </p>
          <Link to="/contact" className="btn-primary text-[11px]">Enquire Now</Link>
        </motion.div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll-line {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        .animate-scroll-line {
          animation: scroll-line 2s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease forwards;
        }
      `}} />
    </div>
  );
}

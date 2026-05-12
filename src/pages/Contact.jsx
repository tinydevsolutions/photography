import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MapPin from 'lucide-react/dist/esm/icons/map-pin.mjs';
import Phone from 'lucide-react/dist/esm/icons/phone.mjs';
import Mail from 'lucide-react/dist/esm/icons/mail.mjs';
import Clock from 'lucide-react/dist/esm/icons/clock.mjs';
import Camera from 'lucide-react/dist/esm/icons/camera.mjs';
import Share2 from 'lucide-react/dist/esm/icons/share-2.mjs';
import Video from 'lucide-react/dist/esm/icons/video.mjs';
import Pinterest from 'lucide-react/dist/esm/icons/send.mjs';
import WhatsApp from 'lucide-react/dist/esm/icons/message-circle.mjs';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    { icon: <MapPin size={14} />, label: 'Studio Location', value: '12 Anna Salai, Madurai, Tamil Nadu 625001' },
    { icon: <Phone size={14} />, label: 'Call Us', value: '+91 94442 12345' },
    { icon: <Mail size={14} />, label: 'Email', value: 'hello@rasamoments.in' },
    { icon: <Clock size={14} />, label: 'Studio Hours', value: 'Mon – Sat, 10am – 7pm' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20 bg-warm-white min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-80px)]">
        {/* Left Side - Info */}
        <div className="bg-charcoal p-15 lg:p-20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-25 -right-25 w-[400px] h-[400px] border border-gold/10 rounded-full"></div>
          <div className="absolute -bottom-15 -left-15 w-[260px] h-[260px] border border-gold/5 rounded-full"></div>
          
          <div className="relative z-10">
            <div className="section-eyebrow text-gold mb-5 before:bg-gold">Get in Touch</div>
            <h2 className="font-cormorant text-[48px] font-light text-warm-white leading-[1.1] mb-6">
              Let's create<br />
              <em className="italic text-gold">something</em><br />
              beautiful
            </h2>
            <p className="text-[14px] font-light text-white/55 leading-[1.8] mb-12 max-w-sm">
              We would love to hear about your upcoming celebration. Fill in the enquiry form and one of our team will be in touch within 24 hours.
            </p>

            <div className="flex flex-col gap-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-9 h-9 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[9px] tracking-[2px] uppercase text-gold mb-1">{item.label}</div>
                    <div className="text-[14px] text-white/75 font-light">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-12 lg:mt-0">
            <p className="text-[10px] tracking-[2px] uppercase text-gold mb-3.5">Follow Our Work</p>
            <div className="flex gap-3">
              {[
                { icon: 'Ig', title: 'Instagram' },
                { icon: 'Fb', title: 'Facebook' },
                { icon: 'Yt', title: 'YouTube' },
                { icon: 'Pt', title: 'Pinterest' },
                { icon: 'Wa', title: 'WhatsApp' },
              ].map((social) => (
                <a
                  key={social.icon}
                  href="#"
                  className="w-10 h-10 border border-gold/25 flex items-center justify-center text-white/50 text-[13px] transition-all duration-300 hover:border-gold hover:text-gold"
                  title={social.title}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-warm-white p-15 lg:p-20 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-cormorant text-[32px] text-charcoal mb-10">Send an Enquiry</h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Your Name</label>
                      <input type="text" placeholder="Priya Sharma" required className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Phone Number</label>
                      <input type="tel" placeholder="+91 98765 43210" required className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Email Address</label>
                    <input type="email" placeholder="priya@email.com" required className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Event Type</label>
                      <select required className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light bg-transparent appearance-none cursor-none">
                        <option value="">Select Event</option>
                        <option>Wedding Photography</option>
                        <option>Haldi Ceremony</option>
                        <option>Mehandi Ceremony</option>
                        <option>Baby Shower / Seemantham</option>
                        <option>Candid Photography</option>
                        <option>Portrait Session</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Event Date</label>
                      <input type="date" required className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Event Venue / City</label>
                    <input type="text" placeholder="Taj Vivanta, Madurai" className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-[2.5px] uppercase text-warm-gray">Tell Us About Your Vision</label>
                    <textarea placeholder="Share details about your event..." className="p-4 border border-soft-gray focus:border-gold outline-none transition-colors text-[14px] font-light h-32 resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full py-4.5 bg-charcoal text-warm-white text-[11px] tracking-[3px] uppercase hover:bg-gold transition-colors duration-300 mt-2">
                    Send Enquiry →
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="text-[32px] mb-5 text-gold">✦</div>
                <h3 className="font-cormorant text-[28px] text-charcoal mb-3">Thank You</h3>
                <p className="text-[14px] text-warm-gray font-light">Your enquiry has been received. We'll be in touch within 24 hours to begin planning your story.</p>
                <button onClick={() => setSubmitted(false)} className="mt-7 px-10 py-4 border border-charcoal text-[11px] tracking-[3px] uppercase hover:bg-charcoal hover:text-warm-white transition-all">
                  Send Another
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

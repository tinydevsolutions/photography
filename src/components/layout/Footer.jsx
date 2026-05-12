import { Link } from 'react-router-dom';
import Camera from 'lucide-react/dist/esm/icons/camera.mjs';
import Share2 from 'lucide-react/dist/esm/icons/share-2.mjs';
import Video from 'lucide-react/dist/esm/icons/video.mjs';
import Pinterest from 'lucide-react/dist/esm/icons/send.mjs';
import WhatsApp from 'lucide-react/dist/esm/icons/message-circle.mjs';

export default function Footer() {
  const socialIcons = [
    { icon: <Camera size={16} />, label: 'Ig', title: 'Instagram' },
    { icon: <Share2 size={16} />, label: 'Fb', title: 'Facebook' },
    { icon: <Video size={16} />, label: 'Yt', title: 'YouTube' },
    { icon: <Pinterest size={16} />, label: 'Pt', title: 'Pinterest' },
  ];

  const photographyLinks = [
    { name: 'Wedding', filter: 'wedding' },
    { name: 'Haldi', filter: 'haldi' },
    { name: 'Mehandi', filter: 'mehandi' },
    { name: 'Baby Shower', filter: 'babyshower' },
    { name: 'Candid', filter: 'candid' },
    { name: 'Portrait', filter: 'portrait' },
  ];

  const studioLinks = [
    { name: 'About Us', path: '/' },
    { name: 'Packages', path: '/services' },
    { name: 'Shop', path: '/shop' },
    { name: 'Contact', path: '/contact' },
    { name: 'Our Team', path: '#' },
    { name: 'Press', path: '#' },
  ];

  return (
    <footer className="bg-charcoal pt-20 pb-10 px-[5vw]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-15 pb-15 border-b border-white/10">
        <div className="lg:col-span-2">
          <Link to="/" className="font-cormorant text-[26px] font-medium text-warm-white tracking-[2px] block mb-5">
            Rasa <span className="text-gold italic">Moments</span>
          </Link>
          <p className="text-[13px] font-light text-white/45 leading-[1.8] mb-7 max-w-sm">
            A boutique Indian photography studio capturing the emotion, colour and ceremony of life's most sacred milestones.
          </p>
          <div className="flex gap-2.5">
            {socialIcons.map((social) => (
              <a
                key={social.label}
                href="#"
                className="w-10 h-10 border border-gold/25 flex items-center justify-center text-white/50 text-[13px] transition-all duration-300 hover:border-gold hover:text-gold"
                title={social.title}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[9px] tracking-[3px] uppercase text-gold mb-5">Photography</h4>
          <ul className="flex flex-col gap-2.5">
            {photographyLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={`/portfolio?filter=${link.filter}`} 
                  className="text-[13px] font-light text-white/50 hover:text-gold transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[9px] tracking-[3px] uppercase text-gold mb-5">Studio</h4>
          <ul className="flex flex-col gap-2.5">
            {studioLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className="text-[13px] font-light text-white/50 hover:text-gold transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[9px] tracking-[3px] uppercase text-gold mb-5">Contact</h4>
          <ul className="flex flex-col gap-2.5">
            <li className="text-[13px] font-light text-white/35 cursor-default">12 Anna Salai</li>
            <li className="text-[13px] font-light text-white/35 cursor-default">Madurai, TN 625001</li>
            <li className="text-[13px] font-light text-white/35 cursor-default">+91 94442 12345</li>
            <li className="text-[13px] font-light text-white/35 cursor-default">hello@rasamoments.in</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4 text-center">
        <p className="text-[11px] text-white/25 tracking-[0.5px]">
          © 2025 Rasa Moments Photography Studio. All rights reserved.
        </p>
        <div className="flex gap-7">
          <a href="#" className="text-[11px] text-white/30 hover:text-gold transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="text-[11px] text-white/30 hover:text-gold transition-colors duration-200">Terms of Service</a>
          <a href="#" className="text-[11px] text-white/30 hover:text-gold transition-colors duration-200">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

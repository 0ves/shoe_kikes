import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../brand/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060608] border-t border-white/10 pt-12 pb-10 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Minimal 3-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand & Store Info */}
          <div className="lg:col-span-2 space-y-3" itemScope itemType="https://schema.org/ShoeStore">
            <Link to="/" className="inline-block">
              <BrandLogo layout="horizontal" size="md" variant="white" />
            </Link>

            <div className="text-xs space-y-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono pt-1">
                <span className="text-emerald-400">Open Daily: 9:00 AM – 10:00 PM</span>
                <span className="text-zinc-600">•</span>
                <a href="tel:+917350051590" className="text-amber-400 hover:text-white transition-colors" itemProp="telephone">
                  +91 73500 51590
                </a>
                <span className="text-zinc-600">•</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Shoe+Kicks+Camp+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 underline transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Collection Links */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-white font-semibold">
              Collection
            </h4>
            <ul className="space-y-1.5 text-xs font-light">
              <li><Link to="/collection?cat=shoe-care" className="hover:text-white transition-colors">Foaming Shoe Cleaner</Link></li>
              <li><Link to="/product/sk-insole-01" className="hover:text-white transition-colors">Doctor Padding Insole</Link></li>
              <li><Link to="/collection?cat=socks" className="hover:text-white transition-colors">Crew Socks</Link></li>
              <li><Link to="/collection?cat=oxfords" className="hover:text-white transition-colors">Oxfords</Link></li>
              <li><Link to="/collection?cat=loafers" className="hover:text-white transition-colors">Loafers</Link></li>
              <li><Link to="/collection?cat=chelsea-boots" className="hover:text-white transition-colors">Chelsea Boots</Link></li>
              <li><Link to="/collection?cat=luxury-sneakers" className="hover:text-white transition-colors">Sneakers</Link></li>
            </ul>
          </div>

          {/* Store Links */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-white font-semibold">
              Atelier
            </h4>
            <ul className="space-y-1.5 text-xs font-light">
              <li><Link to="/craftsmanship" className="hover:text-white transition-colors">Craftsmanship</Link></li>
              <li><Link to="/story" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/blog/goodyear-welted-leather-shoes-guide-pune" className="hover:text-white transition-colors">Goodyear Welt Guide</Link></li>
              <li><Link to="/blog/how-to-clean-suede-leather-sneakers-foaming-cleaner" className="hover:text-white transition-colors">Shoe Care Guide</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

        </div>

        {/* Minimal Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <div>© The Shoe Kicks Atelier. Camp, Pune.</div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">UPI</span>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">Cards</span>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">NetBanking</span>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-sky-400">Razorpay</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

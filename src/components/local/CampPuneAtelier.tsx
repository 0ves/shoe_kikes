import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { MapPin, Phone, Clock, Navigation, MessageSquare } from 'lucide-react';

export const CampPuneAtelier: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="flagship-atelier"
      aria-label="Camp Pune Flagship Store"
      itemScope
      itemType="https://schema.org/ShoeStore"
      className={`py-14 sm:py-20 border-t transition-colors duration-500 relative overflow-hidden ${
        isDark
          ? 'bg-[#09090d] border-white/10 text-zinc-100'
          : 'bg-[#fafafa] border-zinc-200 text-zinc-950'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className={`rounded-3xl border overflow-hidden shadow-xl transition-all ${
          isDark
            ? 'bg-[#0d0d14] border-white/10'
            : 'bg-white border-zinc-200'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center divide-y lg:divide-y-0 lg:divide-x divide-white/10 dark:divide-white/10">

            {/* Left 7 Columns: Core Store Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <div>
                <span className={`text-[10px] font-mono tracking-[0.25em] uppercase block mb-1 font-bold ${
                  isDark ? 'text-amber-400' : 'text-red-600'
                }`}>
                  CAMP, PUNE • FLAGSHIP STORE
                </span>
                <h2 itemProp="name" className={`text-2xl sm:text-4xl font-serif font-medium ${
                  isDark ? 'text-white' : 'text-zinc-950'
                }`}>
                  The Shoe Kicks — <span itemProp="addressLocality">Camp, Pune</span>
                </h2>
                <p itemProp="description" className={`text-xs sm:text-sm mt-1.5 ${
                  isDark ? 'text-zinc-400 font-light' : 'text-zinc-600'
                }`}>
                  Visit our boutique off MG Road for in-person trials, custom sizing, and footwear care.
                </p>
              </div>

              {/* Address Card */}
              <div
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  isDark ? 'bg-black/40 border-white/5' : 'bg-zinc-50 border-zinc-200'
                }`}
              >
                <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-amber-400' : 'text-red-600'}`} />
                <div className="text-sm leading-snug">
                  <span itemProp="streetAddress" className={`font-semibold block ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                    387, Kolsa Gali (Kolsa Lane), MG Road, Camp
                  </span>
                  <span className={isDark ? 'text-zinc-400 text-xs' : 'text-zinc-600 text-xs'}>
                    <span itemProp="addressLocality">Pune</span>, <span itemProp="addressRegion">Maharashtra</span> — <span itemProp="postalCode">411001</span>, <span itemProp="addressCountry">India</span>
                  </span>
                </div>
              </div>

              {/* Hours & Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className={`p-4 rounded-xl border ${
                  isDark ? 'bg-black/40 border-white/5' : 'bg-zinc-50 border-zinc-200'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-red-600'}`} />
                    <span className="font-mono uppercase tracking-wider text-[10px] text-zinc-400 font-bold">Store Hours</span>
                  </div>
                  <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                    Open Daily: 9:00 AM – 10:00 PM
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">Monday – Sunday (IST)</div>
                </div>

                <div className={`p-4 rounded-xl border ${
                  isDark ? 'bg-black/40 border-white/5' : 'bg-zinc-50 border-zinc-200'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Phone className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-red-600'}`} />
                    <span className="font-mono uppercase tracking-wider text-[10px] text-zinc-400 font-bold">Concierge</span>
                  </div>
                  <a
                    href="tel:+917350051590"
                    className={`font-bold text-sm font-mono block ${
                      isDark ? 'text-amber-300 hover:text-white' : 'text-red-600 hover:text-red-700'
                    }`}
                  >
                    <span itemProp="telephone">+91 73500 51590</span>
                  </a>
                  <a
                    href="mailto:concierge@theshoekicks.com"
                    className="text-[11px] text-zinc-500 hover:underline block truncate mt-0.5"
                  >
                    <span itemProp="email">concierge@theshoekicks.com</span>
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Shoe+Kicks+387+Kolsa+Gali+MG+Road+Camp+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-5 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                    isDark
                      ? 'bg-gold-gradient text-black hover:opacity-90'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>

                <a
                  href="tel:+917350051590"
                  className={`px-4 py-2.5 rounded-xl border text-xs font-mono font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    isDark
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                      : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-900'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Call</span>
                </a>

                <a
                  href="https://wa.me/917350051590?text=Hi%20The%20Shoe%20Kicks,%20I%20would%20like%20to%20visit%20your%20Camp%20Pune%20store."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Storefront Image */}
            <div className="lg:col-span-5 p-6 sm:p-8">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 border border-white/10 group shadow-lg">
                <img
                  src="/images/editorial/luxury-storefront.webp"
                  alt="The Shoe Kicks Storefront at Kolsa Lane, Camp, Pune"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-2 rounded-xl backdrop-blur-md bg-black/75 border border-white/15">
                  <span className="text-xs font-medium text-white">Kolsa Lane, Camp, Pune</span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    9 AM – 10 PM
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

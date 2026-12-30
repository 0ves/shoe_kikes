import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const CATEGORY_TILES = [
  {
    title: 'Side-Zip & Chelsea Boots',
    subtitle: '₹7,499 – ₹8,499',
    image: '/images/shoes/suede-zip-boot-pair.webp',
    to: '/collection?cat=chelsea-boots',
    lightTile: true
  },
  {
    title: 'Oxfords & Double Monks',
    subtitle: '₹8,499 – ₹9,999',
    image: '/images/shoes/aesthetic-oxford-noir.webp',
    to: '/collection?cat=oxfords',
    lightTile: false
  },
  {
    title: 'Sculpted Loafers',
    subtitle: '₹5,999 – ₹6,499',
    image: '/images/shoes/loafer-luxury-gradient.webp',
    to: '/collection?cat=loafers',
    lightTile: false
  },
  {
    title: 'Sovereign Sneakers',
    subtitle: '₹4,499',
    image: '/images/shoes/sneaker-colorblock-pop.webp',
    to: '/collection?cat=luxury-sneakers',
    lightTile: false
  },
  {
    title: 'Care & Doctor Insoles',
    subtitle: '₹400 – ₹599',
    image: '/images/cleaner/doctor-insole-wordmark-hero.webp',
    to: '/collection?cat=shoe-care',
    lightTile: true
  },
  {
    title: 'Crew Socks',
    subtitle: '₹299',
    image: '/images/socks/socks-antisocial-white.webp',
    to: '/collection?cat=socks',
    lightTile: true
  }
];

export const CategoryTilesGrid: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section
      aria-label="Shop by Category"
      className={`py-14 sm:py-20 border-t transition-colors duration-500 ${
        isDark ? 'bg-[#09090d] border-white/10 text-zinc-100' : 'bg-[#f8f8fb] border-zinc-200 text-zinc-950'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className={`text-[11px] uppercase tracking-[0.22em] font-semibold block mb-1.5 ${
              isDark ? 'text-amber-400' : 'text-red-600'
            }`}>
              Shop by Category
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
              Curated Footwear &amp; Care
            </h2>
          </div>

          <Link
            to="/collection"
            className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
              isDark ? 'text-amber-400 hover:text-white' : 'text-red-600 hover:text-zinc-900'
            }`}
          >
            <span>Explore Full Catalog</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.title}
              to={tile.to}
              className={`group rounded-2xl border p-3 sm:p-4 transition-all duration-300 flex flex-col justify-between ${
                isDark
                  ? 'bg-[#0e0e14] border-white/10 hover:border-[#d4af37]/50'
                  : 'bg-white border-zinc-200 hover:border-red-500 shadow-sm hover:shadow-md'
              }`}
            >
              <div className={`relative aspect-[4/3] rounded-xl overflow-hidden mb-3 flex items-center justify-center ${
                tile.lightTile ? 'bg-[#f4f4f6]' : 'bg-[#09090d]'
              }`}>
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    tile.lightTile ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-serif font-medium truncate group-hover:text-[#d4af37] transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{tile.subtitle}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-zinc-500 group-hover:text-amber-400 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingBag, ArrowUpRight, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';

interface SuedeBootsSpotlightProps {
  products: Product[];
  onOpenQuickView: (product: Product) => void;
}

const BOOT_IDS = ['sk-zipboot-01', 'sk-zipboot-02', 'sk-zipboot-03'];

export const SuedeBootsSpotlight: React.FC<SuedeBootsSpotlightProps> = ({
  products,
  onOpenQuickView
}) => {
  const { isDark } = useTheme();
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({
    'sk-zipboot-01': 9,
    'sk-zipboot-02': 9,
    'sk-zipboot-03': 9
  });
  const [addedId, setAddedId] = useState<string | null>(null);

  const bootProducts = BOOT_IDS
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  if (bootProducts.length === 0) return null;

  const handleQuickBag = (e: React.MouseEvent, boot: Product) => {
    e.stopPropagation();
    const chosenSize = selectedSizes[boot.id] || boot.sizes[2] || 9;
    addToCart(boot, boot.colors[0], chosenSize, 'Standard (D)', 1);
    setAddedId(boot.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section
      aria-label="Suede Side-Zip Boots Spotlight"
      className={`py-14 sm:py-20 border-t transition-colors duration-500 ${
        isDark ? 'bg-[#08080b] border-white/10 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-950'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className={`text-[11px] uppercase tracking-[0.22em] font-semibold block mb-1.5 ${
              isDark ? 'text-amber-400' : 'text-red-600'
            }`}>
              Bestsellers Spotlight • Suede Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
              The Side-Zip Boot Trio
            </h2>
          </div>

          <Link
            to="/collection?cat=chelsea-boots"
            className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
              isDark ? 'text-amber-400 hover:text-white' : 'text-red-600 hover:text-zinc-900'
            }`}
          >
            <span>Shop All Boots</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bootProducts.map((boot) => {
            const activeSize = selectedSizes[boot.id] || 9;
            const quickSizes = [7, 8, 9, 10, 11];
            const isAdded = addedId === boot.id;

            return (
              <div
                key={boot.id}
                onClick={() => onOpenQuickView(boot)}
                className={`rounded-3xl border p-5 flex flex-col justify-between cursor-pointer group transition-all duration-300 ${
                  isDark
                    ? 'bg-[#0d0d13] border-white/10 hover:border-[#d4af37]/50'
                    : 'bg-[#fafafa] border-zinc-200 hover:border-red-500 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-3">
                    <span className="uppercase tracking-[0.15em] text-zinc-400 font-semibold">
                      {boot.colors[0]?.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {boot.rating}
                    </span>
                  </div>

                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#f4f4f6] mb-4 flex items-center justify-center">
                    <img
                      src={boot.images.hero}
                      alt={boot.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-serif font-medium truncate group-hover:text-[#d4af37] transition-colors">
                      {boot.name}
                    </h3>
                    <span className="text-base font-bold text-gold-gradient flex-shrink-0">
                      {formatPrice(boot.price)}
                    </span>
                  </div>
                </div>

                {/* Quick Size Picker + Instant Add */}
                <div className="mt-4 pt-3.5 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                      Size (UK)
                    </span>
                    <div className="flex items-center gap-1.5">
                      {quickSizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSizes(prev => ({ ...prev, [boot.id]: sz }));
                          }}
                          className={`w-7 h-7 rounded-lg text-xs font-semibold border transition-all ${
                            activeSize === sz
                              ? isDark
                                ? 'bg-[#d4af37] text-black border-[#d4af37]'
                                : 'bg-red-600 text-white border-red-600'
                              : isDark
                              ? 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/30'
                              : 'bg-white border-zinc-300 text-zinc-700 hover:border-zinc-500'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleQuickBag(e, boot)}
                      className="flex-grow py-2.5 px-4 rounded-xl bg-gold-gradient text-black font-semibold text-xs uppercase tracking-wider hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added (UK {activeSize})</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add Size {activeSize} to Bag</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={`/product/${boot.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className={`p-2.5 rounded-xl border transition-colors ${
                        isDark
                          ? 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
                          : 'bg-white border-zinc-300 text-zinc-700 hover:text-black'
                      }`}
                      aria-label={`View ${boot.name}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

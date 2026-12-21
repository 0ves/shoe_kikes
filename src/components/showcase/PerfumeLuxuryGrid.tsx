import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import type { Product, ShoeCategory } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { Plus, Heart, Check, Star, ArrowRight } from 'lucide-react';

interface PerfumeLuxuryGridProps {
  products: Product[];
  selectedCategory: ShoeCategory;
  onSelectCategory: (cat: ShoeCategory) => void;
  onOpenQuickView: (product: Product) => void;
}

export const PerfumeLuxuryGrid: React.FC<PerfumeLuxuryGridProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onOpenQuickView
}) => {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isDark } = useTheme();

  const [addedId, setAddedId] = useState<string | null>(null);
  const [addedSizeId, setAddedSizeId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      // Cleaner has its own dedicated flagship showcase directly above
      return products.filter(p => p.id !== 'sk-cleaner-150').slice(0, 6);
    }
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product, product.colors[0], product.sizes[2] || product.sizes[0], 'Standard (D)', 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const handleQuickAddSize = (e: React.MouseEvent, product: Product, size: number) => {
    e.stopPropagation();
    addToCart(product, product.colors[0], size, 'Standard (D)', 1);
    setAddedId(product.id);
    setAddedSizeId(`${product.id}-${size}`);
    setTimeout(() => {
      setAddedId(null);
      setAddedSizeId(null);
    }, 2000);
  };

  const categoriesList: { id: ShoeCategory; label: string }[] = [
    { id: 'all', label: 'All Footwear' },
    { id: 'oxfords', label: 'Oxfords' },
    { id: 'loafers', label: 'Loafers' },
    { id: 'chelsea-boots', label: 'Chelsea Boots' },
    { id: 'luxury-sneakers', label: 'Sneakers' },
    { id: 'shoe-care', label: 'Shoe Care' },
    { id: 'socks', label: 'Socks' }
  ];

  return (
    <section
      id="collection-grid"
      className={`py-14 sm:py-20 border-t transition-colors duration-500 ${
        isDark
          ? 'bg-[#08080a] border-white/10 text-zinc-100'
          : 'bg-[#fafafa] border-zinc-200 text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Minimal Section Header & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-white/10 dark:border-white/10 gap-5">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
              The Collection
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-zinc-400 font-light' : 'text-zinc-600'}`}>
              360° Goodyear-welted leather footwear crafted for Indian ergonomics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {categoriesList.map(cat => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? isDark
                      ? 'bg-white text-black shadow-md font-semibold'
                      : 'bg-red-600 text-white shadow-md font-semibold'
                    : isDark
                    ? 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
                    : 'bg-white text-zinc-600 hover:text-zinc-950 border border-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean 3-Column Architectural Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onOpenQuickView(product)}
              className={`p-5 sm:p-6 rounded-2xl border flex flex-col justify-between cursor-pointer group transition-all duration-300 ${
                isDark
                  ? 'bg-[#0c0c10] border-white/10 hover:border-white/25'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span className="truncate pr-2">{product.category.replace('-', ' ').toUpperCase()}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label="Toggle wishlist"
                    className="p-1 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-600 text-red-600' : 'text-zinc-500'}`} />
                  </button>
                </div>

                <div className={`my-4 relative aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center p-3 ${
                  product.category === 'socks' ? 'bg-[#f4f4f6]' : 'bg-[#0a0a0d]'
                }`}>
                  <img
                    src={product.images.hero}
                    alt={product.name}
                    className={`w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 ${
                      product.category === 'socks' ? '' : 'filter drop-shadow-[0_12px_18px_rgba(0,0,0,0.8)]'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1 text-xs mb-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[11px] font-semibold">{product.rating}</span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-serif font-medium group-hover:text-[#d4af37] transition-colors truncate">
                    {product.name}
                  </h3>
                  <span className="text-sm font-serif font-bold flex-shrink-0">
                    {formatPrice(product.price)}
                  </span>
                </div>

                {/* Quick Size Chips + Add to Bag */}
                <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {product.sizes.slice(0, 5).map(sz => (
                      <button
                        key={sz}
                        onClick={(e) => handleQuickAddSize(e, product, sz)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono border transition-all ${
                          addedSizeId === `${product.id}-${sz}`
                            ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                            : isDark
                            ? 'bg-white/5 border-white/10 hover:border-amber-400 hover:text-white text-zinc-400'
                            : 'bg-zinc-100 border-zinc-200 hover:border-red-600 hover:text-red-600 text-zinc-700'
                        }`}
                        title={`Add Size ${sz}`}
                      >
                        {addedSizeId === `${product.id}-${sz}` ? '✓' : sz}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={(e) => handleQuickAdd(e, product)}
                    className={`p-1.5 rounded-full transition-all ${
                      addedId === product.id
                        ? 'bg-emerald-600 text-white'
                        : isDark
                        ? 'bg-white/10 hover:bg-white text-zinc-300 hover:text-black'
                        : 'bg-zinc-100 hover:bg-red-600 text-zinc-700 hover:text-white'
                    }`}
                    title="Add to Bag"
                    aria-label={`Add ${product.name} to Bag`}
                  >
                    {addedId === product.id ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean View All CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/collection"
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border text-xs font-mono uppercase tracking-widest transition-all ${
              isDark
                ? 'border-white/15 text-zinc-200 hover:bg-white hover:text-black'
                : 'border-zinc-300 text-zinc-900 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <span>View Full Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import {
  Check, ShieldCheck, ShoppingBag,
  CreditCard, Star, Eye
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { RazorpayModal } from '../checkout/RazorpayModal';
import { PRODUCTS } from '../../data/products';
import type { Product } from '../../types';

interface ShoeCleanerShowcaseProps {
  onOpenQuickView?: (product: Product) => void;
}

export const ShoeCleanerShowcase: React.FC<ShoeCleanerShowcaseProps> = ({
  onOpenQuickView
}) => {
  const { isDark } = useTheme();
  const { addToCart } = useCart();

  const cleanerProduct = PRODUCTS.find(p => p.id === 'sk-cleaner-150') || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState<string>('/images/cleaner/cleaner-luxury-gradient.webp');
  const [selectedBundle, setSelectedBundle] = useState<'single' | 'kit'>('single');
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const priceSingleINR = 599;
  const priceKitINR = 999;
  const activePriceINR = selectedBundle === 'single' ? priceSingleINR : priceKitINR;

  const handleAddToCart = () => {
    const colorway = selectedBundle === 'single'
      ? cleanerProduct.colors[0]
      : (cleanerProduct.colors[1] || cleanerProduct.colors[0]);

    addToCart(cleanerProduct, colorway, 150, 'Standard (D)', 1);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const galleryImages = [
    { label: 'Studio Gradient', src: '/images/cleaner/cleaner-luxury-gradient.webp' },
    { label: 'Pop Editorial', src: '/images/cleaner/cleaner-colorblock-pop.webp' },
    { label: 'Obsidian Hero', src: '/images/cleaner/cleaner-studio-hero.webp' },
    { label: 'Atelier Care Kit', src: '/images/cleaner/cleaner-lifestyle-kit.webp' }
  ];

  return (
    <section
      className={`py-14 sm:py-20 border-t relative overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#09090d] border-white/10 text-white' : 'bg-white border-zinc-200 text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10 dark:border-white/10">
          <div>
            <span className={`text-[10px] font-mono tracking-[0.25em] uppercase font-bold ${
              isDark ? 'text-sky-400' : 'text-red-600'
            }`}>
              FLAGSHIP CARE • 150 ML
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight mt-1">
              The Shoe Kicks <span className="text-gold-gradient font-bold">Foaming Cleaner</span>
            </h2>
            <p className={`text-xs sm:text-sm mt-1 max-w-lg ${isDark ? 'text-zinc-400 font-light' : 'text-zinc-600'}`}>
              Water-free self-foaming cleaner for suede, nubuck, leather, canvas, and sneakers.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full self-start sm:self-auto">
            <Check className="w-3.5 h-3.5" />
            <span>In Stock</span>
          </span>
        </div>

        {/* Main Bento: Gallery + Purchase Controls */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left: Product Visual & 4-Shot Thumbnails */}
          <div className="lg:col-span-7 space-y-3">
            <div className={`relative rounded-3xl overflow-hidden border shadow-xl aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center ${
              isDark ? 'bg-black/60 border-white/10' : 'bg-zinc-100 border-zinc-200'
            }`}>
              <img
                src={activeImage}
                alt="The Shoe Kicks Foaming Shoe Cleaner 150ml"
                className="w-full h-full object-cover transition-all duration-500"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {galleryImages.map((img) => {
                const isActive = activeImage === img.src;
                return (
                  <button
                    key={img.label}
                    onClick={() => setActiveImage(img.src)}
                    className={`p-1 rounded-xl border text-left transition-all ${
                      isActive
                        ? isDark
                          ? 'border-sky-400 ring-1 ring-sky-400 bg-sky-950/20'
                          : 'border-red-600 ring-1 ring-red-600 bg-red-50'
                        : isDark
                        ? 'border-white/10 bg-[#121217] hover:border-white/30'
                        : 'border-zinc-200 bg-white hover:border-zinc-400'
                    }`}
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-black/30">
                      <img
                        src={img.src}
                        alt={img.label}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compact Directions Strip */}
            <div className={`px-4 py-3 rounded-xl border text-[11px] font-mono flex flex-wrap items-center gap-x-3 gap-y-1 ${
              isDark ? 'bg-[#0f0f14] border-white/10 text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-600'
            }`}>
              <span className="text-[#d4af37] font-bold">DIRECTIONS:</span>
              <span>1. Unlace</span>
              <span>•</span>
              <span>2. Apply foam</span>
              <span>•</span>
              <span>3. Brush gently</span>
              <span>•</span>
              <span>4. Wipe with microfiber cloth</span>
            </div>
          </div>

          {/* Right: Pricing, Bundle Selector & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold">
                150 ML • ALL MATERIALS SAFE
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold">4.99</span>
                <span className="text-zinc-500 font-mono">(342)</span>
              </div>
            </div>

            {/* Price Display */}
            <div className={`p-4 rounded-2xl border flex items-baseline justify-between ${
              isDark ? 'bg-[#111116] border-white/10' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-serif font-bold text-gold-gradient">
                    ₹{activePriceINR.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm line-through text-zinc-500 font-mono">
                    ₹{(selectedBundle === 'single' ? 899 : 1499).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    33% OFF
                  </span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 block mt-0.5">Incl. GST</span>
              </div>
            </div>

            {/* Bundle Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedBundle('single');
                  setActiveImage('/images/cleaner/cleaner-studio-hero.webp');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  selectedBundle === 'single'
                    ? isDark
                      ? 'border-sky-400 bg-sky-950/20 ring-1 ring-sky-400'
                      : 'border-red-600 bg-red-50 ring-1 ring-red-600'
                    : isDark
                    ? 'border-white/10 bg-[#121217] hover:border-white/20'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <span className="text-xs font-bold block">150ml Bottle</span>
                <span className="text-[10px] font-mono text-zinc-400 block">Solo Dispenser</span>
                <span className="text-sm font-bold font-mono text-amber-400 mt-1 block">₹599</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedBundle('kit');
                  setActiveImage('/images/cleaner/cleaner-lifestyle-kit.webp');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                  selectedBundle === 'kit'
                    ? isDark
                      ? 'border-sky-400 bg-sky-950/20 ring-1 ring-sky-400'
                      : 'border-red-600 bg-red-50 ring-1 ring-red-600'
                    : isDark
                    ? 'border-white/10 bg-[#121217] hover:border-white/20'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <span className="text-xs font-bold block">Complete Care Kit</span>
                <span className="text-[10px] font-mono text-zinc-400 block">Bottle + Brush + Cloth</span>
                <span className="text-sm font-bold font-mono text-amber-400 mt-1 block">₹999</span>
              </button>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setIsRazorpayOpen(true)}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#0284c7] via-[#0369a1] to-[#0c2340] hover:opacity-95 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <CreditCard className="w-4 h-4 text-sky-200" />
                <span>Buy Now via Razorpay • ₹{activePriceINR.toLocaleString('en-IN')}</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-3.5 rounded-2xl bg-gold-gradient text-black font-semibold text-xs uppercase tracking-widest hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {addedToast ? (
                  <>
                    <Check className="w-4 h-4 text-black" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                {onOpenQuickView && (
                  <button
                    type="button"
                    onClick={() => onOpenQuickView(cleanerProduct)}
                    className={`py-2.5 rounded-xl border text-xs font-mono flex items-center justify-center gap-1.5 transition-colors ${
                      isDark ? 'bg-white/5 hover:bg-white/10 border-white/10 text-zinc-300' : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-800'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                )}

                <a
                  href="https://wa.me/917350051590?text=Hello%20The%20Shoe%20Kicks,%20I%20would%20like%20to%20order%20the%20Foaming%20Shoe%20Cleaner%20(150ml)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-2.5 rounded-xl border text-xs font-mono flex items-center justify-center gap-1.5 transition-colors ${
                    isDark ? 'border-white/10 hover:border-emerald-500/50 text-zinc-300 hover:text-emerald-300' : 'border-zinc-200 hover:border-emerald-500 text-zinc-800'
                  } ${!onOpenQuickView ? 'col-span-2' : ''}`}
                >
                  <span>WhatsApp Order</span>
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                <span>UPI • Cards • NetBanking</span>
              </div>
              <span>Camp, Pune</span>
            </div>
          </div>

        </div>
      </div>

      {/* Razorpay Modal */}
      <RazorpayModal
        isOpen={isRazorpayOpen}
        onClose={() => setIsRazorpayOpen(false)}
        amountInINR={activePriceINR}
        productName={`The Shoe Kicks Foaming Cleaner (${selectedBundle === 'single' ? '150ml Bottle' : 'Full Care Kit'})`}
        orderDescription="Official The Shoe Kicks self-foaming deep cleaner"
        customerDetails={{
          name: '',
          email: 'concierge@theshoekicks.com',
          phone: '',
          address: 'Kolsa Lane, Camp, Pune - 411001'
        }}
        onSuccess={() => {
          setIsRazorpayOpen(false);
          handleAddToCart();
        }}
      />
    </section>
  );
};

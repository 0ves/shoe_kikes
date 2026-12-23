import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import type { Product } from './types';
import { PRODUCTS } from './data/products';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';

import { HomePage } from './pages/HomePage';

// Route-level & modal-level code splitting to keep initial JS lightweight
const CollectionPage = lazy(() => import('./pages/CollectionPage').then(m => ({ default: m.CollectionPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const CraftsmanshipPage = lazy(() => import('./pages/CraftsmanshipPage').then(m => ({ default: m.CraftsmanshipPage })));
const StoryPage = lazy(() => import('./pages/StoryPage').then(m => ({ default: m.StoryPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const GoodyearWeltedGuidePage = lazy(() => import('./pages/GoodyearWeltedGuidePage').then(m => ({ default: m.GoodyearWeltedGuidePage })));
const ShoeCareCleaningGuidePage = lazy(() => import('./pages/ShoeCareCleaningGuidePage').then(m => ({ default: m.ShoeCareCleaningGuidePage })));

const QuickViewModal = lazy(() => import('./components/showcase/QuickViewModal').then(m => ({ default: m.QuickViewModal })));
const CartDrawer = lazy(() => import('./components/cart/CartDrawer').then(m => ({ default: m.CartDrawer })));
const WishlistDrawer = lazy(() => import('./components/wishlist/WishlistDrawer').then(m => ({ default: m.WishlistDrawer })));
const SearchModal = lazy(() => import('./components/search/SearchModal').then(m => ({ default: m.SearchModal })));

const PageLoadingFallback: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 animate-in fade-in duration-300">
    <div className="w-10 h-10 rounded-full border-2 border-amber-400/20 border-t-amber-400 animate-spin mb-4" />
    <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-400">
      The Shoe Kicks • Haute Atelier
    </span>
  </div>
);

const ShoeStoreContent: React.FC = () => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen transition-colors duration-500 flex flex-col font-sans">
        {/* 1. Header Navigation with Announcement Bar & Multi-Page Links */}
        <Navbar
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* 2. Page Viewport with Routing & Dynamic Suspense */}
        <div className="flex-grow">
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    products={products}
                    onOpenQuickView={(p) => setQuickViewProduct(p)}
                  />
                }
              />
              <Route
                path="/collection"
                element={
                  <CollectionPage
                    products={products}
                    onOpenQuickView={(p) => setQuickViewProduct(p)}
                  />
                }
              />
              <Route
                path="/product/:id"
                element={
                  <ProductDetailPage
                    products={products}
                    onOpenQuickView={(p) => setQuickViewProduct(p)}
                  />
                }
              />
              <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog/goodyear-welted-leather-shoes-guide-pune" element={<GoodyearWeltedGuidePage />} />
              <Route path="/blog/how-to-clean-suede-leather-sneakers-foaming-cleaner" element={<ShoeCareCleaningGuidePage />} />
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>

        {/* 3. Global Luxury Footer */}
        <Footer />

        {/* Lazy Global Drawers & Modals */}
        <Suspense fallback={null}>
          {quickViewProduct && (
            <QuickViewModal
              product={quickViewProduct}
              onClose={() => setQuickViewProduct(null)}
            />
          )}

          <CartDrawer />

          <WishlistDrawer
            onOpenQuickView={(p) => setQuickViewProduct(p)}
          />

          {isSearchOpen && (
            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              onSelectProduct={(p) => setQuickViewProduct(p)}
            />
          )}
        </Suspense>
      </div>
    </BrowserRouter>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <CartProvider>
          <WishlistProvider>
            <ShoeStoreContent />
          </WishlistProvider>
        </CartProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

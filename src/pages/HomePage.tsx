import React, { useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product, ShoeCategory } from '../types';
import { useSeo } from '../hooks/useSeo';
import { SpatialHero } from '../components/hero/SpatialHero';

const CategoryTilesGrid = lazy(() =>
  import('../components/showcase/CategoryTilesGrid').then(m => ({ default: m.CategoryTilesGrid }))
);
const SuedeBootsSpotlight = lazy(() =>
  import('../components/showcase/SuedeBootsSpotlight').then(m => ({ default: m.SuedeBootsSpotlight }))
);
const PerfumeLuxuryGrid = lazy(() =>
  import('../components/showcase/PerfumeLuxuryGrid').then(m => ({ default: m.PerfumeLuxuryGrid }))
);
const CampPuneAtelier = lazy(() =>
  import('../components/local/CampPuneAtelier').then(m => ({ default: m.CampPuneAtelier }))
);
const CustomerReviewsWall = lazy(() =>
  import('../components/social/CustomerReviewsWall').then(m => ({ default: m.CustomerReviewsWall }))
);

interface HomePageProps {
  products: Product[];
  onOpenQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onOpenQuickView
}) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<ShoeCategory>('all');

  const featuredProducts = products.filter(p => p.featured);

  useSeo({
    title: 'The Shoe Kicks™ | Luxury Handcrafted Shoes & Bespoke Footwear Atelier | Camp, Pune',
    description: 'The Shoe Kicks is an artisanal bespoke footwear atelier & luxury shoe store in Camp, Pune. 360° Goodyear welt oxfords, Chelsea boots, sculpted loafers & luxury kicks. Direct concierge: +91 73500 51590.',
    canonical: 'https://theshoekicks.com/',
    ogImage: 'https://theshoekicks.com/images/shoes/aesthetic-oxford-noir.webp',
    keywords: 'The Shoe Kicks, luxury shoes Pune, shoe store Camp Pune, bespoke footwear Pune, handmade leather shoes India, Goodyear welted shoes Pune'
  });

  return (
    <main>
      {/* 1. Spatial Hero (Concept 3D Video + Interactive Turntable) */}
      <SpatialHero
        onExploreClick={() => navigate('/collection')}
        onOpenQuickView={onOpenQuickView}
        featuredProducts={featuredProducts}
      />

      {/* Below-the-fold sections lazy-loaded for minimal initial JS & faster first paint */}
      <Suspense fallback={<div className="min-h-screen" />}>
        {/* 2. Shop by Category Grid */}
        <CategoryTilesGrid />

        {/* 3. Suede Side-Zip Boots Bestsellers Spotlight */}
        <SuedeBootsSpotlight
          products={products}
          onOpenQuickView={onOpenQuickView}
        />

        {/* 4. Footwear Collection Grid */}
        <PerfumeLuxuryGrid
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenQuickView={onOpenQuickView}
        />

        {/* 4. Camp, Pune Flagship Store */}
        <CampPuneAtelier />

        {/* 5. Google Maps Reviews & Direct Review Box */}
        <CustomerReviewsWall />
      </Suspense>
    </main>
  );
};

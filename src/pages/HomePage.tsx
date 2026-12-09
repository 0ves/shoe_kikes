import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product, ShoeCategory } from '../types';
import { useSeo } from '../hooks/useSeo';
import { SpatialHero } from '../components/hero/SpatialHero';
import { PerfumeLuxuryGrid } from '../components/showcase/PerfumeLuxuryGrid';
import { ShoeCleanerShowcase } from '../components/showcase/ShoeCleanerShowcase';
import { CustomerReviewsWall } from '../components/social/CustomerReviewsWall';
import { CampPuneAtelier } from '../components/local/CampPuneAtelier';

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
    description: 'The Shoe Kicks is an artisanal bespoke footwear atelier & luxury shoe store on Kolsa Lane, MG Road, Camp, Pune. 360° Goodyear welt oxfords, Chelsea boots, sculpted loafers & luxury kicks. Direct concierge: +91 73500 51590.',
    canonical: 'https://theshoekicks.com/',
    ogImage: 'https://theshoekicks.com/images/shoes/aesthetic-oxford-noir.jpg',
    keywords: 'The Shoe Kicks, luxury shoes Pune, shoe store Camp Pune, Kolsa Lane shoe store, MG Road Camp shoes, bespoke footwear Pune, handmade leather shoes India, Goodyear welted shoes Pune'
  });

  return (
    <main>
      {/* 1. Spatial Hero (Concept 3D Video + Interactive Turntable) */}
      <SpatialHero
        onExploreClick={() => navigate('/collection')}
        onOpenQuickView={onOpenQuickView}
        featuredProducts={featuredProducts}
      />

      {/* 2. Flagship Product: Foaming Shoe Cleaner (150ml) & Razorpay Checkout */}
      <ShoeCleanerShowcase onOpenQuickView={onOpenQuickView} />

      {/* 3. Footwear Collection Grid */}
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
    </main>
  );
};

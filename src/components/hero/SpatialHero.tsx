import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Play, Pause, Volume2, VolumeX, Maximize2,
  ChevronLeft, ChevronRight, Flame, ArrowUpRight
} from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import type { Product } from '../../types';

interface SpatialHeroProps {
  onExploreClick?: () => void;
  onOpenQuickView?: (product: Product) => void;
  featuredProducts?: Product[];
}

export const SpatialHero: React.FC<SpatialHeroProps> = ({
  onOpenQuickView,
  featuredProducts = []
}) => {
  const { formatPrice } = useCurrency();

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoTime, setVideoTime] = useState({ current: '0:00', total: '0:00' });
  const [slideIndex, setSlideIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [itemsPerSlide, setItemsPerSlide] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    return window.matchMedia('(min-width: 768px)').matches ? 3 : 2;
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const updatePerSlide = () => setItemsPerSlide(mq.matches ? 3 : 2);
    updatePerSlide();
    mq.addEventListener('change', updatePerSlide);
    return () => mq.removeEventListener('change', updatePerSlide);
  }, []);

  // Scroll-driven background parallax typography (rAF throttled)
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Curated Trending Strip: Care Essentials + Crew Socks + Side-Zip Boots + Bestsellers
  const trendingProducts = useMemo(() => {
    const care = featuredProducts.filter(p => p.category === 'shoe-care');
    const socks = featuredProducts.filter(p => p.category === 'socks');
    const rest = featuredProducts.filter(p => p.category !== 'shoe-care' && p.category !== 'socks');
    return [...care, ...socks, ...rest];
  }, [featuredProducts]);

  // Group into balanced 2-card (mobile) or 3-card (desktop) slides
  const slides = useMemo(() => {
    if (trendingProducts.length === 0) return [];
    const pages: Product[][] = [];
    const totalPages = Math.ceil(trendingProducts.length / itemsPerSlide);
    for (let p = 0; p < totalPages; p++) {
      const pageItems: Product[] = [];
      for (let i = 0; i < itemsPerSlide; i++) {
        pageItems.push(trendingProducts[(p * itemsPerSlide + i) % trendingProducts.length]);
      }
      pages.push(pageItems);
    }
    return pages;
  }, [trendingProducts, itemsPerSlide]);

  const activeSlide = slides.length > 0 ? slideIndex % slides.length : 0;

  useEffect(() => {
    if (slides.length <= 1 || isCarouselPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length, isCarouselPaused]);

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    const pct = (cur / dur) * 100;
    setVideoProgress(isNaN(pct) ? 0 : pct);

    const formatTime = (secs: number) => {
      const m = Math.floor(secs / 60);
      const s = Math.floor(secs % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    setVideoTime({
      current: formatTime(cur),
      total: isNaN(dur) ? '0:00' : formatTime(dur)
    });
  };

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleAudio = () => {
    const nextMuted = !isVideoMuted;
    setIsVideoMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleTimelineSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * videoRef.current.duration;
  };

  const toggleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const goSlide = (dir: 'left' | 'right') => {
    if (slides.length <= 1) return;
    setSlideIndex((prev) =>
      dir === 'left' ? (prev - 1 + slides.length) % slides.length : (prev + 1) % slides.length
    );
  };

  return (
    <section
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-6 bg-[#08080a] text-white select-none"
    >
      {/* Background Scroll-Driven Kinetic Watermarks */}
      <div className="absolute inset-0 flex flex-col justify-around pointer-events-none select-none overflow-hidden z-0 py-6">
        <div
          className="whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
          style={{ transform: `translateX(${-scrollY * 0.4}px)` }}
        >
          <span
            className="font-display font-black text-[13vw] sm:text-[15vw] tracking-tighter leading-none block uppercase text-white opacity-[0.04]"
            style={{ letterSpacing: `${-0.03 + Math.min(scrollY * 0.0002, 0.08)}em` }}
          >
            SHOEKICKS • CAMP PUNE • FOAMING CLEANER • CREW SOCKS
          </span>
        </div>

        <div
          className="whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
          style={{ transform: `translateX(${scrollY * 0.35 - 240}px)` }}
        >
          <span className="font-display font-black text-[10vw] sm:text-[12vw] tracking-tight leading-none block uppercase text-[#d4af37] opacity-[0.035]">
            TRENDING NOW • 360° WELT • SHOEKICKS
          </span>
        </div>
      </div>

      {/* Subtle Radial Studio Ambient Beam */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, rgba(212,175,55,0.02) 55%, transparent 75%)'
          }}
        />
      </div>

      {/* Compact Centered Concept Video */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 my-auto flex items-center justify-center">
        <div className="relative w-full aspect-video max-h-[34vh] sm:max-h-[40vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            poster="/videos/hero-poster.webp"
            preload="metadata"
            autoPlay
            loop
            muted={isVideoMuted}
            playsInline
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover select-none"
          >
            <source src="/videos/hero-concept-shoe.webm" type="video/webm" />
            <source src="/videos/hero-concept-shoe.mp4" type="video/mp4" />
          </video>

          {/* Bottom Timeline Seek Bar */}
          <div
            onClick={handleTimelineSeek}
            className="absolute bottom-0 inset-x-0 h-[3px] hover:h-[6px] bg-white/15 z-20 overflow-hidden cursor-pointer transition-all"
            title="Seek video"
          >
            <div
              className="h-full bg-gradient-to-r from-[#d4af37] via-amber-300 to-red-500 transition-all duration-100 pointer-events-none"
              style={{ width: `${videoProgress}%` }}
            />
          </div>

          {/* Discreet Video Controls */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 p-1 rounded-xl bg-black/70 backdrop-blur-xl border border-white/15 text-white z-30 shadow-lg">
            <button
              onClick={toggleVideoPlay}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 transition-all"
              title={isVideoPlaying ? 'Pause' : 'Play'}
              aria-label={isVideoPlaying ? 'Pause' : 'Play'}
            >
              {isVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
            </button>

            <span className="text-[10px] font-mono text-zinc-300 px-1 select-none hidden sm:inline">
              {videoTime.current} / {videoTime.total}
            </span>

            <button
              onClick={toggleAudio}
              className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 active:scale-95 ${
                !isVideoMuted
                  ? 'bg-[#d4af37]/25 border-[#d4af37]/60 text-[#d4af37]'
                  : 'bg-white/10 border-white/10 text-zinc-400 hover:text-white'
              }`}
              title={isVideoMuted ? 'Unmute' : 'Mute'}
              aria-label={isVideoMuted ? 'Unmute' : 'Mute'}
            >
              {isVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-white" />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 transition-all"
              title="Fullscreen"
              aria-label="Fullscreen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Auto-Sliding Trending Carousel (2 on Mobile, 3 on Desktop, 6s Loop) */}
      <div
        className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-200 font-bold">
              Trending Now
            </h2>
            <span className="text-[11px] text-zinc-400 hidden sm:inline">
              • Care, Socks &amp; Suede Boots
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 mr-1">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show trending slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-5 bg-[#d4af37]' : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goSlide('left')}
              aria-label="Previous trending products"
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => goSlide('right')}
              aria-label="Next trending products"
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((pageItems, pIdx) => (
              <div
                key={pIdx}
                className="w-full flex-shrink-0 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4"
              >
                {pageItems.map((item, iIdx) => {
                  const isLightSurface =
                    item.category === 'socks' ||
                    item.id === 'sk-insole-01' ||
                    item.id.startsWith('sk-zipboot-');
                  return (
                    <div
                      key={`${pIdx}-${item.id}-${iIdx}`}
                      onClick={() => onOpenQuickView?.(item)}
                      className="rounded-2xl border border-white/10 bg-[#0e0e14]/95 hover:border-[#d4af37]/50 p-2.5 sm:p-3 cursor-pointer group transition-all duration-300 flex flex-col justify-between"
                    >
                      <div
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden mb-2.5 flex items-center justify-center ${
                          isLightSurface ? 'bg-[#f4f4f6]' : 'bg-[#09090d]'
                        }`}
                      >
                        <img
                          src={item.images.hero}
                          alt={item.name}
                          loading="eager"
                          decoding="async"
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                            isLightSurface ? 'object-contain p-1.5' : 'object-cover'
                          }`}
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-black/75 text-amber-300 border border-white/10">
                          {item.category === 'shoe-care'
                            ? 'Care'
                            : item.category === 'socks'
                            ? 'Socks'
                            : 'Trending'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-xs sm:text-sm font-serif font-medium text-zinc-100 group-hover:text-amber-300 transition-colors truncate">
                          {item.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm font-semibold text-[#d4af37]">
                            {formatPrice(item.price)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[10px] text-zinc-400 group-hover:text-white transition-colors">
                            <span>View</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

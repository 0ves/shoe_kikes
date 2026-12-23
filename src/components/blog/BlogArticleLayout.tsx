import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Sparkles, Phone } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useCurrency } from '../../context/CurrencyContext';
import { PRODUCTS } from '../../data/products';

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: Array<{ label: string; detail: string }>;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogArticleLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  publishedDate: string;
  readTime: string;
  author: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  sections: BlogSection[];
  faqs: BlogFaqItem[];
  recommendedProductIds: string[];
  relatedPost: {
    title: string;
    description: string;
    path: string;
  };
}

export const BlogArticleLayout: React.FC<BlogArticleLayoutProps> = ({
  badge,
  title,
  subtitle,
  publishedDate,
  readTime,
  author,
  heroImage,
  heroImageAlt,
  heroCaption,
  sections,
  faqs,
  recommendedProductIds,
  relatedPost
}) => {
  const { isDark } = useTheme();
  const { formatPrice } = useCurrency();

  const recommendedProducts = recommendedProductIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article
      className={`min-h-screen pt-28 pb-20 transition-colors duration-500 ${
        isDark ? 'bg-[#08080a] text-zinc-100' : 'bg-[#fafafa] text-zinc-900'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
          <Link to="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-amber-400 transition-colors">
            Atelier Journal
          </Link>
          <span>/</span>
          <span className={isDark ? 'text-zinc-300' : 'text-zinc-700'}>{badge}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-5 mb-10">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono uppercase tracking-[0.2em] ${
              isDark
                ? 'bg-[#181610] border-[#d4af37]/30 text-[#e8caa4]'
                : 'bg-red-50 border-red-200 text-red-600 font-bold'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight leading-tight">
            {title}
          </h1>

          <p
            className={`text-sm sm:text-lg leading-relaxed ${
              isDark ? 'text-zinc-300 font-light' : 'text-zinc-700'
            }`}
          >
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-500 border-t border-white/10">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <time dateTime={publishedDate}>{publishedDate}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{readTime}</span>
            </span>
            <span>By {author}</span>
          </div>
        </header>

        {/* Hero Visual */}
        <figure className="mb-12 rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={heroImage}
              alt={heroImageAlt}
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
          <figcaption className="px-5 py-3 text-[11px] font-mono text-zinc-400 bg-[#0d0d12] border-t border-white/5">
            {heroCaption}
          </figcaption>
        </figure>

        {/* Quick Table of Contents */}
        <div
          className={`mb-12 p-5 sm:p-6 rounded-2xl border ${
            isDark ? 'bg-[#0e0e14] border-white/10' : 'bg-white border-zinc-200 shadow-sm'
          }`}
        >
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold mb-3">
            In This Guide
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            {sections.map((section, idx) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={`hover:text-amber-400 transition-colors flex items-baseline gap-2 ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  <span className="font-mono text-[11px] text-amber-400">0{idx + 1}.</span>
                  <span>{section.heading}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Main Editorial Sections */}
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif font-medium tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-zinc-300 font-light' : 'text-zinc-700'
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'bg-[#0d0d13] border-white/10 text-zinc-300' : 'bg-white border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <strong className={isDark ? 'text-white' : 'text-zinc-900'}>{bullet.label}: </strong>
                      <span>{bullet.detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Recommended Products from the Atelier */}
        {recommendedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-white/10 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400">
                  Featured Atelier Picks
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-medium mt-1">
                  Shop Pieces Mentioned in This Guide
                </h2>
              </div>
              <Link
                to="/collection"
                className="text-xs font-mono uppercase tracking-wider text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {recommendedProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className={`rounded-2xl border p-4 transition-all group ${
                    isDark
                      ? 'bg-[#0d0d12] border-white/10 hover:border-amber-400/40'
                      : 'bg-white border-zinc-200 hover:shadow-lg'
                  }`}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black/50 mb-3 flex items-center justify-center p-2">
                    <img
                      src={product.images.hero}
                      alt={`${product.name} — The Shoe Kicks Camp Pune`}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">{product.serialNumber}</div>
                  <h3 className="font-serif text-sm font-medium mt-0.5 line-clamp-1">{product.name}</h3>
                  <div className="text-xs font-serif font-bold text-gold-gradient mt-1">
                    {formatPrice(product.price)}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {faqs.length > 0 && (
          <section className="mt-16 pt-12 border-t border-white/10 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-serif font-medium">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border space-y-2 ${
                    isDark ? 'bg-[#0d0d13] border-white/10' : 'bg-white border-zinc-200'
                  }`}
                >
                  <h3 className="font-serif text-base sm:text-lg font-medium">{faq.question}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cross-Link to Next Blog Guide & Store CTA */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to={relatedPost.path}
            className={`p-6 rounded-3xl border transition-all group flex flex-col justify-between ${
              isDark
                ? 'bg-[#0d0d14] border-white/10 hover:border-amber-400/40'
                : 'bg-white border-zinc-200 hover:shadow-lg'
            }`}
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                Continue Reading
              </span>
              <h3 className="font-serif text-xl font-medium group-hover:text-amber-400 transition-colors">
                {relatedPost.title}
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {relatedPost.description}
              </p>
            </div>
            <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-mono text-amber-400">
              <span>Read Next Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <div
            className={`p-6 rounded-3xl border flex flex-col justify-between ${
              isDark
                ? 'bg-gradient-to-br from-[#12100a] to-[#0a0a0d] border-[#d4af37]/30'
                : 'bg-zinc-900 text-white border-zinc-800'
            }`}
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-amber-400">
                <Sparkles className="w-3 h-3" />
                <span>Camp, Pune • 9:00 AM – 10:00 PM</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-white">
                Experience Personal Fitting in Camp, Pune
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Visit our salon for Standard (D) and Wide (EE) anatomical trials or consult our concierge directly.
              </p>
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/collection"
                className="px-5 py-2.5 rounded-full bg-gold-gradient text-black font-semibold text-xs uppercase tracking-wider"
              >
                Shop Collection
              </Link>
              <a
                href="tel:+917350051590"
                className="px-4 py-2.5 rounded-full border border-white/20 text-white text-xs font-mono inline-flex items-center gap-1.5 hover:bg-white/10"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>+91 73500 51590</span>
              </a>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Footwear & Care Products</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

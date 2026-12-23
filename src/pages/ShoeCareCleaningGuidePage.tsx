import React from 'react';
import { useSeo } from '../hooks/useSeo';
import { BlogArticleLayout, type BlogFaqItem, type BlogSection } from '../components/blog/BlogArticleLayout';

const SECTIONS: BlogSection[] = [
  {
    id: 'why-water-damages-footwear',
    heading: 'Why Soaking Shoes in Water Destroys Suede, Nubuck & Boxcalf Leather',
    paragraphs: [
      'Submerging sneakers or dress shoes in soap buckets strips essential natural oils from leather fibers, stiffens suede nap into matted patches, and weakens heel-counter adhesives. Worse, trapped tap-water minerals leave chalky white salt rings once white canvas or suede dries.',
      'Modern self-foaming dry surfactants lift road grease, brake dust, and coffee stains cleanly at the surface using aerated micro-foam—requiring zero basin soaking or harsh detergent scrubbing.'
    ],
    bullets: [
      {
        label: 'Suede & Nubuck Safe',
        detail: 'Dense foam stays suspended on top of delicate velvet nap so fibers dry fluffy rather than water-logged.'
      },
      {
        label: 'Patent & Full-Grain Calfskin',
        detail: 'pH-neutral cleansers lift grime without dulling mirror glazes or drying out aniline patina dyes.'
      },
      {
        label: 'White Sneakers & Midsoles',
        detail: 'Dissolves yellowing oxidation along Margom rubber cupsoles and breathable knit uppers in minutes.'
      }
    ]
  },
  {
    id: 'five-step-foaming-routine',
    heading: '5-Step Cobbler Cleaning Method with The Shoe Kicks 150ml Foaming Cleaner',
    paragraphs: [
      'Our Camp, Pune master cobblers follow a clean five-step sequence printed directly on every 150ml Foaming Shoe Cleaner bottle (₹599) so you can refresh any pair in under five minutes at home or before travel.'
    ],
    bullets: [
      {
        label: 'Step 1 — Remove Laces & Insert Shoe Trees',
        detail: 'Take out laces so eyelets and tongue pleats stay accessible without crease collapse.'
      },
      {
        label: 'Step 2 — Pump Self-Foaming Cleaner Directly',
        detail: 'Dispense 1–2 pumps of aerated foam onto the soiled upper or brush bristles—no water bowl needed.'
      },
      {
        label: 'Step 3 — Brush in Gentle Circular Motions',
        detail: 'Use a soft horsehair brush on suede/boxcalf or medium bristles on rubber midsoles to lift suspended dirt.'
      },
      {
        label: 'Step 4 — Wipe Excess Clean with Microfiber',
        detail: 'Blot and wipe away lifted foam immediately with a dry, lint-free microfiber cloth.'
      },
      {
        label: 'Step 5 — Air Dry & Repeat on Stubborn Marks',
        detail: 'Let dry naturally away from direct sunlight or hairdryers; repeat spot treatment on stubborn cuff scuffs.'
      }
    ]
  },
  {
    id: 'material-specific-tips',
    heading: 'Material Guide: Suede Chelsea Boots, Knit Sneakers & Ribbed Crew Socks',
    paragraphs: [
      'On hydrophobic suede boots such as The Tuscan Suede Chelsea (₹7,499), always brush in a single direction after drying to restore uniform nap texture. For Italian Vitello nappa sneakers (₹4,499), wiping immediately preserves the crisp matte-satin sheen.',
      'Between wears, pairing leather shoes with breathable 200-needle combed-cotton crew socks (₹299) absorbs daily perspiration before moisture migrates into the calfskin lining—cutting odor and extending insole hygiene.'
    ]
  }
];

const FAQS: BlogFaqItem[] = [
  {
    question: 'Is The Shoe Kicks Foaming Shoe Cleaner safe for suede and nubuck shoes?',
    answer:
      'Yes. The pH-neutral self-foaming surfactant formula is engineered specifically to clean suede, nubuck, patent leather, boxcalf, synthetics, and canvas without water soaking.'
  },
  {
    question: 'How many pairs can one 150ml Foaming Shoe Cleaner bottle clean?',
    answer:
      'One 150ml aerated pump bottle (₹599) typically delivers 30 to 40 full pair cleanings depending on shoe size and soil level.'
  },
  {
    question: 'Where can I buy the Foaming Shoe Cleaner or get care advice in Pune?',
    answer:
      'Order online with instant Razorpay UPI/card checkout or visit our Camp, Pune atelier daily between 9:00 AM and 10:00 PM (+91 73500 51590).'
  }
];

export const ShoeCareCleaningGuidePage: React.FC = () => {
  const canonicalUrl = 'https://theshoekicks.com/blog/how-to-clean-suede-leather-sneakers-foaming-cleaner';

  useSeo({
    title: 'How to Clean Suede, Leather & Sneakers Without Water | The Shoe Kicks Care Guide',
    description:
      'Step-by-step 5-minute foaming shoe cleaner guide for suede Chelsea boots, French boxcalf oxfords, and white leather sneakers. Shop 150ml cleaner at ₹599 in India.',
    canonical: canonicalUrl,
    ogType: 'article',
    ogImage: 'https://theshoekicks.com/images/cleaner/cleaner-lifestyle-kit.webp',
    ogImageAlt: 'The Shoe Kicks Foaming Shoe Cleaner 150ml with Brush and Microfiber Cloth',
    keywords:
      'how to clean suede shoes India, foaming shoe cleaner 150ml, clean white sneakers without water, leather shoe care Pune, The Shoe Kicks cleaner guide',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: 'How to Clean Suede, Boxcalf Leather & White Sneakers Without Water Damage',
        description:
          'Cobbler-tested 5-step self-foaming dry clean method for suede, nubuck, leather, patent, and canvas footwear.',
        image: ['https://theshoekicks.com/images/cleaner/cleaner-lifestyle-kit.webp'],
        datePublished: '2026-12-21',
        dateModified: '2026-12-23',
        author: {
          '@type': 'Organization',
          name: 'The Shoe Kicks Atelier'
        },
        publisher: {
          '@type': 'Organization',
          name: 'The Shoe Kicks',
          logo: {
            '@type': 'ImageObject',
            url: 'https://theshoekicks.com/favicon.svg'
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://theshoekicks.com/' },
          { '@type': 'ListItem', position: 2, name: 'Shoe Care', item: 'https://theshoekicks.com/collection?cat=shoe-care' },
          { '@type': 'ListItem', position: 3, name: 'Foaming Shoe Care Guide', item: canonicalUrl }
        ]
      }
    ]
  });

  return (
    <BlogArticleLayout
      badge="SHOE CARE JOURNAL"
      title="How to Clean Suede, Leather & White Sneakers Without Water Damage"
      subtitle="The cobbler-approved 5-minute aerated foam method for suede Chelsea boots, Vitello leather sneakers, and hand-glazed Oxfords."
      publishedDate="2026-12-21"
      readTime="4 min read"
      author="The Shoe Kicks Care Lab"
      heroImage="/images/cleaner/cleaner-lifestyle-kit.webp"
      heroImageAlt="The Shoe Kicks 150ml Foaming Shoe Cleaner with horsehair brush and microfiber cloth"
      heroCaption="Official The Shoe Kicks 150ml Self-Foaming Shoe Cleaner (₹599) — safe across suede, nubuck, leather & canvas."
      sections={SECTIONS}
      faqs={FAQS}
      recommendedProductIds={['sk-cleaner-150', 'sk-chelsea-02', 'sk-socks-antisocial-white']}
      relatedPost={{
        title: 'Goodyear Welted vs. Cemented Shoes: Complete Fit Guide for Indian Feet',
        description:
          'Discover why 360° stitched welts and anatomical D & EE lasts outlast cemented shoes in the ₹4,499–₹9,999 range.',
        path: '/blog/goodyear-welted-leather-shoes-guide-pune'
      }}
    />
  );
};

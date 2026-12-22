export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string; // unsplash id
  body: string[];
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=800&q=75`;

export const articles: Article[] = [
  {
    slug: "fewer-better-clothes",
    category: "Philosophy",
    title: "The Case for Fewer, Better Clothes",
    excerpt:
      "Why a smaller wardrobe of considered pieces beats a closet full of things you never wear.",
    date: "March 2026",
    readTime: "4 min read",
    image: "1507680434567-5739c80be1ac",
    body: [
      "The average wardrobe is bigger than it has ever been — and somehow we still feel like we have nothing to wear. The problem isn't quantity. It's conviction.",
      "A smaller, more considered wardrobe does something counterintuitive: it makes getting dressed easier. When every piece earns its place — fits well, goes with everything, and is made to last — choice stops being a chore.",
      "At ARVÉN we design for that kind of wardrobe. Pieces that layer, pieces that endure, and pieces you reach for without thinking. Buy less, wear more, keep it longer.",
    ],
  },
  {
    slug: "build-a-capsule-wardrobe",
    category: "Style",
    title: "How to Build a Capsule Wardrobe",
    excerpt: "A simple framework for a wardrobe that works harder, in fewer pieces.",
    date: "February 2026",
    readTime: "6 min read",
    image: "1485968579580-b6d095142e6e",
    body: [
      "Start with a palette. Choose two or three neutrals that flatter you and work together — think ivory, charcoal, and olive. Almost everything you own should sit inside it.",
      "Then build in layers: a few excellent tees, a shirt or two, knitwear for warmth, one great pair of trousers, and a jacket that ties it together. Add denim for the weekend.",
      "The test for any new piece is simple: can you wear it three ways with things you already own? If not, put it back. A capsule isn't about restriction — it's about everything finally working together.",
    ],
  },
  {
    slug: "caring-for-knitwear",
    category: "Care",
    title: "Caring for Your Knitwear",
    excerpt: "Treat merino and lambswool right and it will last for years. Here's how.",
    date: "January 2026",
    readTime: "3 min read",
    image: "1434389677669-e08b4cac3105",
    body: [
      "Good knitwear doesn't need washing as often as you think. Air it out between wears and spot-clean when you can — over-washing is what wears a sweater down.",
      "When you do wash, use cold water and a wool-safe detergent. Lay flat to dry, never hang — the weight of water will stretch the shoulders out of shape.",
      "To store, fold rather than hang, and keep cedar nearby to deter moths. Treated well, a merino sweater will outlast almost everything else you own.",
    ],
  },
  {
    slug: "behind-the-fabric-merino",
    category: "Craft",
    title: "Behind the Fabric: Merino Wool",
    excerpt: "Breathable in summer, warm in winter, and naturally odour-resistant. Meet our favourite fibre.",
    date: "December 2025",
    readTime: "5 min read",
    image: "1576871337622-98d48d1cf531",
    body: [
      "Merino is the quiet overachiever of the fabric world. Its fibres are far finer than regular wool, which is what makes it soft against the skin rather than scratchy.",
      "It regulates temperature naturally — trapping warmth when it's cold and wicking moisture when it's warm — so a single merino layer works across seasons.",
      "It's also naturally odour-resistant and renewable. We source traceable, responsibly farmed merino for our knitwear because it simply performs better, for longer.",
    ],
  },
];

export const articleImage = u;

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

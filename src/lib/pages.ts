export type InfoSection = { heading: string; body: string[] };

export type InfoPage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
  contact?: boolean;
};

export const infoPages: InfoPage[] = [
  {
    slug: "about",
    eyebrow: "Our Story",
    title: "About ARVÉN",
    intro:
      "ARVÉN is a contemporary clothing label for men and women — modern style, everyday comfort and timeless design at an accessible premium.",
    sections: [
      {
        heading: "Why we exist",
        body: [
          "We started ARVÉN with a simple belief: great clothing shouldn't be complicated, disposable, or out of reach. Too much of fashion is built to be replaced. We wanted to build the opposite — considered pieces designed to be worn, washed, and loved for years.",
          "Every garment is designed in-house, refined through fit after fit, and made from materials we're proud to put our name on.",
        ],
      },
      {
        heading: "What we stand for",
        body: [
          "Understated over loud. Quality over quantity. Timeless over trend. We make the kind of pieces that quietly become your favourites — the ones you reach for without thinking.",
          "Modern, refined, versatile, timeless, understated, inclusive. That's the brief we hold ourselves to with every collection.",
        ],
      },
    ],
  },
  {
    slug: "sustainability",
    eyebrow: "Responsibility",
    title: "Sustainability",
    intro:
      "Doing right by people and the planet isn't a campaign for us — it's built into how we make everything.",
    sections: [
      {
        heading: "Responsible materials",
        body: [
          "We prioritise OEKO-TEX® certified and responsibly sourced fabrics — organic cotton, traceable merino, and lower-impact blends. We're working toward 100% preferred materials across the collection.",
        ],
      },
      {
        heading: "Made to last",
        body: [
          "The most sustainable garment is the one you keep. We over-engineer the details that make clothing last — reinforced seams, quality trims, and fabrics that age well — so you buy less, more often.",
        ],
      },
      {
        heading: "Lower-impact delivery",
        body: [
          "Orders ship in recyclable, plastic-free packaging, and we offset the carbon on every delivery.",
        ],
      },
    ],
  },
  {
    slug: "careers",
    eyebrow: "Join Us",
    title: "Careers at ARVÉN",
    intro:
      "We're a small, obsessive team building a brand we're proud of. If that sounds like you, we'd love to talk.",
    sections: [
      {
        heading: "How we work",
        body: [
          "We value craft, ownership, and taste. We keep teams small, feedback honest, and the bar high. Everyone here touches the product and the customer.",
        ],
      },
      {
        heading: "Open roles",
        body: [
          "We don't have any open positions right now — but we're always glad to meet talented designers, developers, and merchandisers. Send your portfolio and a note to careers@arven.example and we'll keep you in mind.",
        ],
      },
    ],
  },
  {
    slug: "shipping",
    eyebrow: "Help",
    title: "Shipping",
    intro: "Fast, tracked delivery — complimentary on orders over $150.",
    sections: [
      {
        heading: "Options & timing",
        body: [
          "Standard shipping (5–7 business days) is free on every order. Express shipping (2 business days) is complimentary over $150, and $9.99 otherwise.",
          "Orders placed before 2pm local time ship the same business day. You'll receive tracking by email as soon as your order leaves our warehouse.",
        ],
      },
      {
        heading: "Where we ship",
        body: [
          "We currently ship across the United States, with international delivery rolling out soon. Duties and taxes, where applicable, are calculated at checkout.",
        ],
      },
    ],
  },
  {
    slug: "returns",
    eyebrow: "Help",
    title: "Returns & Exchanges",
    intro: "Changed your mind? Returns and exchanges are free for 30 days.",
    sections: [
      {
        heading: "Our promise",
        body: [
          "If something isn't right, you have 30 days from delivery to return or exchange it — free of charge. Items should be unworn, unwashed, and with tags attached.",
        ],
      },
      {
        heading: "How to return",
        body: [
          "Start a return from your order confirmation email, print the prepaid label, and drop it at any carrier location. Refunds are issued to your original payment method within 5 business days of us receiving the item.",
        ],
      },
    ],
  },
  {
    slug: "contact",
    eyebrow: "Help",
    title: "Contact Us",
    intro: "Questions about an order, a fit, or a fabric? Our team is here to help.",
    sections: [
      {
        heading: "Customer care",
        body: [
          "Email us at help@arven.example — we reply within one business day. For press and partnerships, reach us at hello@arven.example.",
        ],
      },
    ],
    contact: true,
  },
  {
    slug: "privacy",
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: "How we collect, use, and protect your information.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "We collect the information you provide at checkout and account creation — name, contact details, and shipping address — and basic analytics about how our site is used. We never sell your personal data.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "Your information is used to process orders, provide support, and (with your consent) send you updates about new arrivals and offers. You can opt out of marketing at any time.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can request access to, correction of, or deletion of your personal data by contacting help@arven.example.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro: "The terms that govern your use of ARVÉN.",
    sections: [
      {
        heading: "Using our site",
        body: [
          "By browsing or purchasing from ARVÉN, you agree to use the site lawfully and not to misuse our content, which is protected by copyright and remains our property.",
        ],
      },
      {
        heading: "Orders & pricing",
        body: [
          "All orders are subject to availability and acceptance. We reserve the right to correct pricing errors and to decline or cancel orders in rare cases. Prices include applicable taxes where shown.",
        ],
      },
      {
        heading: "This is a demo",
        body: [
          "ARVÉN is a portfolio project. No real products are sold and no payments are processed.",
        ],
      },
    ],
  },
];

export function getInfoPage(slug: string) {
  return infoPages.find((p) => p.slug === slug);
}

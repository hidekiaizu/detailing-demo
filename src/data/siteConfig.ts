import heroImage from "../assets/prism-hero.png";

// Client-editable demo settings. Swap these values when pitching a specific detailing business.
export const siteConfig = {
  businessName: "PRISM Detailing Studio",
  logoText: "PRISM",
  serviceArea: "New Jersey / New York Metro Area",
  phone: "(201) 555-0148",
  email: "studio@prismdetail.demo",
  instagram: "@prism.detailing",
  bookingLink: "#quote",
  accentColor: "#c8a96b",
  heroTagline: "Artfully Detailed. Obsessively Perfected.",
  heroSubheadline:
    "Premium detailing, paint correction, and ceramic protection for vehicles that deserve more than a basic wash.",
  googleRating: "4.9",
  reviewCount: "186",
  customerVehicleBrands: ["Porsche", "BMW", "Mercedes-Benz", "Tesla", "Audi", "Lexus"],
  painPoints: [
    "Outdated websites make premium work feel ordinary.",
    "Hidden pricing slows down serious buyers.",
    "Weak proof leaves owners comparing only on price.",
  ],
  trustIndicators: [
    "Ceramic coating specialists",
    "Paint correction experts",
    "4.9-star local rating",
    "Fully insured studio",
  ],
  heroImage,
  // Replace these image class names with imported client photos when available.
  imagePlaceholders: {
    swirl: "asset-swirl",
    interior: "asset-interior",
    beading: "asset-beading",
    wheel: "asset-wheel",
    studio: "asset-studio",
  },
  services: [
    {
      title: "Ceramic Coating",
      description: "Long-term gloss, chemical resistance, and hydrophobic protection for paint that needs to stay cleaner longer.",
      ideal: "Luxury owners, leased vehicles, and new car protection",
      price: "From $899",
      // Optional: import a client photo above and set image: importedPhoto.
      imageClass: "asset-beading",
    },
    {
      title: "Paint Correction",
      description: "Measured machine polishing to remove swirls, haze, oxidation, and wash marks before protection is applied.",
      ideal: "Dark paint, sports cars, resale prep, show gloss",
      price: "From $650",
      // Optional: import a client photo above and set image: importedPhoto.
      imageClass: "asset-swirl",
    },
    {
      title: "Interior Restoration",
      description: "Steam, extraction, leather care, trim detailing, and odor reset for cabins that need a full refresh.",
      ideal: "Daily drivers, family vehicles, and resale preparation",
      price: "From $325",
      // Optional: import a client photo above and set image: importedPhoto.
      imageClass: "asset-interior",
    },
    {
      title: "Maintenance Detail",
      description: "Routine hand care for protected vehicles, finished with safe wash methods and high-gloss toppers.",
      ideal: "Coated vehicles and owners who want a consistent studio finish",
      price: "From $175",
      // Optional: import a client photo above and set image: importedPhoto.
      imageClass: "asset-studio",
    },
  ],
  packages: [
    {
      name: "Essential Detail",
      price: "From $275",
      bestFor: "Best for daily drivers",
      time: "3-5 hours",
      bullets: ["Foam pre-wash and hand wash", "Interior vacuum and wipe-down", "Wheel and tire reset", "Gloss sealant finish"],
    },
    {
      name: "Correction + Gloss",
      price: "From $950",
      bestFor: "Most Requested",
      time: "1-2 days",
      bullets: ["Paint decontamination", "One-step machine correction", "Deep gloss enhancement", "6-month ceramic sealant"],
      featured: true,
    },
    {
      name: "Signature Ceramic Protection",
      price: "From $1,650",
      bestFor: "Best for long-term protection",
      time: "2-3 days",
      bullets: ["Multi-stage paint correction", "Professional ceramic coating", "Glass and wheel coating options", "Maintenance care plan"],
    },
  ],
  beforeAfter: [
    {
      title: "Swirl removal",
      copy: "Dark paint revived with controlled correction and inspection lighting.",
      // Optional: set beforeImage and afterImage to imported client photos.
      beforeClass: "before-swirl",
      afterClass: "after-swirl",
    },
    {
      title: "Interior deep clean",
      copy: "Daily-driver cabins reset with steam, extraction, and material-specific care.",
      // Optional: set beforeImage and afterImage to imported client photos.
      beforeClass: "before-interior",
      afterClass: "after-interior",
    },
    {
      title: "Ceramic water beading",
      copy: "Protected paint that sheds water and keeps gloss visible between washes.",
      // Optional: set beforeImage and afterImage to imported client photos.
      beforeClass: "before-beading",
      afterClass: "after-beading",
    },
  ],
  process: [
    { step: "01", title: "Inspect", copy: "Paint, trim, wheels, and interior surfaces are documented before the recommendation is made." },
    { step: "02", title: "Decontaminate", copy: "Bonded contaminants are removed so polishing and protection can bond correctly." },
    { step: "03", title: "Correct", copy: "Machine polishing is selected by paint condition, clear-coat response, and desired finish." },
    { step: "04", title: "Protect", copy: "Sealants or coatings are applied in controlled conditions for durable gloss and easier maintenance." },
    { step: "05", title: "Maintain", copy: "Simple aftercare keeps the finish looking intentional, not just freshly washed." },
  ],
  testimonials: [
    {
      quote: "The car looked better than the day I picked it up. The quote was clear, the timing was accurate, and the gloss is unreal.",
      name: "Marcus R.",
      vehicle: "Porsche 911",
    },
    {
      quote: "I was preparing my lease return and expected a basic clean. PRISM corrected issues I thought were permanent.",
      name: "Dana L.",
      vehicle: "BMW X5",
    },
    {
      quote: "The website made the service levels easy to understand before I called. The actual studio experience matched it.",
      name: "Evan S.",
      vehicle: "Tesla Model S",
    },
  ],
  faqs: [
    {
      question: "How long does ceramic coating last?",
      answer: "Professional coatings commonly last one to five years depending on the coating selected, prep quality, mileage, storage, and maintenance habits.",
    },
    {
      question: "Do I need paint correction before coating?",
      answer: "Usually, yes. Coating locks in the surface condition, so correction helps remove swirls and haze before long-term protection is applied.",
    },
    {
      question: "How long does a full detail take?",
      answer: "Most interior and exterior details take half a day to a full day. Correction and coating packages often require one to three days.",
    },
    {
      question: "Can you detail daily drivers?",
      answer: "Yes. The packages are designed for everything from daily commuters to high-end weekend cars and resale preparation.",
    },
    {
      question: "Do you offer mobile detailing or studio appointments?",
      answer: "This demo is set up for appointment-only studio service, but the copy can be changed for mobile or hybrid detailing businesses.",
    },
    {
      question: "How do I get a quote?",
      answer: "Send the vehicle, service interest, and a few notes through the quote form. The studio can follow up with the right package recommendation.",
    },
  ],
};

export type SiteConfig = typeof siteConfig;

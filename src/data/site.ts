export const SITE = {
  name: "Classic Maya Adventure Tours",
  shortName: "CMATours",
  tagline: "Private Family-Guided Inland Belize Adventures — Priced Like Regular Tours",
  domain: "https://www.toursinsanignacio.com",
  email: "bookings@toursinsanignacio.com",
  fallbackEmail: "cmatours.bz@gmail.com",
  phoneDisplay: "+501 673-8687",
  phoneHref: "tel:+5016738687",
  whatsappNumber: "5016738687",
  address: {
    street: "#87 George Price Highway",
    city: "Santa Elena",
    district: "Cayo District",
    country: "Belize",
    full: "#87 George Price Highway, Santa Elena, Cayo, Belize",
    lat: 17.1588,
    lng: -89.0696,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Classic+Maya+Adventure+Tours+87+George+Price+Highway+Santa+Elena+Belize",
  },
  hours: {
    office: "Mon–Sat: 8:00 AM – 5:00 PM (CST)",
    reservations: "Daily: 7:00 AM – 9:00 PM (WhatsApp & Email)",
  },
  foundedYear: 2019,
  promoCode: "DIRECTBELIZE",
  promoSavings: "$25–$50",
  socials: {
    tripadvisor: "https://www.tripadvisor.com/",
    instagram: "https://www.instagram.com/cmatours.bz/",
    facebook: "https://www.facebook.com/CMAToursBelize/",
    tiktok: "https://www.tiktok.com/@cmatours.bz",
  },
  // ---------------------------------------------------------------------------
  // 2-MINUTE OWNER CONTROLS: Paste your live payment & form keys below
  // ---------------------------------------------------------------------------
  integrations: {
    // Paste your default direct card payment link (e.g., Stripe Payment Link, Fygaro, WiPay, PayPal, or Belize Bank link).
    // Individual tours in src/data/tours.ts can also define their own per-tour cardPaymentUrl.
    defaultCardPaymentUrl: "",
    // Optional: Paste a free Web3Forms access key (https://web3forms.com) or Formspree endpoint to receive instant background email leads.
    web3formsAccessKey: "",
    formspreeEndpoint: "",
    // Optional: Paste your Google Business Profile direct "Ask for Reviews" URL once updated to #87 George Price Highway.
    googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=Classic+Maya+Adventure+Tours+Santa+Elena+Belize",
  },
  policies: {
    deposit: "Pay in full or lock your dates with a 30% direct card deposit.",
    standardCancel: "Free cancellation or rescheduling up to 48 hours before departure (72 hours for Tikal border logistics).",
    atmCancel: "ATM Cave requires advance pre-booking and carries a 50% refund upon cancellation because certified ATM cave guides and permits are paid upfront once reserved.",
    weatherGuarantee: "100% Weather & River-Closure Guarantee: If Belize's Institute of Archaeology closes a cave due to high water, you choose a free reschedule, tour swap, or full refund.",
    privateRule: "Every CMATours inland excursion is 100% private (your own AC vehicle and local guide) — except ATM Cave, where round-trip transportation is 100% private and you join a small pre-booked cave group capped at 6 guests at the trailhead per park regulations.",
  },
} as const;

export const FOUNDERS = [
  {
    name: "Damian Ixtecoc",
    role: "Co-Founder & Lead Archaeology & Caving Guide",
    image: "/images/damian-ixtecoc-guide.webp",
    specialty: "ATM Cave, Caracol, Crystal Cave & Ancient Maya History",
    bio: "Born and raised in the Cayo District, Damian brings ancient Maya cities and sacred caves to life with deep archaeological insight, steady safety leadership, and warmth that families and adventure travelers rave about.",
  },
  {
    name: "Agusto Ixtecoc",
    role: "Co-Founder & Wildlife, Birding & Ruins Guide",
    image: "/images/agusto-ixtecoc-guide.webp",
    specialty: "Birding, Caracol, Xunantunich & Rainforest Ecology",
    bio: "Known for spotting toucans, howler monkeys, and medicinal jungle plants before anyone else sees them, Agusto blends deep Mayan heritage with an easygoing, unhurried private-tour pace.",
  },
  {
    name: "Wilton Ixtecoc",
    role: "Co-Founder, Trip Concierge & Licensed Guide",
    image: "/images/wilton-ixtecoc-guide.webp",
    specialty: "Custom Mainland Itineraries, Transfers & Direct Guest Care",
    bio: "The first friendly voice you'll reach on WhatsApp or email—and often your guide on the trail too. Wilton coordinates BZE airport pickups, multi-day Cayo itineraries, and direct card bookings personally.",
  },
];

export const VERIFIED_REVIEWS = [
  {
    author: "Cynthia",
    source: "Verified Guest · Full-Week Cayo Trip",
    rating: 5,
    tour: "Multi-Day Private Tours from San Ignacio",
    quote: "My husband and I spent a full week in San Ignacio doing private day trips with Damian at Classic Maya Adventure Tours. Every single day felt seamless, unhurried, and deeply personal.",
  },
  {
    author: "Mike R.",
    source: "TripAdvisor · 5-Star Review",
    rating: 5,
    tour: "Private Caracol Maya Ruins Tour",
    quote: "I spoke with CMATours directly and Wilton was extremely helpful in picking out the perfect day for us. We toured Caracol with Damian—he was professional, knowledgeable, and we had a fabulous day!",
  },
  {
    author: "GridGuy",
    source: "TripAdvisor · 5-Star Review",
    rating: 5,
    tour: "Private Inland Belize Adventure",
    quote: "Took this tour with CMATours and I am so glad I did. The whole day was very professional—picked up right on time in a spotless 4Runner with lunch and cold drinks already onboard.",
  },
  {
    author: "Compass Family (4 Guests)",
    source: "Peek · 5-Star Family Review",
    rating: 5,
    tour: "Mayan Underworld Cave Tubing",
    quote: "My family of 4 (kids ages 6 & 9) had an incredible tour exploring the Mayan Underworld. Damian was wonderful with the kids and so knowledgeable about the geology, flora, and fauna.",
  },
  {
    author: "Bruce H.",
    source: "TripAdvisor · 5-Star Review",
    rating: 5,
    tour: "Caracol & Barton Creek Cave",
    quote: "Agusto and his brother Damian were very friendly and knowledgeable guides. Agusto took us to Caracol Maya ruins, and Damian guided us to Barton Creek Cave via a traditional Mennonite village.",
  },
  {
    author: "Colin M.",
    source: "TripAdvisor · 5-Star Review",
    rating: 5,
    tour: "Private San Ignacio Cultural & Jungle Tours",
    quote: "Guides are amazing, tours are first class, and their knowledge of Belizean culture, jungle traditions, wildlife, and history is exceptional. 100% recommend booking directly with this family team.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

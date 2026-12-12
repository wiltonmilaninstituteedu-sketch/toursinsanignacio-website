export const SITE = {
  name: "Classic Maya Adventure Tours",
  shortName: "CMATours",
  tagline: "Private Family-Guided Belize Tours from San Ignacio — Priced Like Regular Group Tours",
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
    office: "Mon–Sat: 8:00 AM – 5:00 PM (Belize / Central Time)",
    reservations: "Daily: 7:00 AM – 9:00 PM (Fast WhatsApp & Email Replies)",
  },
  foundedYear: 2019,
  yearsExperience: "15+",
  tripAdvisorRating: "5.0",
  promoCode: "DIRECTBELIZE",
  promoSavings: "an Exclusive Direct Discount",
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
    defaultCardPaymentUrl: "",
    web3formsAccessKey: "",
    formspreeEndpoint: "",
    googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=Classic+Maya+Adventure+Tours+Santa+Elena+Belize",
  },
  universalInclusions: [
    "All national park & Mayan ruins entrance fees included",
    "Authentic, freshly prepared Belizean lunch included on every tour",
    "Ice-cold bottled water provided throughout the day",
    "All caving helmets, headlamps & safety gear included",
    "Clean, fresh towels included for every river, cave, or waterfall stop",
  ],
  policies: {
    deposit: "Pay in full or reserve your dates with a 30% secure card deposit in USD.",
    standardCancel: "Free cancellation or rescheduling up to 48 hours before your tour (72 hours for Tikal cross-border trips).",
    atmCancel: "ATM Cave requires advance pre-booking and carries a 50% refund upon cancellation, as certified ATM cave guides and daily permits are paid upfront once reserved.",
    weatherGuarantee: "100% Weather & Cave-Closure Guarantee: If Belize's Institute of Archaeology closes a cave for high water, you choose a free reschedule, tour swap, or full refund.",
    privateRule: "Every CMATours excursion is 100% private (your own air-conditioned vehicle and dedicated licensed local guide) — except ATM Cave, where your round-trip hotel transportation stays 100% private and you join a small pre-booked cave group capped at 6 guests at the trailhead per park regulations.",
  },
} as const;

export const FOUNDERS = [
  {
    name: "Damian Ixtecoc",
    role: "Co-Founder & Lead Archaeology & Caving Guide",
    image: "/images/damian-ixtecoc-guide.webp",
    specialty: "Caracol, Barton Creek, Cave Tubing, Crystal Cave & Maya History",
    bio: "Born and raised in Cayo with over 15 years in Belize tourism, Damian brings ancient Maya cities and sacred caves to life with deep archaeological insight, warm family hospitality, and steady safety leadership.",
  },
  {
    name: "Agusto Ixtecoc",
    role: "Co-Founder & Birding, Wildlife & Ruins Guide",
    image: "/images/agusto-ixtecoc-guide.webp",
    specialty: "Belize Birding, Caracol, Xunantunich & Rainforest Ecology",
    bio: "Known for spotting toucans, trogons, howler monkeys, and medicinal jungle plants before anyone else sees them, Agusto blends deep Mayan heritage with an easygoing, unhurried private-tour pace.",
  },
  {
    name: "Wilton Ixtecoc",
    role: "Co-Founder, Trip Concierge & Licensed Guide",
    image: "/images/wilton-ixtecoc-guide.webp",
    specialty: "Custom Mainland Itineraries, Transfers & Direct Guest Care",
    bio: "The friendly voice you'll reach on WhatsApp or email—and often your guide on the trail too. Wilton coordinates BZE airport pickups, multi-day Cayo itineraries, and direct card bookings personally.",
  },
];

export const EXTENDED_GUIDES = [
  {
    name: "Joe (Jose)",
    initials: "JJ",
    image: "",
    role: "Licensed Belizean Adventure & Ruins Guide",
    specialty: "Mayan Ruins, Cave Tubing, Culture & Private Day Tours",
    bio: "Beloved by families and couples for his lively storytelling, sharp eye for wildlife, and calm, attentive hosting throughout Cayo District.",
  },
  {
    name: "Darwin",
    initials: "DW",
    image: "",
    role: "Licensed Inland Belize & Wildlife Guide",
    specialty: "Caracol, Xunantunich, Mountain Pine Ridge & Culture Tours",
    bio: "Deeply knowledgeable about Belizean flora, fauna, and ancient Maya civilization, ensuring every private excursion moves at your exact pace.",
  },
  {
    name: "Philip",
    initials: "PH",
    image: "",
    role: "Licensed Cayo District & Transfers Guide",
    specialty: "Inland Excursions, Barton Creek, Birding & Countrywide Transfers",
    bio: "Experienced local guide and safe driver known for spotless vehicles, warm Belizean hospitality, and insider tips across Cayo.",
  },
  {
    name: "Chiko",
    initials: "CH",
    image: "",
    role: "Certified ATM Cave Specialist Guide",
    specialty: "Actun Tunichil Muknal (ATM Cave) Licensed Guide",
    bio: "Specially certified by Belize's Institute of Archaeology to lead small max-6 groups safely through the rivers, climbs, and sacred ceremonial chambers of ATM Cave.",
  },
  {
    name: "Pedro",
    initials: "PD",
    image: "",
    role: "Certified ATM Cave Specialist Guide",
    specialty: "Actun Tunichil Muknal (ATM Cave) Licensed Guide",
    bio: "Veteran licensed ATM Cave guide combining meticulous cave safety with rich archaeological storytelling inside the Mayan Underworld.",
  },
];

export const VERIFIED_REVIEWS = [
  {
    author: "Mike R.",
    source: "TripAdvisor · 5.0★ Review",
    rating: 5,
    tour: "Private Caracol Maya Ruins Tour",
    photo: "/images/caracol-maya-ruins-belize.webp",
    photoAlt: "Caracol Mayan Ruins temple plaza visited on a private CMATours day trip",
    quote: "I spoke with CMATours directly and Wilton was extremely helpful in picking out the perfect day for us. We toured Caracol with Damian—he was professional, knowledgeable, and we had a fabulous day!",
  },
  {
    author: "Bruce H.",
    source: "TripAdvisor · 5.0★ Review",
    rating: 5,
    tour: "Caracol & Barton Creek Cave",
    photo: "/images/barton-creek-cave-canoeing.webp",
    photoAlt: "Canoeing inside Barton Creek Cave on a private San Ignacio tour",
    quote: "Agusto and his brother Damian were very friendly and knowledgeable guides. Agusto took us to the Caracol Maya ruins, and Damian was our driver and guide to Barton Creek Cave via a traditional Mennonite village.",
  },
  {
    author: "Compass Family (4 Guests)",
    source: "Peek · 5.0★ Family Review",
    rating: 5,
    tour: "Mayan Underworld Cave Tubing",
    photo: "/images/cave-tubing-river-group.webp",
    photoAlt: "Family enjoying private cave tubing along the Caves Branch River in Belize",
    quote: "My family of 4 (kids ages 6 & 9) had an incredible tour exploring the Mayan Underworld! Damian was wonderful with the kids and so knowledgeable about the geology, flora, and fauna.",
  },
  {
    author: "Cynthia",
    source: "Verified Guest · Full-Week Cayo Stay",
    rating: 5,
    tour: "Multi-Day Private Tours from San Ignacio",
    photo: "/images/tour-guests-maya-temple.webp",
    photoAlt: "Guests exploring ancient Mayan temples in Cayo District with CMATours",
    quote: "My husband and I spent a full week in San Ignacio doing private day trips with Damian at Classic Maya Adventure Tours. Every single day felt seamless, unhurried, and deeply personal.",
  },
  {
    author: "GridGuy",
    source: "TripAdvisor · 5.0★ Review",
    rating: 5,
    tour: "Private Inland Belize Adventure",
    photo: "/images/xunantunich-maya-ruins.webp",
    photoAlt: "El Castillo temple at Xunantunich Mayan Ruins in San Ignacio Belize",
    quote: "Took this tour with CMATours and I am so glad I did. The whole day was very professional—picked up right on time in a spotless 4Runner with lunch and cold drinks already onboard.",
  },
  {
    author: "Colin M.",
    source: "TripAdvisor · 5.0★ Review",
    rating: 5,
    tour: "Private San Ignacio Cultural & Jungle Tours",
    photo: "/images/maya-village-culture-day.webp",
    photoAlt: "Cultural village and Maya heritage experience in San Ignacio Belize",
    quote: "Guides are amazing, tours are first class, and their knowledge of Belizean culture, jungle traditions, wildlife, and history is exceptional. 100% recommend booking directly with this team.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

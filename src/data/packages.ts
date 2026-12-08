export interface MainlandPackage {
  id: string;
  name: string;
  duration: string;
  badge: string;
  startingPriceUsd: number;
  savingsNote: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  summary: string;
  includes: string[];
  days: { day: string; title: string; detail: string }[];
}

export interface TransferRoute {
  id: string;
  route: string;
  driveTime: string;
  startingFlatUsd: number;
  vehicleInfo: string;
  popularEnRouteStops: string[];
  description: string;
}

export const MAINLAND_PACKAGES: MainlandPackage[] = [
  {
    id: "3-day-classic-cayo",
    name: "3-Day Classic San Ignacio Mainland Escape",
    duration: "3 Days / 2 Nights (Tours + Transfers)",
    badge: "Most Popular Short Stay",
    startingPriceUsd: 345,
    savingsNote: "Includes $35 Direct Bundle Credit (code DIRECTBELIZE)",
    idealFor: "Couples & families pairing 3 days in Cayo with an island stay",
    image: "/images/xunantunich-maya-ruins.webp",
    imageAlt: "Xunantunich Maya Ruins and Cayo rainforest highlights included in 3-day San Ignacio package",
    summary:
      "We handle your entire inland Belize leg door-to-door: private BZE Airport pickup (with an optional Belize Zoo or Cave Tubing stop on the way), two flagship private Cayo adventures, and seamless drop-off at the Belize City Water Taxi or BZE Airport.",
    includes: [
      "Private AC BZE Airport pickup → San Ignacio hotel",
      "Day 2: ATM Cave (private transport + max-6 pre-booked cave group) OR Caracol + Rio On Pools (100% private)",
      "Day 3: Private Xunantunich Ruins + Barton Creek Cave (or Cave Tubing en route to Water Taxi/BZE)",
      "Private transfer to Belize City Water Taxi (for Caye Caulker / San Pedro) or BZE Airport",
      "Park fees, lunches on full-day tours, bottled water & direct WhatsApp concierge",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Airport Pickup + En-Route Stop", detail: "Wilton or your CMATours driver greets you outside BZE customs in a spotless AC 4Runner/van. Optional Belize Zoo or Cave Tubing stop along the highway before San Ignacio check-in." },
      { day: "Day 2", title: "Flagship Cayo Expedition (ATM Cave or Caracol)", detail: "Experience Belize's bucket-list Mayan Underworld at ATM Cave (pre-booked early!) or climb Caana at Caracol + swim Rio On Pools." },
      { day: "Day 3", title: "Xunantunich Ruins + Private Transfer to Coast / Water Taxi", detail: "Climb El Castillo in the morning, then cruise comfortably in your private vehicle straight to the Belize City Water Taxi terminal or BZE Airport." },
    ],
  },
  {
    id: "4-day-maya-caves-explorer",
    name: "4-Day Ancient Maya, Caves & Waterfalls Explorer",
    duration: "4 Days / 3 Nights (Tours + Transfers)",
    badge: "Best Value · All-In-One",
    startingPriceUsd: 495,
    savingsNote: "Includes $50 Direct Bundle Credit (code DIRECTBELIZE)",
    idealFor: "Adventurous couples, families & private groups wanting Cayo's greatest hits",
    image: "/images/caracol-maya-ruins-belize.webp",
    imageAlt: "Caracol Maya Ruins, caves, and waterfalls in 4-day Belize mainland package",
    summary:
      "Our signature mainland itinerary: zero logistical stress from the second you land at Philip Goldson International Airport until we deliver you to your next destination—featuring ATM Cave, Caracol + Rio On Pools, and Cave Tubing + Xunantunich.",
    includes: [
      "Private BZE Airport pickup → San Ignacio hotel",
      "ATM Cave Tour (private round-trip transport + max-6 pre-booked cave group)",
      "100% Private Caracol Maya Ruins + Rio Frio Cave & Rio On Pools",
      "100% Private Xunantunich Ruins + Nohoch Che'en Cave Tubing (or Barton Creek + Butterflies)",
      "Private drop-off at Belize City Water Taxi, Placencia, Hopkins, or BZE Airport",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Pickup + Optional Belize Zoo Stop", detail: "Direct private transfer from BZE Airport to your San Ignacio lodge with cold drinks onboard and optional Belize Zoo wildlife stop." },
      { day: "Day 2", title: "ATM Cave (Actun Tunichil Muknal)", detail: "Pre-booked sacred Maya underworld expedition with 100% private hotel transport and small max-6 cave group." },
      { day: "Day 3", title: "Caracol Maya Ruins, Rio Frio Cave & Rio On Pools", detail: "100% private 4x4 journey into Chiquibul rainforest and Mountain Pine Ridge waterfalls." },
      { day: "Day 4", title: "Xunantunich or Cave Tubing + Coastal / Airport Transfer", detail: "Wrap up with a half-day temple climb or en-route Cave Tubing float before private drop-off at the Water Taxi, Placencia, or BZE." },
    ],
  },
  {
    id: "5-day-ultimate-mainland-tikal",
    name: "5-Day Ultimate Inland Belize + Tikal (Guatemala) Expedition",
    duration: "5 Days / 4 Nights (Tours + Cross-Border + Transfers)",
    badge: "Bucket-List Complete",
    startingPriceUsd: 665,
    savingsNote: "Includes $50 Direct Bundle Credit + Priority ATM Pre-Booking",
    idealFor: "Travelers who want every inland highlight including UNESCO Tikal without planning headaches",
    image: "/images/tikal-guatemala-day-tour.webp",
    imageAlt: "Tikal Guatemala pyramids included in 5-day Ultimate Mainland Belize expedition",
    summary:
      "The ultimate inland Belize & Maya World immersion—combining ATM Cave, Caracol + Mountain Pine Ridge waterfalls, a seamless private cross-border day trip to Tikal in Guatemala, San Ignacio chocolate & culture, and full private airport/water taxi transfers.",
    includes: [
      "Round-trip private ground transfers (BZE → San Ignacio → Water Taxi / Placencia / BZE)",
      "ATM Cave Tour (private transport + max-6 pre-booked cave group)",
      "100% Private Tikal National Park Day Tour (Guatemala) with border escort",
      "100% Private Caracol Maya Ruins + Rio Frio Cave & Rio On Pools",
      "100% Private San Ignacio Culture Day (Maya Chocolate, Market, Iguanas & Cahal Pech) or Cave Tubing + Zipline",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Arrival Transfer + Cahal Pech Sunset", detail: "Private airport pickup straight to San Ignacio with an optional en-route Belize Zoo stop." },
      { day: "Day 2", title: "ATM Cave Expedition", detail: "Conquer Belize's #1 bucket-list cave adventure with private transport and certified cave guide." },
      { day: "Day 3", title: "Private Tikal Day Tour (Guatemala)", detail: "Stress-free escorted border crossing to climb Temple IV above the Petén rainforest canopy." },
      { day: "Day 4", title: "Caracol Maya Ruins & Mountain Pine Ridge Waterfalls", detail: "Explore Belize's largest Maya city and swim beneath Rio On Pools cascades." },
      { day: "Day 5", title: "Maya Chocolate & Market Morning + Private Transfer", detail: "Enjoy an easy cultural morning in San Ignacio before your private transfer to the Belize City Water Taxi, southern coast, or BZE Airport." },
    ],
  },
];

export const ONE_DAY_COMBOS = [
  {
    name: "Cave Tubing + Rainforest Zipline",
    startingPriceUsd: 135,
    duration: "Full Day · 100% Private",
    image: "/images/cave-tubing-nohoch-cheen.webp",
    summary: "Fly over 6 jungle canopy runs in the morning, then float privately through Nohoch Che'en limestone caves with lunch included.",
  },
  {
    name: "Xunantunich + Cave Tubing Combo",
    startingPriceUsd: 155,
    duration: "Full Day · 100% Private",
    image: "/images/xunantunich-maya-ruins.webp",
    summary: "Climb 130-foot El Castillo Maya Temple in the morning, then cool off floating through ancient river caves in the afternoon.",
  },
  {
    name: "Xunantunich + Barton Creek Cave",
    startingPriceUsd: 145,
    duration: "Full Day · 100% Private",
    image: "/images/barton-creek-cave-canoeing.webp",
    summary: "Belize's favorite low-impact full day: hand-cranked ferry to Xunantunich plus serene canoeing inside Barton Creek Cave.",
  },
  {
    name: "Maya Day: Xunantunich + Cahal Pech + Chocolate",
    startingPriceUsd: 130,
    duration: "Full Day · 100% Private",
    image: "/images/san-ignacio-chocolate-culture.webp",
    summary: "Two iconic Maya hilltop cities plus hands-on stone-ground Maya cacao chocolate making and authentic Belizean lunch.",
  },
];

export const TRANSFER_ROUTES: TransferRoute[] = [
  {
    id: "bze-to-san-ignacio",
    route: "Belize International Airport (BZE) ↔ San Ignacio / Santa Elena",
    driveTime: "~2 Hours (Scenic George Price Highway)",
    startingFlatUsd: 145,
    vehicleInfo: "Flat rate per private AC vehicle (1–3 guests) · Larger vans available for 4–12 guests",
    popularEnRouteStops: ["Belize Zoo Wildlife Stop (+1.5–2 hrs)", "Nohoch Che'en Cave Tubing (+3 hrs)", "Grocery / Cold Belikin Beer Stop (Free!)"],
    description: "Meet your friendly CMATours driver right outside BZE arrivals with a name sign. Skip stressful rental cars and highway speed bumps—relax in a spotless AC 4Runner or van straight to your San Ignacio hotel or jungle lodge.",
  },
  {
    id: "san-ignacio-to-water-taxi",
    route: "San Ignacio ↔ Belize City Water Taxi (for Ambergris Caye / Caye Caulker)",
    driveTime: "~2 Hours",
    startingFlatUsd: 145,
    vehicleInfo: "Flat rate per private AC vehicle (1–3 guests) · Direct terminal drop-off",
    popularEnRouteStops: ["Belize Zoo", "Cave Tubing + Zipline", "Altun Ha Ruins (custom quote)"],
    description: "Wrapping up your inland Cayo adventures and heading to the islands? We time your private transfer perfectly with San Pedro Belize Express or Caribbean Sprinter ferries so you walk straight onto your boat stress-free.",
  },
  {
    id: "san-ignacio-to-placencia",
    route: "San Ignacio ↔ Placencia Peninsula (via Hummingbird Highway)",
    driveTime: "~3.25 Hours (Belize's Most Scenic Drive)",
    startingFlatUsd: 240,
    vehicleInfo: "Flat rate per private AC vehicle (1–3 guests)",
    popularEnRouteStops: ["St. Herman's Inland Blue Hole Swim", "Marie Sharp's Hot Sauce Factory", "Miss Bertha's Famous Tamales"],
    description: "Cruise south down the breathtaking Hummingbird Highway through citrus groves and misty karst mountains straight to your Placencia beachfront resort—with optional swimming and local food stops along the way.",
  },
  {
    id: "san-ignacio-to-hopkins",
    route: "San Ignacio ↔ Hopkins Village",
    driveTime: "~2.5 Hours (via Hummingbird Highway)",
    startingFlatUsd: 210,
    vehicleInfo: "Flat rate per private AC vehicle (1–3 guests)",
    popularEnRouteStops: ["St. Herman's Inland Blue Hole", "Belize Spice Farm / Local Fruit Stands"],
    description: "Seamless door-to-door private ground transfer from San Ignacio jungle lodges to Garifuna cultural beachfront resorts in Hopkins.",
  },
];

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
  flatRate1to4Usd: number;
  extraPaxUsd: number;
  popularEnRouteStops: string[];
  description: string;
}

export const MAINLAND_PACKAGES: MainlandPackage[] = [
  {
    id: "3-day-classic-cayo",
    name: "3-Day Classic San Ignacio Mainland Escape",
    duration: "3 Days / 2 Nights (Tours + Private Transfers)",
    badge: "Most Popular Short Stay",
    startingPriceUsd: 350,
    savingsNote: "Based on 4 guests sharing $150 transfers · Includes $25–$50 DIRECTBELIZE credit",
    idealFor: "Couples & families pairing 3 inland Cayo days with an island stay",
    image: "/images/caracol-maya-ruins-belize.webp",
    imageAlt: "Caracol Maya Ruins and Cayo rainforest highlights in 3-day San Ignacio package",
    summary:
      "We handle your entire inland Belize leg door-to-door: private BZE Airport pickup ($150 flat 1–4 guests, optional +$45/pp Belize Zoo stop en route), two flagship private Cayo tours (Caracol $145 + Barton Creek & Green Hills $145 or Maya Day $145), and seamless transfer to the Belize City Water Taxi or BZE Airport.",
    includes: [
      "Private AC BZE Airport pickup → San Ignacio hotel ($150 flat for 1–4 guests)",
      "Day 2: 100% Private Caracol Maya Ruins + Rio Frio Cave & Rio On Pools ($145/pp)",
      "Day 3: Private Barton Creek & Green Hills Butterfly ($145/pp) OR Maya Day: Xunantunich & Cahal Pech ($145/pp)",
      "Private transfer to Belize City Water Taxi (for Caye Caulker / San Pedro) or BZE Airport ($150 flat 1–4)",
      "All entrance fees, authentic Belizean lunches, bottled water & fresh towels included",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Airport Pickup + Optional Belize Zoo (+$45/pp)", detail: "Meet your CMATours driver outside BZE customs in a spotless AC 4x4/van. Add a $45/pp Belize Zoo wildlife stop right along the highway before San Ignacio check-in." },
      { day: "Day 2", title: "Flagship Cayo Expedition (Caracol + Rio On Pools or ATM Cave)", detail: "Climb Caana at Caracol and swim Rio On Pools (100% private), or pre-book Belize's sacred ATM Cave ($160/pp)." },
      { day: "Day 3", title: "Barton Creek / Maya Day + Private Transfer to Water Taxi / BZE", detail: "Enjoy your final private inland tour, then cruise directly to the Belize City Water Taxi terminal or BZE Airport." },
    ],
  },
  {
    id: "4-day-maya-caves-explorer",
    name: "4-Day Ancient Maya, Caves & Waterfalls Explorer",
    duration: "4 Days / 3 Nights (Tours + Private Transfers)",
    badge: "Best Value · All-In-One",
    startingPriceUsd: 510,
    savingsNote: "Based on 4 guests sharing $150 transfers · Includes $50 DIRECTBELIZE credit",
    idealFor: "Adventurous couples, families & private groups wanting Cayo's greatest hits",
    image: "/images/barton-creek-cave-canoeing.webp",
    imageAlt: "Barton Creek Cave, Caracol Maya Ruins, and waterfalls in 4-day Belize mainland package",
    summary:
      "Our signature 4-day mainland bundle: seamless BZE Airport pickup, Caracol + Rio On Pools ($145), Barton Creek & Green Hills Butterfly Ranch ($145), plus ATM Cave ($160) or Cave Tubing & Zip Lining ($170)—finishing with private drop-off at the Water Taxi, Dangriga, Hopkins, Placencia, or BZE.",
    includes: [
      "Private BZE Airport pickup → San Ignacio hotel ($150 flat 1–4 guests)",
      "100% Private Caracol Maya Ruins + Rio Frio Cave & Rio On Pools ($145/pp)",
      "100% Private Barton Creek & Green Hills Butterfly Ranch ($145/pp) OR Maya Day ($145/pp)",
      "ATM Cave ($160/pp · private transport + max-6 cave group) OR Cave Tubing & Zip Lining ($170/pp)",
      "Private transfer to Belize City Water Taxi ($150), Dangriga ($175), Hopkins ($200), or Placencia ($225)",
      "All entrance fees, authentic Belizean lunches, gear, fresh towels & bottled water included",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Pickup + Optional Belize Zoo Add-On (+$45/pp)", detail: "Stress-free private transfer from BZE Airport to San Ignacio with cold water onboard." },
      { day: "Day 2", title: "Caracol Maya Ruins, Rio Frio Cave & Rio On Pools", detail: "Our #1 most-booked 100% private 4x4 expedition into Chiquibul rainforest and Mountain Pine Ridge waterfalls." },
      { day: "Day 3", title: "ATM Cave OR Cave Tubing & Zip Lining", detail: "Explore Xibalba's sacred river caves (pre-book ATM early!) or enjoy a full day of private cave tubing & canopy ziplining." },
      { day: "Day 4", title: "Barton Creek & Butterflies + Coastal / Airport Transfer", detail: "Canoe through Barton Creek Cave + Green Hills Butterfly Ranch before private drop-off at the Water Taxi, southern coast, or BZE." },
    ],
  },
  {
    id: "5-day-ultimate-mainland-tikal",
    name: "5-Day Ultimate Inland Belize + Tikal (Guatemala) Expedition",
    duration: "5 Days / 4 Nights (Tours + Cross-Border + Transfers)",
    badge: "Bucket-List Complete",
    startingPriceUsd: 675,
    savingsNote: "Based on 4 guests sharing $150 transfers · Includes $50 DIRECTBELIZE credit",
    idealFor: "Travelers wanting every inland highlight including UNESCO Tikal handled start-to-finish",
    image: "/images/tikal-guatemala-day-tour.webp",
    imageAlt: "Tikal Guatemala pyramids included in 5-day Ultimate Mainland Belize expedition",
    summary:
      "The complete Maya Heartland expedition—combining Caracol + Waterfalls ($145), Barton Creek & Butterflies ($145), ATM Cave ($160), a seamless private cross-border day trip to UNESCO Tikal in Guatemala ($165), and round-trip private transfers.",
    includes: [
      "Round-trip private ground transfers (BZE → San Ignacio → Water Taxi / Coast / BZE)",
      "100% Private Caracol Maya Ruins + Rio Frio Cave & Rio On Pools ($145/pp)",
      "100% Private Tikal National Park Day Tour in Guatemala ($165/pp) with personal border escort",
      "ATM Cave ($160/pp · private transport + max-6 cave group) OR Cave Tubing & Zip Lining ($170/pp)",
      "100% Private Barton Creek & Green Hills Butterfly Ranch ($145/pp) OR Maya Day / Birding",
      "All park entrance fees, authentic Belizean lunches, gear, fresh towels & bottled water included",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Arrival Transfer + Optional Belize Zoo (+$45/pp)", detail: "Direct private pickup from BZE Airport to your San Ignacio hotel." },
      { day: "Day 2", title: "Caracol Maya Ruins & Rio On Pools Waterfalls", detail: "Explore Belize's largest ancient Maya city and swim in Mountain Pine Ridge granite pools." },
      { day: "Day 3", title: "Private Tikal Day Tour (Guatemala)", detail: "Stress-free escorted border crossing to climb Temple IV above the Petén rainforest canopy." },
      { day: "Day 4", title: "ATM Cave Expedition (or Cave Tubing & Zip Line)", detail: "Experience Belize's world-famous Mayan Underworld with certified local cave guides." },
      { day: "Day 5", title: "Barton Creek & Butterflies + Private Transfer", detail: "Morning cave canoeing and Blue Morpho butterflies before private drop-off at the Water Taxi, Hopkins, Placencia, or BZE." },
    ],
  },
];

export const ONE_DAY_COMBOS = [
  {
    name: "Barton Creek Cave & Green Hills Butterfly Ranch",
    startingPriceUsd: 145,
    duration: "Full Day · 100% Private",
    image: "/images/barton-creek-cave-canoeing.webp",
    summary: "Canoe 1 mile into ancient Maya cave chambers (optional creek swim break + towels included), visit a Mennonite village, walk among Blue Morpho butterflies & enjoy lunch.",
  },
  {
    name: "Maya Day: Xunantunich & Cahal Pech Ruins",
    startingPriceUsd: 145,
    duration: "Full Day · 100% Private",
    image: "/images/xunantunich-maya-ruins.webp",
    summary: "Our signature 2-ruin package! Cross the hand-cranked ferry to climb 130-ft El Castillo, then explore hilltop Cahal Pech—all entrance fees, lunch & water included.",
  },
  {
    name: "Cave Tubing & Rainforest Zip Lining (Full Day)",
    startingPriceUsd: 170,
    duration: "Full Day · 100% Private",
    image: "/images/cave-tubing-nohoch-cheen.webp",
    summary: "Soar over jungle canopy ziplines (+$45/pp) and float privately through Nohoch Che'en limestone caves ($125/pp)—all gear, fees, lunch, towels & water included.",
  },
  {
    name: "Cave Tubing + The Belize Zoo Add-On",
    startingPriceUsd: 170,
    duration: "Full Day · 100% Private",
    image: "/images/belize-zoo-wildlife.webp",
    summary: "Float privately through Nohoch Che'en caves ($125/pp) and add a $45/pp wildlife visit to The Belize Zoo along the George Price Highway—lunch, fees & towels included.",
  },
  {
    name: "Xunantunich + Cave Tubing Combo",
    startingPriceUsd: 185,
    duration: "Full Day · 100% Private",
    image: "/images/cave-tubing-river-group.webp",
    summary: "Climb El Castillo Maya Temple in the morning, then cool off floating privately through ancient river caves—all fees, lunch, gear & towels included.",
  },
  {
    name: "Xunantunich + Barton Creek Cave Combo",
    startingPriceUsd: 175,
    duration: "Full Day · 100% Private",
    image: "/images/barton-creek-paddle.webp",
    summary: "Belize's favorite low-impact full day: hand-cranked river ferry to Xunantunich plus serene canoeing & optional swim break at Barton Creek Cave.",
  },
];

export const TRANSFER_ROUTES: TransferRoute[] = [
  {
    id: "bze-to-san-ignacio",
    route: "Philip Goldson Int'l Airport (BZE) ↔ San Ignacio & Surroundings",
    driveTime: "~2 Hours (Vice Versa)",
    flatRate1to4Usd: 150,
    extraPaxUsd: 15,
    popularEnRouteStops: ["The Belize Zoo Wildlife Stop (+$45 USD/pp · Fees included!)", "Nohoch Che'en Cave Tubing (+$125 USD/pp)", "Grocery / Cold Drinks Stop (Free!)"],
    description: "Meet your friendly CMATours driver right outside BZE arrivals in a spotless AC 4x4 or van. Vice versa drop-offs to BZE timed seamlessly with your departure flight.",
  },
  {
    id: "water-taxi-municipal-san-ignacio",
    route: "Belize City Water Taxi / Municipal Airport ↔ San Ignacio & Surroundings",
    driveTime: "~2 Hours (Vice Versa)",
    flatRate1to4Usd: 150,
    extraPaxUsd: 15,
    popularEnRouteStops: ["The Belize Zoo Wildlife Stop (+$45 USD/pp)", "Nohoch Che'en Cave Tubing & Zip Lining", "Direct Ferry Terminal Drop-Off (Ambergris Caye / Caye Caulker)"],
    description: "Heading to or from Ambergris Caye or Caye Caulker? We time your private transfer straight to San Pedro Belize Express, Caribbean Sprinter, or Belize Municipal Airport (TZA).",
  },
  {
    id: "san-ignacio-to-dangriga",
    route: "San Ignacio & Surroundings ↔ Dangriga Town",
    driveTime: "~2 Hours (via Scenic Hummingbird Highway)",
    flatRate1to4Usd: 175,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole Swim", "Miss Bertha's Famous Tamales", "Citrus Valley Overlooks"],
    description: "Comfortable door-to-door private transfer from San Ignacio over the scenic Hummingbird Highway to Dangriga airstrip, boat docks, or resorts (vice versa).",
  },
  {
    id: "san-ignacio-to-hopkins",
    route: "San Ignacio & Surroundings ↔ Hopkins Village",
    driveTime: "~2.5 Hours (via Scenic Hummingbird Highway)",
    flatRate1to4Usd: 200,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole", "Marie Sharp's Hot Sauce Factory", "Local Fruit & Tamale Stands"],
    description: "Seamless private ground transfer connecting your Cayo jungle lodge directly with Garifuna coastal resorts in Hopkins Village (vice versa).",
  },
  {
    id: "san-ignacio-to-placencia",
    route: "San Ignacio & Surroundings ↔ Placencia Peninsula",
    driveTime: "~3.25 Hours (Belize's Most Scenic Highway)",
    flatRate1to4Usd: 225,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole Swim", "Marie Sharp's Hot Sauce Factory", "Miss Bertha's Tamales"],
    description: "Relax in a spotless AC vehicle cruising down the lush Hummingbird Highway straight to your beachfront resort in Placencia—or vice versa!",
  },
];

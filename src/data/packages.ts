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
    name: "3-Day San Ignacio Mayan Ruins & Jungle Escape",
    duration: "3 Days / 2 Nights (Private Tours + Transfers)",
    badge: "Most Popular Short Stay",
    startingPriceUsd: 350,
    savingsNote: "Based on 4 guests sharing $150 transfers · Unlock a direct discount with DIRECTBELIZE",
    idealFor: "Couples & families pairing 3 unforgettable jungle days with a beach or island stay",
    image: "/images/caracol-maya-ruins-belize.webp",
    imageAlt: "Caracol Mayan Ruins and Cayo rainforest highlights in 3-day San Ignacio Belize package",
    summary:
      "We take care of your entire San Ignacio adventure door-to-door: private Belize Airport (BZE) pickup ($150 flat for 1–4 guests, with an optional $45/person Belize Zoo stop), two full-day private excursions (including ruins, caves, or a hands-on Maya cooking class), and seamless transfer straight to the Belize City Water Taxi or airport.",
    includes: [
      "Private A/C Belize Airport (BZE) pickup → San Ignacio hotel ($150 flat for 1–4 guests)",
      "Day 2: 100% Private Caracol Mayan Ruins + Rio Frio Cave & Rio On Pools ($145/person)",
      "Day 3: Private Barton Creek & Green Hills Butterfly ($145/person) OR Maya Day / Maya Cooking & Culture",
      "Private transfer to Belize City Water Taxi (for Ambergris Caye / Caye Caulker) or BZE Airport ($150 flat for 1–4)",
      "All park entrance fees, authentic Belizean lunches, cold bottled water & fresh towels included",
    ],
    days: [
      { day: "Day 1", title: "Private Belize Airport (BZE) Pickup + Optional Belize Zoo (+$45/person)", detail: "Step outside BZE arrivals and meet your friendly CMATours driver in a spotless A/C SUV or van. Add a $45/person Belize Zoo wildlife stop right along the highway before checking into your San Ignacio hotel." },
      { day: "Day 2", title: "Flagship Belize Adventure (Caracol + Waterfalls or ATM Cave)", detail: "Climb Caana at Caracol and swim beneath Mountain Pine Ridge waterfalls (100% private), or pre-book Belize's sacred ATM Cave ($160/person)." },
      { day: "Day 3", title: "Barton Creek, Maya Day, or Maya Cooking Class + Private Transfer", detail: "Enjoy one last private Cayo adventure or cultural immersion, then relax as we drive you directly to the Belize City Water Taxi terminal or BZE Airport." },
    ],
  },
  {
    id: "4-day-maya-caves-explorer",
    name: "4-Day Mayan Ruins, Sacred Caves & Culture Explorer",
    duration: "4 Days / 3 Nights (Private Tours + Transfers)",
    badge: "Best Value · All-In-One",
    startingPriceUsd: 510,
    savingsNote: "Based on 4 guests sharing $150 transfers · Unlock a direct discount with DIRECTBELIZE",
    idealFor: "Adventurous couples, families & private groups wanting inland Belize's greatest hits",
    image: "/images/barton-creek-cave-canoeing.webp",
    imageAlt: "Barton Creek Cave, Caracol Mayan Ruins, and Maya culture in 4-day Belize adventure package",
    summary:
      "Our signature 4-day Belize jungle & culture bundle: private airport pickup, Caracol + Rio On Pools ($145), Barton Creek & Green Hills Butterfly Ranch ($145) or Maya Cooking & Village Culture ($125), plus ATM Cave ($160) or Cave Tubing & Zip Lining ($170)—finishing with private drop-off at the Water Taxi, Dangriga, Hopkins, Placencia, or BZE.",
    includes: [
      "Private Belize Airport (BZE) pickup → San Ignacio hotel ($150 flat for 1–4 guests)",
      "100% Private Caracol Mayan Ruins + Rio Frio Cave & Rio On Pools ($145/person)",
      "100% Private Barton Creek & Butterflies ($145/person) OR Maya Cooking Class & Village Culture ($125/person)",
      "ATM Cave ($160/person · private transport + max-6 cave group) OR Cave Tubing & Zip Lining ($170/person)",
      "Private transfer to Belize City Water Taxi ($150), Dangriga ($175), Hopkins ($200), or Placencia ($225)",
      "All park entrance fees, authentic Belizean lunches, gear, fresh towels & cold bottled water included",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Pickup + Optional Belize Zoo Stop (+$45/person)", detail: "Stress-free private transfer from Belize International Airport to San Ignacio with ice-cold water waiting onboard." },
      { day: "Day 2", title: "Caracol Mayan Ruins, Rio Frio Cave & Rio On Pools", detail: "Our #1 most-booked 100% private 4x4 expedition into the Chiquibul rainforest and Mountain Pine Ridge waterfalls." },
      { day: "Day 3", title: "ATM Cave OR Cave Tubing & Rainforest Zip Lining", detail: "Explore the sacred Mayan Underworld (pre-book ATM Cave early!) or spend a full private day cave tubing and soaring across rainforest ziplines." },
      { day: "Day 4", title: "Barton Creek / Maya Cooking Class + Private Transfer Onward", detail: "Canoe through Barton Creek Cave or enjoy a hands-on Maya cooking & chocolate class before private drop-off at the Water Taxi, southern coast, or BZE Airport." },
    ],
  },
  {
    id: "5-day-ultimate-mainland-tikal",
    name: "5-Day Ultimate Belize Jungle + Tikal (Guatemala) Expedition",
    duration: "5 Days / 4 Nights (Private Tours + Cross-Border + Transfers)",
    badge: "Bucket-List Complete",
    startingPriceUsd: 710,
    savingsNote: "Based on 4 guests sharing $150 transfers · Unlock a direct discount with DIRECTBELIZE",
    idealFor: "Travelers who want every iconic inland Belize highlight plus UNESCO Tikal handled effortlessly",
    image: "/images/tikal-guatemala-day-tour.webp",
    imageAlt: "Tikal Guatemala pyramids included in 5-day Ultimate Belize Jungle expedition",
    summary:
      "The complete Mayan Heartland adventure—combining Caracol + Waterfalls ($145), Barton Creek & Butterflies ($145), ATM Cave ($160), a stress-free private cross-border day trip to UNESCO Tikal in Guatemala ($200), and round-trip private airport or coastal transfers.",
    includes: [
      "Round-trip private ground transfers (BZE Airport → San Ignacio → Water Taxi, Coast, or BZE)",
      "100% Private Caracol Mayan Ruins + Rio Frio Cave & Rio On Pools ($145/person)",
      "100% Private Tikal National Park Day Tour in Guatemala ($200/person) with personal border assistance",
      "ATM Cave ($160/person · private transport + max-6 cave group) OR Cave Tubing & Zip Lining ($170/person)",
      "100% Private Barton Creek & Butterflies ($145/person) OR Maya Cooking Class / Birding",
      "All park entrance fees, authentic Belizean lunches, gear, fresh towels & bottled water included",
    ],
    days: [
      { day: "Day 1", title: "Private BZE Arrival Transfer + Optional Belize Zoo (+$45/person)", detail: "Direct private pickup from Belize International Airport straight to your San Ignacio hotel or jungle lodge." },
      { day: "Day 2", title: "Caracol Mayan Ruins & Rio On Pools Waterfalls", detail: "Explore Belize's largest ancient Mayan city and swim in Mountain Pine Ridge's natural granite pools." },
      { day: "Day 3", title: "Private Tikal Day Tour (Guatemala — $200/person)", detail: "Effortless escorted border crossing to climb Temple IV high above the Petén rainforest canopy." },
      { day: "Day 4", title: "ATM Cave Expedition (or Cave Tubing & Zip Line)", detail: "Experience Belize's world-famous Mayan Underworld with certified local cave guides." },
      { day: "Day 5", title: "Barton Creek or Maya Culture Day + Private Onward Transfer", detail: "Morning cave canoeing or hands-on Maya cooking before private drop-off at the Water Taxi, Hopkins, Placencia, or BZE Airport." },
    ],
  },
];

export const ONE_DAY_COMBOS = [
  {
    name: "Authentic Maya Cooking Class & Village Culture Day",
    startingPriceUsd: 125,
    duration: "Half / Full Day · 100% Private",
    image: "/images/maya-village-culture-day.webp",
    summary: "Learn traditional Maya cooking hands-on with a local family—grind fresh corn for handmade tortillas on a clay comal, craft stone-ground Maya chocolate, prepare classic Belizean stews, and savor the feast you cooked together.",
  },
  {
    name: "Maya Cooking Class + Xunantunich Mayan Ruins Combo",
    startingPriceUsd: 175,
    duration: "Full Day · 100% Private",
    image: "/images/san-ignacio-chocolate-culture.webp",
    summary: "Pair Belize's richest cultural flavors with ancient history: climb 130-ft El Castillo at Xunantunich in the morning, then roll handmade corn tortillas, stone-grind cacao, and enjoy a traditional Maya family lunch.",
  },
  {
    name: "Barton Creek Cave & Green Hills Butterfly Ranch",
    startingPriceUsd: 145,
    duration: "Full Day · 100% Private",
    image: "/images/barton-creek-cave-canoeing.webp",
    summary: "Canoe 1 mile inside ancient Mayan cave chambers (with an optional refreshing creek swim + towels included), pass through a traditional Mennonite village, walk among Blue Morpho butterflies, and enjoy a Belizean lunch.",
  },
  {
    name: "Maya Day: Xunantunich & Cahal Pech Ruins",
    startingPriceUsd: 145,
    duration: "Full Day · 100% Private",
    image: "/images/xunantunich-maya-ruins.webp",
    summary: "Our signature 2-ruin day! Cross the hand-cranked river ferry to climb 130-ft El Castillo at Xunantunich, then wander hilltop Cahal Pech—all entrance fees, lunch & cold water included.",
  },
  {
    name: "Cave Tubing & Rainforest Zip Lining (Full Day)",
    startingPriceUsd: 170,
    duration: "Full Day · 100% Private",
    image: "/images/cave-tubing-nohoch-cheen.webp",
    summary: "Soar over jungle canopy ziplines (+$45/person) and float privately through Nohoch Che'en limestone caves ($125/person)—all gear, entrance fees, lunch, fresh towels & cold water included.",
  },
  {
    name: "Cave Tubing + The Belize Zoo Add-On",
    startingPriceUsd: 170,
    duration: "Full Day · 100% Private",
    image: "/images/belize-zoo-wildlife.webp",
    summary: "Float privately through Nohoch Che'en caves ($125/person) and add a $45/person wildlife stop at The Belize Zoo right along the highway—lunch, fees & towels included.",
  },
];

export const TRANSFER_ROUTES: TransferRoute[] = [
  {
    id: "bze-to-san-ignacio",
    route: "Belize International Airport (BZE) ↔ San Ignacio & Cayo Lodges",
    driveTime: "~2 Hours · Either Direction",
    flatRate1to4Usd: 150,
    extraPaxUsd: 15,
    popularEnRouteStops: ["The Belize Zoo Wildlife Stop (+$45 USD/person · Fees included!)", "Nohoch Che'en Cave Tubing (+$125 USD/person)", "Quick Grocery / Cold Drinks Stop (Free!)"],
    description: "Meet your friendly CMATours driver right outside BZE arrivals in a spotless A/C SUV or van. Return drop-offs to BZE Airport are timed carefully around your departure flight.",
  },
  {
    id: "water-taxi-municipal-san-ignacio",
    route: "Belize City Water Taxi / Municipal Airport ↔ San Ignacio",
    driveTime: "~2 Hours · Either Direction",
    flatRate1to4Usd: 150,
    extraPaxUsd: 15,
    popularEnRouteStops: ["The Belize Zoo Wildlife Stop (+$45 USD/person)", "Nohoch Che'en Cave Tubing & Zip Lining", "Direct Ferry Drop-Off (Ambergris Caye / Caye Caulker)"],
    description: "Pairing San Ignacio with Ambergris Caye or Caye Caulker? We time your private transfer directly with San Pedro Belize Express, Caribbean Sprinter, or Belize Municipal Airport (TZA).",
  },
  {
    id: "san-ignacio-to-dangriga",
    route: "San Ignacio & Cayo Lodges ↔ Dangriga Town",
    driveTime: "~2 Hours · Scenic Hummingbird Highway",
    flatRate1to4Usd: 175,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole Swim", "Miss Bertha's Famous Tamales", "Citrus Valley Mountain Overlooks"],
    description: "Relax on a door-to-door private transfer over Belize's lush Hummingbird Highway straight to Dangriga airstrip, boat docks, or coastal resorts—in either direction.",
  },
  {
    id: "san-ignacio-to-hopkins",
    route: "San Ignacio & Cayo Lodges ↔ Hopkins Village",
    driveTime: "~2.5 Hours · Scenic Hummingbird Highway",
    flatRate1to4Usd: 200,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole", "Marie Sharp's Hot Sauce Factory", "Local Fruit & Tamale Stands"],
    description: "Seamless private ground transfer connecting your San Ignacio jungle lodge directly with beachfront Garifuna resorts in Hopkins Village—in either direction.",
  },
  {
    id: "san-ignacio-to-placencia",
    route: "San Ignacio & Cayo Lodges ↔ Placencia Peninsula",
    driveTime: "~3.25 Hours · Belize's Most Scenic Highway",
    flatRate1to4Usd: 225,
    extraPaxUsd: 25,
    popularEnRouteStops: ["St. Herman's Inland Blue Hole Swim", "Marie Sharp's Hot Sauce Factory", "Miss Bertha's Tamales"],
    description: "Stretch out in a spotless air-conditioned vehicle cruising down the scenic Hummingbird Highway right to your beachfront hotel in Placencia—in either direction.",
  },
];

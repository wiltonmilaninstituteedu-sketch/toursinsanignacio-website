export interface PriceTier {
  label: string;
  guests: string;
  perPersonFrom: number;
  note?: string;
}

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface TourReview {
  author: string;
  source: string;
  rating: number;
  quote: string;
}

export interface TourItem {
  slug: string;
  name: string;
  shortTitle: string;
  category: "Maya Ruins" | "Caving & Underworld" | "Waterfalls & Adventure" | "Birding & Culture";
  mostBookedRank?: number;
  isSemiPrivate?: boolean;
  privacyBadge: string;
  privacyNote: string;
  cancellationNote: string;
  startingPriceUsd: number;
  otaTypicalUsd: number;
  priceTiers: PriceTier[];
  duration: string;
  departureTime: string;
  difficulty: "Easy" | "Moderate" | "Active / Challenging";
  pickupArea: string;
  heroImage: string;
  galleryImages: string[];
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  overview: string[];
  highlights: string[];
  itinerary: { time: string; title: string; detail: string }[];
  included: string[];
  notIncluded: string[];
  whatToBring: string[];
  faqs: TourFAQ[];
  reviews: TourReview[];
  // Paste an individual direct card payment link here (Stripe, PayPal, Fygaro, WiPay, etc.) to override SITE.integrations.defaultCardPaymentUrl
  cardPaymentUrl?: string;
}

// Ordered strictly by owner's Most-Booked priority first (1–6), followed by all remaining inland tours (12 total; Rappelling removed; Belize Zoo is a +$45/pp Transfer/Cave Tubing add-on).
export const FLAGSHIP_TOURS: TourItem[] = [
  {
    slug: "caracol-maya-ruins-tour",
    name: "Private Caracol Maya Ruins, Rio Frio Cave & Rio On Pools",
    shortTitle: "Caracol + Waterfalls & Rio On Pools",
    category: "Maya Ruins",
    mostBookedRank: 1,
    privacyBadge: "100% Private · #1 Most Booked",
    privacyNote:
      "Your own private AC 4x4/van and dedicated licensed Belizean guide for the entire day—set your own pace at every temple, cave, and waterfall.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure. 30% card deposit or full payment.",
    startingPriceUsd: 145,
    otaTypicalUsd: 195,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 165, note: "100% private AC 4x4, lunch & all fees included" },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 155, note: "100% private AC 4x4, lunch & all fees included" },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 145, note: "Best per-person private group value" },
    ],
    duration: "8–9 Hours (Full Day)",
    departureTime: "7:30 AM",
    difficulty: "Moderate",
    pickupArea: "San Ignacio / Santa Elena (Out-of-district pickups quoted custom)",
    heroImage: "/images/caracol-maya-ruins-belize.webp",
    galleryImages: [
      "/images/caracol-maya-ruins-belize.webp",
      "/images/caracol-caana-temple.webp",
      "/images/mountain-pine-ridge-rio-on-pools.webp",
    ],
    imageAlt: "Caana Sky Palace temple at Caracol Maya Ruins in the Chiquibul Rainforest Belize",
    metaTitle: "Private Caracol Maya Ruins Tour + Rio On Pools | San Ignacio Belize",
    metaDescription:
      "Our #1 most-booked private San Ignacio tour: climb Caana at Caracol Maya Ruins, walk Rio Frio Cave & swim Rio On Pools. All fees, lunch, towels & water included. From $145 USD.",
    tagline: "Climb Caana—still the tallest man-made structure in Belize—deep inside the Chiquibul jungle, then swim beneath Mountain Pine Ridge waterfalls.",
    overview: [
      "Hidden deep inside the Chiquibul Forest Reserve, Caracol was once a mighty Maya metropolis of over 120,000 inhabitants that famously defeated rival Tikal. Standing atop Caana ('Sky Place') at 141 feet high, you look out across endless untouched rainforest canopy with howler monkeys echoing below and almost zero crowds.",
      "Because this tour is 100% private with CMATours, we depart early in a comfortable AC 4x4, pause whenever wildlife crosses the Mountain Pine Ridge road, walk beneath the soaring arches of Rio Frio Cave, and cool off in the granite cascades of Rio On Pools—with all entrance fees, authentic Belizean lunch, cold bottled water, and fresh towels included.",
    ],
    highlights: [
      "100% private full-day expedition—never rushed by a crowded tour bus",
      "Climb Caana ('Sky Place'), the tallest Maya temple in Belize, and explore vast royal plazas",
      "Walk through the dramatic 65-foot limestone arches of Rio Frio Cave",
      "Swim and relax in the terraced natural rock jacuzzis of Rio On Pools (towels provided!)",
      "All entrance fees, authentic Belizean lunch, and cold bottled water included",
    ],
    itinerary: [
      { time: "7:30 AM", title: "Private Hotel Pickup", detail: "Depart San Ignacio heading south into the scenic Mountain Pine Ridge Forest Reserve as tropical jungle shifts into fragrant Caribbean pine forest." },
      { time: "9:30 AM", title: "Private Guided Exploration of Caracol", detail: "Spend 2.5–3 hours exploring the Astronomical Plaza, Ball Court, ancient stelae, and climbing Caana with your private guide." },
      { time: "12:30 PM", title: "Authentic Belizean Lunch", detail: "Enjoy freshly prepared Belizean lunch with cold bottled water right beneath the jungle canopy." },
      { time: "2:00 PM", title: "Rio Frio Cave", detail: "Explore one of Belize's most photogenic open-air river caves, featuring massive stalactites and sunlit sandy riverbanks." },
      { time: "3:00 PM", title: "Swim at Rio On Pools", detail: "Cool off in cascading granite pools and mini waterfalls (fresh towels provided!) before returning to San Ignacio around 4:30 PM." },
    ],
    included: [
      "100% private AC 4x4 vehicle & licensed local Belizean guide",
      "All Caracol & Mountain Pine Ridge entrance fees",
      "Authentic Belizean lunch & cold bottled water",
      "Fresh towels for swimming at Rio On Pools",
      "San Ignacio / Santa Elena hotel pickup & drop-off",
    ],
    notIncluded: ["Guide gratuities (optional)", "Out-of-district pickup surcharge (quoted custom)"],
    whatToBring: [
      "Comfortable walking/hiking shoes with good grip for stone temple steps",
      "Swimsuit worn under clothes (or change at Rio On Pools—towels provided!)",
      "Bug spray, sunscreen, hat, and camera/phone (fully allowed!)",
    ],
    faqs: [
      {
        question: "How is the road to Caracol now?",
        answer: "Major stretches of the Caracol road have been upgraded and paved, making the drive much smoother than years past—and our spotless private AC 4x4 vehicles keep the entire journey comfortable.",
      },
      {
        question: "Can we still climb the temples at Caracol?",
        answer: "Yes! Unlike many sites in Mexico, visitors can still climb to the top of Caana (141 feet) for breathtaking 360-degree views over the Chiquibul rainforest.",
      },
      {
        question: "Are entrance fees, lunch, and towels really all included?",
        answer: "Yes! Every CMATours excursion includes all park entrance fees, authentic Belizean lunch, cold bottled water, and fresh towels whenever swimming or water is involved.",
      },
    ],
    reviews: [
      {
        author: "Mike R.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "I spoke with CMATours directly and Wilton was extremely helpful in picking out the perfect day for us. We toured Caracol with Damian—he was professional, knowledgeable, and we had a fabulous day!",
      },
      {
        author: "Bruce H.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "Agusto and his brother Damian were very friendly and knowledgeable guides. Agusto took us to the Caracol Maya ruins—unhurried, informative, and truly unforgettable.",
      },
    ],
  },
  {
    slug: "barton-creek-cave-butterfly-tour",
    name: "Private Barton Creek Cave Canoeing & Green Hills Butterfly Ranch",
    shortTitle: "Barton Creek & Green Hills Butterfly",
    category: "Caving & Underworld",
    mostBookedRank: 2,
    privacyBadge: "100% Private · #2 Most Booked",
    privacyNote:
      "100% private AC transport, personal guide steering your canoe inside Barton Creek Cave, optional refreshing creek swim break (towels provided!), and Green Hills Butterfly Ranch.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather/River-Closure Guarantee.",
    startingPriceUsd: 115,
    otaTypicalUsd: 165,
    priceTiers: [
      { label: "Barton Creek Cave Only (2–4+ Guests)", guests: "2+", perPersonFrom: 115, note: "Includes entrance fees, lunch, gear, towels & swim break" },
      { label: "Barton Creek + Green Hills Package", guests: "2–4+", perPersonFrom: 145, note: "Complete combo package — lunch, fees & towels included!" },
      { label: "Private Family / Group (5+ Guests)", guests: "5+", perPersonFrom: 115, note: "Custom group savings available for larger parties" },
    ],
    duration: "5–6 Hours (Combo Package) · 4 Hours (Cave Only)",
    departureTime: "8:30 AM or 1:00 PM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/barton-creek-cave-canoeing.webp",
    galleryImages: [
      "/images/barton-creek-cave-canoeing.webp",
      "/images/barton-creek-paddle.webp",
      "/images/green-hills-butterfly-ranch.webp",
    ],
    imageAlt: "Private canoeing inside Barton Creek Cave paired with Green Hills Butterfly Ranch in Belize",
    metaTitle: "Private Barton Creek Cave & Green Hills Butterfly Ranch | $145 Package | CMATours",
    metaDescription:
      "Glide by canoe through ancient Maya chambers at Barton Creek Cave (from $115) or book our signature Barton Creek & Green Hills Butterfly Ranch package ($145, lunch, fees & towels included).",
    tagline: "Glide silently by canoe through a mile of ancient Maya cave chambers—with an optional creek swim break and Belize's Blue Morpho butterfly sanctuary.",
    overview: [
      "Want to experience the awe of Belize's ancient Mayan caves without strenuous hiking or tight crawls? Barton Creek Cave is pure magic. Your scenic drive winds right through the traditional horse-and-buggy Mennonite community of Upper Barton Creek before arriving at an emerald jungle creek.",
      "Your private guide steers your canoe a full mile inside the subterranean river with high-powered spotlights illuminating towering stalactites and ceremonial pottery ledges. Guests can also take a refreshing swim break in the crystal-clear creek either before or after the cave paddle (fresh towels included!). Upgrade to our signature $145 Barton Creek & Green Hills Butterfly Ranch package—complete with all entrance fees, authentic Belizean lunch, and cold water.",
    ],
    highlights: [
      "Zero strenuous hiking—ideal for families, couples, seniors & photography lovers (cameras allowed!)",
      "Scenic drive through an authentic traditional Mennonite farming village",
      "Take a refreshing swim break in the clear creek either before or after your cave canoe tour (towels provided!)",
      "Signature $145 Package adds Green Hills Butterfly Ranch (30+ native species & wild hummingbirds)",
      "All entrance fees, canoe/headlamp gear, authentic Belizean lunch & bottled water included",
    ],
    itinerary: [
      { time: "8:30 AM", title: "Scenic Mennonite Community Drive", detail: "Depart San Ignacio past rolling green pastures and horse-drawn buggies in Upper Barton Creek." },
      { time: "9:30 AM", title: "Barton Creek Cave Canoeing + Optional Swim Break", detail: "Paddle 1 mile inside ancient Maya ceremonial chambers with your guide—plus enjoy a relaxing swim in the emerald creek before or after the cave (towels provided!)." },
      { time: "11:45 AM", title: "Green Hills Butterfly Ranch (Package Highlight)", detail: "Walk among hundreds of iridescent Blue Morpho butterflies and watch dozens of hummingbirds feeding on the veranda." },
      { time: "1:00 PM", title: "Authentic Belizean Lunch & Return", detail: "Enjoy freshly prepared Belizean lunch and cold water before private drop-off at your San Ignacio hotel." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "All Barton Creek Cave (& Green Hills Butterfly Ranch on $145 package) entrance fees",
      "Canoes, paddles, life vests, cave spotlights & fresh towels",
      "Authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: [
      "Swimsuit (if you'd like to enjoy the creek swim break—towels provided!)",
      "Comfortable clothes, water-friendly sandals or sneakers, and light bug spray",
      "Camera / phone (fully allowed inside Barton Creek Cave & Butterfly Ranch!)",
    ],
    faqs: [
      {
        question: "Can we swim during the Barton Creek Cave tour?",
        answer: "Yes! Guests are welcome to take a short, refreshing swim break in the clear creek either right before or after paddling inside the cave—and we always bring fresh towels for you.",
      },
      {
        question: "What is the price difference between Barton Creek alone vs. the Butterfly Ranch package?",
        answer: "Barton Creek Cave standalone starts at $115 USD/person, while our most popular Barton Creek & Green Hills Butterfly Ranch full package starts at $145 USD/person—with all entrance fees, lunch, water, equipment, and towels included.",
      },
    ],
    reviews: [
      {
        author: "Bruce H.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "Damian was our driver and guide to Barton Creek Cave via a traditional Mennonite village. Friendly, deeply knowledgeable, and zero rush from start to finish.",
      },
      {
        author: "JK",
        source: "TripAdvisor · 5.0★ Family Review",
        rating: 5,
        quote: "Damian was as wonderful as the river and the caves. He was super-knowledgeable about the geology, the flora, and fauna—and so helpful with the kids too!",
      },
    ],
  },
  {
    slug: "xunantunich-maya-ruins-tour",
    name: "Private Xunantunich & Cahal Pech Maya Ruins ('Maya Day' Package)",
    shortTitle: "Xunantunich & Cahal Pech",
    category: "Maya Ruins",
    mostBookedRank: 3,
    privacyBadge: "100% Private · #3 Most Booked",
    privacyNote:
      "100% private local guide and AC vehicle. Book Xunantunich standalone (from $95/pp), Cahal Pech standalone (from $90/pp), or combine both into our signature 'Maya Day' Package ($145/pp, lunch & all fees included!).",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 95,
    otaTypicalUsd: 165,
    priceTiers: [
      { label: "Xunantunich Standalone", guests: "2+", perPersonFrom: 95, note: "Includes entrance fees, lunch & bottled water" },
      { label: "Cahal Pech Standalone", guests: "2+", perPersonFrom: 90, note: "Mainly sold as combo with Xunantunich" },
      { label: "'Maya Day' Combo (Xunantunich + Cahal Pech)", guests: "2+", perPersonFrom: 145, note: "Our signature 2-ruin package — lunch & all fees included!" },
    ],
    duration: "4 Hours (Single Ruin) · 6 Hours (Maya Day Combo)",
    departureTime: "8:00 AM or 1:00 PM (Flexible)",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena (15 minutes away)",
    heroImage: "/images/xunantunich-maya-ruins.webp",
    galleryImages: [
      "/images/xunantunich-maya-ruins.webp",
      "/images/xunantunich-stucco-frieze.webp",
      "/images/cahal-pech-maya-ruins.webp",
    ],
    imageAlt: "El Castillo pyramid at Xunantunich and hilltop palaces of Cahal Pech Maya Ruins Belize",
    metaTitle: "Private Xunantunich & Cahal Pech Maya Ruins Tour | San Ignacio Belize",
    metaDescription:
      "Cross the hand-cranked Mopan River ferry to climb El Castillo at Xunantunich (from $95) or book our signature Maya Day combo with Cahal Pech ($145, lunch & fees included).",
    tagline: "Cross a hand-cranked river ferry to climb 130-foot El Castillo at Xunantunich, then wander the shaded royal hilltop courtyards of Cahal Pech.",
    overview: [
      "Perched high above the Mopan River just 15 minutes from San Ignacio, Xunantunich ('Maiden of the Rock') begins with a charming crossing on Belize's historic hand-cranked wooden ferry before ascending into ancient plazas crowned by 130-foot El Castillo and its iconic carved stucco astronomical friezes.",
      "While you can visit Xunantunich ($95/pp) or hilltop Cahal Pech ($90/pp) individually, most travelers pair both into our signature $145 'Maya Day' Private Package—tracing 2,000+ years of Maya architecture from Pre-Classic royal courtyards at Cahal Pech to Classic-era hilltop grandeur at Xunantunich, complete with all entrance fees, authentic Belizean lunch, and cold bottled water.",
    ],
    highlights: [
      "Cross the iconic hand-cranked Mopan River cable ferry in San Jose Succotz",
      "Climb El Castillo (130 ft) for sweeping 360° views across Belize and Guatemala",
      "Pair with Cahal Pech ('Maya Day' Package — $145/pp) to experience two contrasting Maya cities in one relaxed day",
      "Authentic Belizean lunch, all archaeological site entrance fees & cold bottled water included",
      "Flexible morning or afternoon departures tailored to your schedule",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup & Mopan River Ferry", detail: "Short 15-minute scenic drive west from San Ignacio and crossing aboard the historic hand-cranked cable ferry." },
      { time: "8:30 AM", title: "Guided Exploration of Xunantunich", detail: "Walk Plazas A, B, and C, inspect ancient carved stucco friezes, and climb El Castillo at your own pace." },
      { time: "11:30 AM", title: "Authentic Belizean Lunch", detail: "Sit down for fresh traditional Belizean cuisine and cold drinks." },
      { time: "12:45 PM", title: "Cahal Pech Maya Ruins & Museum (Maya Day Combo)", detail: "Explore Belize's oldest shaded hilltop royal acropolis overlooking San Ignacio before private hotel drop-off." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "All Xunantunich (& Cahal Pech on Maya Day package) entrance fees",
      "Authentic Belizean lunch & cold bottled water",
      "San Ignacio / Santa Elena hotel pickup & drop-off",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Comfortable walking shoes, hat, sunscreen, breathable clothes, and camera/phone"],
    faqs: [
      {
        question: "Should we book Cahal Pech by itself or as the 'Maya Day' combo with Xunantunich?",
        answer: "We highly recommend combining them into our $145 'Maya Day' package! Because Cahal Pech is right in San Ignacio and Xunantunich is only 15 minutes away, pairing both with lunch gives you two completely different Maya eras in one effortless day.",
      },
    ],
    reviews: [
      {
        author: "Colin M.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "Guides are amazing, tours are first class, and their knowledge of culture, jungle, traditions, and the Maya sites' history is exceptional. 100% recommend CMATours.",
      },
      {
        author: "Kathryn K.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "Amazingly fun and educational tour. Highly recommend CMA! The guides are excellent and very knowledgeable—a wonderful adventure for teens through older adults.",
      },
    ],
  },
  {
    slug: "belize-cave-tubing-zipline-tour",
    name: "Private Belize Cave Tubing & Rainforest Zip Lining (Full-Day Activity)",
    shortTitle: "Cave Tubing & Zip Lining",
    category: "Caving & Underworld",
    mostBookedRank: 4,
    privacyBadge: "100% Private · #4 Most Booked",
    privacyNote:
      "100% private guide & AC vehicle—never tied into a 20-person cruise-ship chain! Book Cave Tubing standalone (from $125/pp) or add Zip Lining (+$45/pp) or Belize Zoo (+$45/pp) for an epic full day.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather/River-Closure Guarantee.",
    startingPriceUsd: 125,
    otaTypicalUsd: 195,
    priceTiers: [
      { label: "Cave Tubing Standalone", guests: "2+", perPersonFrom: 125, note: "All fees, lunch, tubes, gear, towels & water included" },
      { label: "Cave Tubing + Zip Lining (Full Day)", guests: "2+", perPersonFrom: 170, note: "Includes +$45/pp Rainforest Zip Line canopy course!" },
      { label: "Cave Tubing + Belize Zoo Add-On", guests: "2+", perPersonFrom: 170, note: "Includes +$45/pp Belize Zoo wildlife stop!" },
    ],
    duration: "5–6 Hours (Tubing) · 7 Hours (Full Day w/ Zip Line)",
    departureTime: "8:00 AM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena (or en route from BZE Airport!)",
    heroImage: "/images/cave-tubing-nohoch-cheen.webp",
    galleryImages: [
      "/images/cave-tubing-nohoch-cheen.webp",
      "/images/cave-tubing-river-group.webp",
      "/images/ziplining-belize-rainforest.webp",
    ],
    imageAlt: "Private Belize cave tubing and rainforest ziplining adventure at Nohoch Che'en",
    metaTitle: "Private Belize Cave Tubing & Zip Lining from San Ignacio | CMATours",
    metaDescription:
      "Float privately through Nohoch Che'en limestone caves (from $125) and add Rainforest Zip Lining (+$45) or Belize Zoo (+$45). All fees, lunch, gear, towels & water included!",
    tagline: "Soar above the jungle canopy on thrilling rainforest ziplines, then drift effortlessly beneath sparkling stalactites in Nohoch Che'en.",
    overview: [
      "\"Butts up!\" calls your guide as the spring-fed Caves Branch River carries your tube beneath cathedral limestone arches into the ancient Mayan underworld of Nohoch Che'en. Unlike crowded cruise excursions that chain 20 strangers together, your CMATours experience is 100% private—giving families, kids, and couples an unhurried float with all entrance fees, authentic Belizean lunch, helmets, headlamps, tubes, water, and fresh towels included.",
      "Turn it into a full-day adrenaline rush by adding Rainforest Zip Lining (+$45/pp) right at the reserve—or pair Cave Tubing with a stop at The Belize Zoo (+$45/pp) on the way back to San Ignacio or en route from BZE Airport!",
    ],
    highlights: [
      "100% private guide & AC transport—zero waiting on big cruise groups",
      "Add Rainforest Zip Lining (+$45/pp) for Belize's ultimate full-day jungle & river combo ($170/pp)",
      "Optional Belize Zoo wildlife add-on (+$45/pp) right off the George Price Highway",
      "Safe, unforgettable adventure for families with kids (ages 5+) and first-time cavers",
      "All entrance fees, authentic Belizean lunch, tubes, helmets, headlamps, towels & bottled water included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup from San Ignacio", detail: "Scenic 1-hour drive east along the George Price Highway to Nohoch Che'en Caves Branch Archaeological Reserve." },
      { time: "9:15 AM", title: "Rainforest Canopy Zip Lining (Full-Day Add-On)", detail: "Harness up with certified canopy rangers and glide across treetop platforms overlooking the river and limestone cliffs." },
      { time: "10:45 AM", title: "Jungle Walk & Private Cave Tubing Float", detail: "Easy 35-minute shaded rainforest walk, followed by ~1.5 hours drifting gently through glittering illuminated river caves." },
      { time: "1:00 PM", title: "Fresh Towels, Authentic Belizean Lunch & Return", detail: "Dry off with provided towels, enjoy a hot Belizean lunch & cold water, and cruise privately back to San Ignacio." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "All Nohoch Che'en entrance fees (& Zip Line / Belize Zoo fees when added)",
      "Heavy-duty inner tubes, life vest, helmet, headlamp & fresh towels",
      "Authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: [
      "Closed-toe water shoes or secure sandals/sneakers (rentals available on site if needed)",
      "Swimsuit, quick-dry clothes, and a dry change of clothes (towels provided!)",
      "Waterproof phone pouch (cameras/GoPros ARE allowed!)",
    ],
    faqs: [
      {
        question: "Can we add the Belize Zoo to our Cave Tubing tour?",
        answer: "Yes! We offer the Belize Zoo specifically as a $45 USD/person add-on paired with either Cave Tubing or a private BZE Airport / Water Taxi transfer.",
      },
      {
        question: "Is Cave Tubing safe for young kids or non-swimmers?",
        answer: "Yes—fitted life vests and sturdy tubes are provided, the current is gentle, and your private guide stays right beside your family the whole time.",
      },
    ],
    reviews: [
      {
        author: "Compass Family (4 Guests)",
        source: "Peek · 5.0★ Family Review",
        rating: 5,
        quote: "My family of 4 (kids ages 6 & 9) had an incredible tour touring the Mayan Underworld! Damian made sure everyone felt completely safe and had a blast.",
      },
      {
        author: "Vince G.",
        source: "Peek · 5.0★ Review",
        rating: 5,
        quote: "Bring sturdy water shoes—Damian was amazing! So informative and relaxed compared to the giant cruise-ship crowds.",
      },
    ],
  },
  {
    slug: "tikal-day-tour-from-san-ignacio",
    name: "Private Tikal Maya Ruins Day Tour from San Ignacio (Guatemala)",
    shortTitle: "Tikal in Guatemala",
    category: "Maya Ruins",
    mostBookedRank: 5,
    privacyBadge: "100% Private · #5 Most Booked",
    privacyNote:
      "Seamless 100% private cross-border excursion from San Ignacio to UNESCO World Heritage Tikal—personal border escort, private transport, licensed Tikal guide, park tickets & lunch included.",
    cancellationNote: "Free cancellation or rescheduling up to 72 hours before departure (cross-border coordination). 30% card deposit or full payment.",
    startingPriceUsd: 165,
    otaTypicalUsd: 245,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 195, note: "100% private border escort, Tikal ticket & lunch" },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 175, note: "100% private border escort, Tikal ticket & lunch" },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 165, note: "Huge savings vs. $250+ OTA private rates" },
    ],
    duration: "9–10 Hours (Full Day)",
    departureTime: "6:30 AM – 7:00 AM",
    difficulty: "Moderate",
    pickupArea: "San Ignacio / Santa Elena (20 min from Guatemala border)",
    heroImage: "/images/tikal-guatemala-day-tour.webp",
    galleryImages: [
      "/images/tikal-guatemala-day-tour.webp",
      "/images/tikal-temple-pyramids.webp",
      "/images/tour-guests-maya-temple.webp",
    ],
    imageAlt: "Towering ancient Maya pyramids of Tikal National Park visited on a private day tour from San Ignacio Belize",
    metaTitle: "Private Tikal Day Tour from San Ignacio Belize | Seamless Border Crossing",
    metaDescription:
      "Visit UNESCO World Heritage Tikal National Park in Guatemala on a stress-free 100% private day trip from San Ignacio. Park fees, lunch & border escort included. From $165 USD.",
    tagline: "Stand above the Petén jungle canopy atop 200-foot Temple IV at UNESCO World Heritage Tikal—just 2 hours from San Ignacio with personal border escort.",
    overview: [
      "Staying in San Ignacio puts you just 20 minutes from the Belize–Guatemala western border—making a day trip to Tikal National Park one of Central America's greatest bucket-list experiences. Towering above emerald rainforest filled with spider monkeys, howler monkeys, and toucans, Tikal's Great Plaza and Temple IV are truly awe-inspiring.",
      "CMATours removes every bit of border stress: we escort you personally through Belize departure and Guatemala entry, pair you with a dedicated private AC vehicle and licensed Tikal guide, include park entrance tickets, sit-down lunch, and cold bottled water, and return you smoothly to your San Ignacio hotel.",
    ],
    highlights: [
      "100% private cross-border tour starting at $165/pp (vs. $245+ on big booking sites)",
      "Personal step-by-step escort through the Belize–Guatemala border",
      "Climb Temple IV for the iconic panoramic canopy view featured in Star Wars",
      "Explore the Great Plaza (Temples I & II), Mundo Perdido, and Temple V",
      "Tikal National Park entrance fees, fresh sit-down lunch & bottled water included",
    ],
    itinerary: [
      { time: "6:45 AM", title: "Private Pickup in San Ignacio", detail: "Early start to beat both border lines and afternoon heat—just 20 minutes to the Benque Viejo / Melchor border." },
      { time: "7:15 AM", title: "Assisted Border Crossing", detail: "Personal walk-through at Belize exit & Guatemala entry ($20 USD cash Belize exit fee paid directly to immigration)." },
      { time: "9:30 AM", title: "Private Guided Tikal Exploration", detail: "3.5–4 unhurried hours exploring shaded jungle trails, Great Plaza, Lost World, and Temple IV with wildlife spotting." },
      { time: "1:30 PM", title: "Sit-Down Lunch & Return", detail: "Enjoy a hot lunch inside the park before smooth assisted border return to San Ignacio by late afternoon." },
    ],
    included: [
      "100% private AC vehicles on both sides of the border",
      "Dedicated private licensed Tikal National Park guide",
      "Tikal National Park entrance fees",
      "Fresh sit-down lunch & cold bottled water",
      "Personal border-crossing escort",
    ],
    notIncluded: [
      "Belize border exit fee ($20 USD / $40 BZD cash per person paid directly at immigration)",
      "Guide & driver gratuities (optional)",
    ],
    whatToBring: [
      "Original valid Passport (6+ months validity required)",
      "$20 USD cash per person in clean bills for Belize border exit fee",
      "Breathable walking shoes, light clothing, hat, sunscreen, bug spray & camera",
    ],
    faqs: [
      {
        question: "Do US or Canadian citizens need a visa for Tikal?",
        answer: "No advance visa is needed—just your original valid passport plus $20 USD cash for the Belize exit fee (zero fee to re-enter Belize).",
      },
      {
        question: "Is the border crossing safe and easy?",
        answer: "Yes! Our team escorts you personally through every step and uses vetted private tourist vehicles on both sides.",
      },
    ],
    reviews: [
      {
        author: "Cynthia",
        source: "Verified Guest · Full-Week Cayo Trip",
        rating: 5,
        quote: "Doing our private day trips out of San Ignacio with Classic Maya Adventure Tours made every crossing and temple visit feel effortless, safe, and deeply personal.",
      },
    ],
  },
  {
    slug: "belize-birding-tour-san-ignacio",
    name: "Private Belize Birding Expedition (Custom Locations & Hours)",
    shortTitle: "Belize Birding Tour",
    category: "Birding & Culture",
    mostBookedRank: 6,
    privacyBadge: "100% Private · #6 Most Booked",
    privacyNote:
      "100% private birding tailored to your target life-list species, preferred birding habitat, and duration—led by co-founder Agusto Ixtecoc & our specialist birding guides.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 95,
    otaTypicalUsd: 135,
    priceTiers: [
      { label: "Half-Day Local Cayo Birding (4–5 hrs)", guests: "2+", perPersonFrom: 95, note: "Final price depends on birding sites & hours requested" },
      { label: "Full-Day Multi-Habitat Birding (7–8 hrs)", guests: "2+", perPersonFrom: 135, note: "Includes entrance fees, lunch & bottled water" },
      { label: "Custom Avid Birder Multi-Day Route", guests: "1–6", perPersonFrom: 95, note: "WhatsApp Wilton with your target species list!" },
    ],
    duration: "Custom (Half-Day Dawn to Full-Day)",
    departureTime: "5:30 AM – 6:00 AM (Peak Dawn Chorus)",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena & Cayo Jungle Lodges",
    heroImage: "/images/belize-birding-tour.webp",
    galleryImages: [
      "/images/belize-birding-tour.webp",
      "/images/roseate-spoonbill-belize-birds.webp",
      "/images/hero-san-ignacio-belize-jungle.webp",
    ],
    imageAlt: "Spotting tropical birds including Keel-Billed Toucans and Trogons on a private Belize birding tour",
    metaTitle: "Private Belize Birding Tours from San Ignacio | Agusto Ixtecoc | CMATours",
    metaDescription:
      "Spot Keel-Billed Toucans, Scarlet Macaws, Trogons & Motmots on a 100% private birding tour from San Ignacio. Custom routes & hours starting at $95 USD. Fees, lunch & water included.",
    tagline: "Track Belize's 590+ bird species—from Keel-Billed Toucans and Collared Aracaris to Scarlet Macaws—at your exact pace and preferred habitats.",
    overview: [
      "Belize's Cayo District is a birder's paradise where lowland broadleaf jungle, river valleys, Mayan ruins, and Mountain Pine Ridge highlands converge within 45 minutes of San Ignacio. Whether you're a casual nature lover hoping for your first Keel-Billed Toucan or a serious life-lister targeting Orange-breasted Falcons, King Vultures, and Scarlet Macaws, our private birding tours adapt completely to you.",
      "Co-founder Agusto Ixtecoc and our licensed birding guides know the exact morning roosts, fruiting trees, and quiet trails across Cayo. Because every birder has different goals, pricing starts at $95 USD/person and adjusts transparently based on the birding sites you want to explore and how many hours you'd like in the field—with entrance fees, lunch, and bottled water included.",
    ],
    highlights: [
      "100% private birding pace—spend as long as you want photographing each sighting",
      "Customize habitat focus: Mountain Pine Ridge, El Pilar, Aguacate Lagoon, Cahal Pech, or Macal River trails",
      "Target Belize icons: Keel-Billed Toucan, Blue-Crowned Motmot, Slaty-Tailed Trogon, Oropendolas & Scarlet Macaws (seasonal)",
      "All reserve entrance fees, authentic Belizean lunch & cold bottled water included",
    ],
    itinerary: [
      { time: "5:45 AM", title: "Dawn Pickup in San Ignacio", detail: "Meet your private birding guide right before sunrise to catch the peak rainforest dawn chorus." },
      { time: "6:15 AM", title: "Primary Habitat Birding Walk", detail: "Explore quiet forest edges, riverbanks, or pine ridge overlooks tailored to your target list." },
      { time: "10:30 AM", title: "Secondary Hotspot / Breakfast or Lunch", detail: "Continue to a second micro-habitat or enjoy authentic Belizean cuisine & cold bottled water before return." },
    ],
    included: [
      "100% private AC vehicle & specialist local Belizean birding guide",
      "All reserve & park entrance fees",
      "Authentic Belizean lunch (or hearty morning meal for early half-day) & cold bottled water",
      "San Ignacio / Santa Elena hotel pickup & drop-off",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Binoculars / spotting camera, neutral-colored breathable clothing, closed-toe walking shoes, and bug spray"],
    faqs: [
      {
        question: "How is the price for a private Birding Tour determined?",
        answer: "Birding starts at $95 USD/person and adjusts depending on which birding locations you want to visit (e.g., local San Ignacio trails vs. Mountain Pine Ridge or Aguacate Lagoon) and how many hours you'd like to spend birding. Message Wilton with your target birds for an exact custom quote!",
      },
    ],
    reviews: [
      {
        author: "Verified Cayo Birding Guests",
        source: "CMATours Homepage Review · 5.0★",
        rating: 5,
        quote: "We found the guides at CMATours to be excellent, with a thorough knowledge of the area, the wildlife, and the Mayan sites. If you are birders, these folks are great guides!",
      },
    ],
  },
  {
    slug: "atm-cave-tour-belize",
    name: "ATM Cave Tour (Actun Tunichil Muknal)",
    shortTitle: "ATM Cave (Xibalba)",
    category: "Caving & Underworld",
    isSemiPrivate: true,
    privacyBadge: "Private Transport · Max-6 Pre-Booked Cave Group",
    privacyNote:
      "Your round-trip AC transportation from San Ignacio is 100% private. At the Tapir Mountain trailhead, per Belize Institute of Archaeology rules, you join a small pre-booked cave group capped at 6 guests led by certified ATM specialist guides (including Chiko & Pedro).",
    cancellationNote:
      "Advance pre-booking is required (daily permits sell out early). Cancellations carry a 50% refund because certified ATM cave guides and park permits are charged upfront upon booking. 100% Weather/River-Closure Guarantee applies if park officials close the cave.",
    startingPriceUsd: 160,
    otaTypicalUsd: 185,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 170, note: "100% private round-trip transport + max-6 cave group" },
      { label: "Small Private Party", guests: "3–4", perPersonFrom: 165, note: "100% private round-trip transport + max-6 cave group" },
      { label: "Family / Group (5–6 Guests)", guests: "5–6", perPersonFrom: 160, note: "Max 6 guests per certified ATM cave permit" },
    ],
    duration: "7–8 Hours (Full Day)",
    departureTime: "7:30 AM – 8:00 AM",
    difficulty: "Active / Challenging",
    pickupArea: "San Ignacio / Santa Elena Hotels (Out-of-district pickups quoted custom)",
    heroImage: "/images/atm-cave-belize-tour.webp",
    galleryImages: [
      "/images/atm-cave-belize-tour.webp",
      "/images/atm-cave-underworld.webp",
      "/images/jungle-cave-sinkhole.webp",
    ],
    imageAlt: "Exploring the ancient Mayan underworld river entrance on an ATM Cave tour from San Ignacio Belize",
    metaTitle: "ATM Cave Tour from San Ignacio Belize | Private Transport | CMATours",
    metaDescription:
      "Book your Actun Tunichil Muknal (ATM) Cave tour from San Ignacio. 100% private round-trip transport + small max-6 pre-booked cave group. All fees, lunch, gear & towels included. From $160 USD.",
    tagline: "Journey into Xibalba—the sacred Maya cave ranked #1 by National Geographic—with private hotel transport and small-group max-6 cave access.",
    overview: [
      "Actun Tunichil Muknal (ATM Cave) is Belize's most extraordinary living archaeological museum. Deep inside Tapir Mountain Nature Reserve, you'll hike 45 minutes through lush rainforest, wade across three clear jungle streams, swim into the dramatic cave mouth, and climb into dry upper chambers holding 1,000-year-old ceremonial Maya pottery and calcified skeletal remains—including the famed Crystal Maiden.",
      "Because Belize's Institute of Archaeology strictly caps daily permits and requires specially licensed ATM guides (such as our trusted ATM specialists Chiko and Pedro), advance pre-booking is essential. With CMATours, your round-trip AC vehicle transport from San Ignacio remains 100% private while your cave group is strictly capped at 6 guests—with all entrance fees, authentic Belizean lunch, caving gear, fresh towels, and cold bottled water included.",
    ],
    highlights: [
      "100% private round-trip AC vehicle pickup & drop-off at your San Ignacio / Cayo hotel",
      "Small capped cave group (maximum 6 guests) with certified ATM specialist guides (Chiko / Pedro)",
      "45-minute jungle hike with 3 river crossings and a refreshing cave-mouth swim",
      "Explore sparkling stalactites, ancient Maya pottery, and sacred ceremonial chambers",
      "All entrance fees, authentic Belizean lunch, helmet, headlamp, fresh towels & bottled water included",
    ],
    itinerary: [
      { time: "7:45 AM", title: "Private Pickup in San Ignacio", detail: "Your CMATours driver picks your party up directly from your hotel in a spotless AC vehicle—zero waiting on other hotels." },
      { time: "8:45 AM", title: "Jungle Trail & River Crossings", detail: "Arrive at Tapir Mountain Nature Reserve, gear up with helmets/headlamps, and hike 45 minutes across three jungle streams." },
      { time: "9:45 AM", title: "Enter the Mayan Underworld (Xibalba)", detail: "Swim ~15 feet into the cave entrance, then spend ~3 hours wading, climbing boulders, and ascending in socks into the sacred Artifact Chamber." },
      { time: "1:30 PM", title: "Fresh Towels & Authentic Belizean Lunch", detail: "Hike back to the trailhead, dry off with provided towels, change into dry clothes, and enjoy a hearty Belizean lunch & cold water." },
      { time: "3:30 PM", title: "Private Drop-Off at Your Hotel", detail: "Relax on the scenic private drive back to San Ignacio or Santa Elena." },
    ],
    included: [
      "100% private round-trip AC transportation (San Ignacio / Santa Elena)",
      "Certified ATM Cave specialist guide (Chiko / Pedro — max 6 guests in cave)",
      "All Tapir Mountain park & archaeological entrance fees",
      "Helmet, headlamp, safety gear & fresh towels",
      "Authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)", "Out-of-district pickup surcharge (quoted custom)"],
    whatToBring: [
      "Closed-toe sturdy water shoes or sneakers that can get soaked (NO flip-flops or open sandals)",
      "Extra pair of clean socks (mandatory inside the dry Artifact Chamber)",
      "Swimsuit worn under quick-dry shorts and t-shirt + dry change of clothes (towels provided!)",
      "Note: NO cameras, GoPros, or phones are permitted inside ATM Cave per Belize law",
    ],
    faqs: [
      {
        question: "Why is ATM Cave partial-private instead of 100% private inside the cave?",
        answer: "Belize's Institute of Archaeology strictly caps daily ATM permits and licensed guides. With CMATours, your round-trip transportation from San Ignacio remains 100% private, and at the trailhead you join a small pre-booked cave group capped at 6 guests.",
      },
      {
        question: "What is the cancellation policy for ATM Cave?",
        answer: "Because certified ATM cave guides and permits must be paid upfront once booked, ATM Cave cancellations receive a 50% refund. If park officials close the cave due to high river water, you receive a 100% refund or free reschedule/tour swap.",
      },
      {
        question: "Can I bring my phone or GoPro inside ATM Cave?",
        answer: "No—Belize law strictly prohibits all cameras, phones, and GoPros inside ATM Cave to protect the ancient relics. Devices stay safely locked inside your private CMATours vehicle.",
      },
    ],
    reviews: [
      {
        author: "GridGuy",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "The whole day was very professional—picked up right on time in a spotless 4Runner with lunch and cold drinks already onboard. Booking directly with CMATours made the entire experience seamless!",
      },
    ],
  },
  {
    slug: "crystal-cave-belize-tour",
    name: "Private Crystal Cave (Mountain Cow) Extreme Caving & Inland Blue Hole",
    shortTitle: "Crystal Cave Expedition",
    category: "Caving & Underworld",
    privacyBadge: "100% Private Expedition",
    privacyNote: "100% private wilderness caving expedition with a certified adventure guide—raw, crowd-free, and cameras ARE allowed!",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather Guarantee.",
    startingPriceUsd: 135,
    otaTypicalUsd: 175,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 155 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 145 },
      { label: "Private Adventure Group", guests: "5+", perPersonFrom: 135, note: "All fees, lunch, gear & towels included" },
    ],
    duration: "7–8 Hours (Full Day)",
    departureTime: "8:00 AM",
    difficulty: "Active / Challenging",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/crystal-cave-belize.webp",
    galleryImages: [
      "/images/crystal-cave-belize.webp",
      "/images/blue-hole-inland-belize.webp",
      "/images/jungle-cave-sinkhole.webp",
    ],
    imageAlt: "Ancient Maya pottery and crystal stalactites inside Crystal Cave Belize",
    metaTitle: "Private Crystal Cave Tour Belize + Inland Blue Hole | CMATours",
    metaDescription:
      "Explore Belize's wild Crystal Cave in St. Herman's Blue Hole National Park—ancient Maya artifacts, glittering crystals & Inland Blue Hole swim. Fees, lunch, gear & towels included. From $135 USD.",
    tagline: "Scramble into glittering crystal chambers and untouched Maya fire pits—finished with a refreshing swim in St. Herman's Inland Blue Hole.",
    overview: [
      "Located inside St. Herman's Blue Hole National Park along the lush Hummingbird Highway, Crystal Cave (Mountain Cow Cave) is Belize's premier off-the-beaten-path caving adventure. If you want raw jungle caving free of crowds—and want to photograph real ancient Maya cave pottery (cameras ARE permitted here!)—Crystal Cave is unforgettable.",
      "After a steep 50-minute rainforest hike, descend into massive crystal-lined caverns filled with calcified columns, ancient pottery shards, and obsidian blades. Afterward, rinse off with a swim in the sapphire-blue waters of the Inland Blue Hole cenote—with all entrance fees, caving gear, authentic Belizean lunch, cold water, and fresh towels included.",
    ],
    highlights: [
      "100% private expedition—often the only group inside the entire cave",
      "Cameras ARE allowed (unlike ATM Cave!) to photograph real ancient Maya cave relics",
      "Wash off the adventure mud with a swim in St. Herman's Inland Blue Hole (towels provided!)",
      "All entrance fees, helmets, headlamps, safety gear, authentic Belizean lunch & bottled water included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup & Hummingbird Highway Drive", detail: "Scenic 1.25-hour drive from San Ignacio through karst mountains to Blue Hole National Park." },
      { time: "9:30 AM", title: "Rainforest Ridge Hike & 3-Hour Cave Exploration", detail: "50-minute jungle hike to the sinkhole entrance, then scramble through crystal halls and ancient Maya fire pits." },
      { time: "2:00 PM", title: "Inland Blue Hole Swim, Towels & Belizean Lunch", detail: "Swim in the cool cenote, dry off with fresh towels, and enjoy a hearty Belizean lunch before returning to San Ignacio." },
    ],
    included: [
      "100% private AC vehicle & certified caving guide",
      "St. Herman's Blue Hole & Crystal Cave entrance fees",
      "Helmet, headlamp, safety gear & fresh towels",
      "Authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Sturdy hiking shoes that can get muddy, clothes you don't mind getting muddy, swimsuit, and dry change of clothes (towels provided!)"],
    faqs: [
      {
        question: "How does Crystal Cave compare to ATM Cave?",
        answer: "ATM Cave involves river wading/swimming with a strict camera ban, while Crystal Cave is drier mud/rock scrambling with steeper climbs, almost zero crowds, and cameras ARE allowed!",
      },
    ],
    reviews: [
      {
        author: "Amber M.",
        source: "Peek · 5.0★ Review",
        rating: 5,
        quote: "Best tour company we have ever used! I cannot say enough good things about this team—attentive, deeply knowledgeable, and made our cave adventure unforgettable.",
      },
    ],
  },
  {
    slug: "san-ignacio-culture-chocolate-tour",
    name: "Private 'San Ignacio Day': Market, Maya Chocolate, Iguanas & Cahal Pech",
    shortTitle: "San Ignacio Day (Chocolate & Culture)",
    category: "Birding & Culture",
    privacyBadge: "100% Private Local Immersion",
    privacyNote: "100% private cultural day in the heart of San Ignacio—all entrance fees, chocolate workshop, lunch & bottled water included.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 115,
    otaTypicalUsd: 145,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 125 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 120 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 115, note: "All fees, chocolate making & lunch included" },
    ],
    duration: "5–6 Hours (Full Culture Day)",
    departureTime: "8:30 AM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/san-ignacio-chocolate-culture.webp",
    galleryImages: [
      "/images/san-ignacio-chocolate-culture.webp",
      "/images/maya-village-culture-day.webp",
      "/images/green-iguana-san-ignacio.webp",
    ],
    imageAlt: "Hands-on traditional Maya bean-to-bar chocolate making and San Ignacio Day cultural tour in Belize",
    metaTitle: "Private San Ignacio Day Tour: Maya Chocolate, Iguanas & Market | CMATours",
    metaDescription:
      "Experience our 100% private San Ignacio Day tour: make stone-ground Maya chocolate, explore the Farmers Market, visit the Green Iguana Project & Cahal Pech. Fees & lunch included. From $115 USD.",
    tagline: "Grind organic cacao on volcanic stone, taste tropical fruits at the San Ignacio Market, meet endangered Green Iguanas, and tour Cahal Pech.",
    overview: [
      "Belize's heart lives in the flavors, crafts, and traditions of San Ignacio's Maya and Mestizo communities. Our signature 'San Ignacio Day' is the perfect relaxed, 100% private immersion for families, foodies, and travelers wanting a breather between big jungle expeditions.",
      "Sample seasonal tropical fruits at the bustling San Ignacio Farmers Market, roast and stone-grind cacao into traditional Maya chocolate, interact gently with endangered Green Iguanas at the Conservation Project, and explore hilltop Cahal Pech—with all entrance fees, authentic Belizean lunch, and cold bottled water included.",
    ],
    highlights: [
      "Hands-on Maya bean-to-bar chocolate workshop—roast, grind, and sip organic cacao",
      "Guided tasting stroll through the colorful San Ignacio Farmers Market",
      "Up-close encounter at the Green Iguana Conservation Project (kids adore this!)",
      "Explore shaded Cahal Pech Maya Ruins overlooking San Ignacio",
      "All entrance fees, authentic Belizean lunch & cold bottled water included",
    ],
    itinerary: [
      { time: "8:30 AM", title: "San Ignacio Farmers Market", detail: "Sample fresh Belizean tropical fruits, local snacks, and artisan crafts along the Macal River." },
      { time: "10:00 AM", title: "Hands-On Maya Chocolate Making", detail: "Grind roasted cacao beans on a traditional volcanic stone metate and taste spiced Maya chocolate." },
      { time: "11:30 AM", title: "Green Iguana Conservation Project", detail: "Learn about Cayo's vital iguana conservation program and gently interact with rescued green iguanas." },
      { time: "1:00 PM", title: "Authentic Belizean Lunch & Cahal Pech", detail: "Enjoy traditional Belizean cuisine, then wander Cahal Pech's tranquil royal plazas before drop-off." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "Chocolate workshop, Green Iguana Project & Cahal Pech entrance fees",
      "Authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Market souvenirs & guide gratuities (optional)"],
    whatToBring: ["Comfortable walking shoes, light breathable clothing, sunscreen & camera"],
    faqs: [
      {
        question: "Can we also do a traditional Maya Village Culture Day?",
        answer: "Yes! Ask Wilton about our San Antonio Maya Village option where you can make corn tortillas over a hearth and try traditional Maya pottery.",
      },
    ],
    reviews: [
      {
        author: "Colin M.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "Their knowledge of Belizean culture, traditions, wildlife, and history is exceptional. 100% recommend booking with CMATours!",
      },
    ],
  },
  {
    slug: "pontoon-boat-river-tour-belize",
    name: "Private Jungle Pontoon Boat Waterfall River Tour (Vaca Lake)",
    shortTitle: "Pontoon Boat Waterfall Tour",
    category: "Waterfalls & Adventure",
    privacyBadge: "100% Private River Cruise",
    privacyNote: "Relaxing 100% private pontoon cruise along scenic Vaca Lake canyon—hidden waterfalls, wildlife spotting, grilled lunch, fees & towels included.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 135,
    otaTypicalUsd: 175,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 150 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 140 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 135, note: "All fees, lunch, towels & water included" },
    ],
    duration: "5–6 Hours (Full Day)",
    departureTime: "8:30 AM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/pontoon-boat-river-tour.webp",
    galleryImages: [
      "/images/pontoon-boat-river-tour.webp",
      "/images/hero-river-valley-aerial.webp",
      "/images/mountain-pine-ridge-rio-on-pools.webp",
    ],
    imageAlt: "Private jungle pontoon boat river and waterfall cruise near San Ignacio Belize",
    metaTitle: "Private Jungle Pontoon Boat Waterfall Tour | San Ignacio Belize | CMATours",
    metaDescription:
      "Cruise serene Vaca Lake canyon on a private pontoon boat tour from San Ignacio—spot howler monkeys, swim under secluded waterfalls & enjoy lunch onboard. From $135 USD.",
    tagline: "Glide peacefully through emerald jungle cliffs on Vaca Lake, swim beneath hidden lakeside waterfalls, and enjoy lunch surrounded by nature.",
    overview: [
      "Looking for a scenic, relaxing waterfall day that's easy on the legs and magical for all ages? Our private Jungle Pontoon Boat Tour winds deep into the lush canyon of Vaca Lake along the Macal River, spotting howler monkeys, spider monkeys, iguanas, and tropical birds perched right along the limestone walls.",
      "Anchor right beside three secluded cascading waterfalls where you can swim, jump, or float in cool mountain water—with all entrance fees, authentic Belizean lunch, cold bottled water, and fresh towels included.",
    ],
    highlights: [
      "100% private lakeside relaxation—zero strenuous hiking required",
      "Swim beneath secluded canyon waterfalls accessible only by boat (towels provided!)",
      "Abundant wildlife sightings: monkeys, toucans, crocodiles & soaring raptors",
      "All fees, authentic Belizean lunch & cold bottled water included",
    ],
    itinerary: [
      { time: "8:30 AM", title: "Private Pickup in San Ignacio", detail: "Scenic 35-minute drive through Benque Viejo into the quiet Vaca Lake foothills." },
      { time: "9:30 AM", title: "Canyon Cruise & Hidden Waterfalls", detail: "Board your pontoon boat for wildlife viewing and refreshing swims at secluded jungle waterfalls." },
      { time: "12:30 PM", title: "Lakeside Lunch & Return", detail: "Dry off with fresh towels, savor a freshly prepared Belizean lunch & cold water, and cruise gently back before San Ignacio drop-off." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "Private pontoon boat charter & all entrance fees",
      "Authentic Belizean lunch, fresh towels & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Swimsuit, reef-safe sunscreen, hat, water shoes, and camera"],
    faqs: [
      {
        question: "Is the Pontoon Boat tour good for young kids or grandparents?",
        answer: "Yes! It's one of our favorite multi-generational Cayo tours because there is virtually no hiking required, shaded seating onboard, and calm freshwater waterfall swimming.",
      },
    ],
    reviews: [
      {
        author: "Kathryn K.",
        source: "TripAdvisor · 5.0★ Review",
        rating: 5,
        quote: "A fun, relaxing adventure for teens through older adults! The CMATours guides are attentive, knowledgeable, and take care of every detail.",
      },
    ],
  },
  {
    slug: "horseback-riding-xunantunich-belize",
    name: "Private Horseback Riding Adventure to Xunantunich Maya Ruins",
    shortTitle: "Horseback Riding Tour",
    category: "Waterfalls & Adventure",
    privacyBadge: "100% Private Trail Ride",
    privacyNote: "100% private horseback riding along tranquil Mopan River jungle trails—all entrance fees, lunch & bottled water included.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 115,
    otaTypicalUsd: 150,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 130 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 120 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 115, note: "All fees, lunch & bottled water included" },
    ],
    duration: "4–5 Hours",
    departureTime: "8:00 AM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/horseback-riding-cayo.webp",
    galleryImages: [
      "/images/horseback-riding-cayo.webp",
      "/images/xunantunich-maya-ruins.webp",
      "/images/hero-san-ignacio-belize-jungle.webp",
    ],
    imageAlt: "Private horseback riding along jungle trails toward Xunantunich Maya Ruins in Belize",
    metaTitle: "Private Horseback Riding Tour to Xunantunich | San Ignacio Belize | CMATours",
    metaDescription:
      "Ride healthy, gentle horses along Mopan River jungle trails straight to Xunantunich Maya Ruins on a 100% private tour from San Ignacio. All fees, lunch & water included. From $115 USD.",
    tagline: "Saddle up on gentle, well-cared-for Belizean horses and ride shaded riverbank trails right to the foothills of Xunantunich Maya Ruins.",
    overview: [
      "Trade pavement for quiet jungle bridle paths on our 100% private Horseback Riding adventure near San Ignacio. Suitable for complete beginners and experienced riders alike, our calm, well-loved horses carry you past tropical pastures, ceiba trees, and sparkling bends of the Mopan River toward the majestic limestone ridge of Xunantunich.",
      "Every horseback riding tour includes private hotel transport, all entrance fees, authentic Belizean lunch, and cold bottled water.",
    ],
    highlights: [
      "100% private ride matched to your comfort level (beginner-friendly!)",
      "Ride shaded jungle & riverbank trails through the scenic Mopan River valley",
      "Optional guided climb of Xunantunich Maya Ruins included along the route",
      "All entrance fees, authentic Belizean lunch & cold bottled water included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup & Ranch Arrival", detail: "Meet your gentle horses, receive a brief safety orientation, and hit the shaded jungle trail." },
      { time: "9:00 AM", title: "Scenic Riverbank & Rainforest Ride", detail: "Spot tropical birds, iguanas, and towering ceiba trees along the Mopan River." },
      { time: "11:30 AM", title: "Authentic Belizean Lunch & Return", detail: "Enjoy freshly prepared Belizean lunch & cold bottled water before private drop-off in San Ignacio." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "Healthy, gentle horses, saddles & safety orientation",
      "All park/trail entrance fees, authentic Belizean lunch & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Long lightweight pants or riding shorts, closed-toe shoes/boots, sunscreen & bug spray"],
    faqs: [
      {
        question: "Do I need prior horseback riding experience?",
        answer: "Not at all! The horses are calm, well-trained trail horses, and because your tour is private, our wranglers and guides move at a relaxed walking pace suited to beginners and families.",
      },
    ],
    reviews: [
      {
        author: "Michelle B.",
        source: "Peek · 5.0★ Review",
        rating: 5,
        quote: "Fantastic experience! Book them—every single detail from pickup to lunch was smooth, friendly, and memorable.",
      },
    ],
  },
  {
    slug: "mountain-pine-ridge-waterfalls-tour",
    name: "Private Mountain Pine Ridge Waterfalls: Big Rock Falls, Rio On Pools & Thousand Foot Falls",
    shortTitle: "Mountain Pine Ridge Waterfalls",
    category: "Waterfalls & Adventure",
    privacyBadge: "100% Private Waterfall Day",
    privacyNote: "100% private 4x4 waterfall-chasing day across Belize's highland pine forest—all fees, lunch, towels & bottled water included.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 110,
    otaTypicalUsd: 150,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 125 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 115 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 110, note: "All fees, lunch, towels & water included" },
    ],
    duration: "6–7 Hours (Full Day)",
    departureTime: "8:00 AM",
    difficulty: "Moderate",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/mountain-pine-ridge-rio-on-pools.webp",
    galleryImages: [
      "/images/mountain-pine-ridge-rio-on-pools.webp",
      "/images/hero-san-ignacio-belize-jungle.webp",
      "/images/hero-river-valley-aerial.webp",
    ],
    imageAlt: "Cascading granite waterfalls and natural swimming pools at Rio On Pools in Mountain Pine Ridge Belize",
    metaTitle: "Private Mountain Pine Ridge Waterfalls Tour | Big Rock Falls & Rio On Pools",
    metaDescription:
      "Chase Belize's best inland waterfalls on a 100% private 4x4 tour from San Ignacio: Big Rock Falls, Rio On Pools, Rio Frio Cave & Thousand Foot Falls. Fees, lunch & towels included. From $110 USD.",
    tagline: "Escape to Belize's cool highland granite canyons: swim beneath 150-foot Big Rock Falls, soak in Rio On Pools, and gaze over Thousand Foot Falls.",
    overview: [
      "Trade tropical humidity for fragrant Caribbean pine breezes and thunderous mountain waterfalls! Just 45 minutes south of San Ignacio, the 106,000-acre Mountain Pine Ridge Forest Reserve feels like a hidden highland sanctuary of granite canyons and crystal swimming holes.",
      "In your private CMATours 4x4, gaze over 1,600-foot Thousand Foot Falls, walk through giant Rio Frio Cave, swim beneath the roaring 150-foot curtain of Big Rock Falls, and lounge in the natural rock pools of Rio On Pools—with all entrance fees, authentic Belizean lunch, cold bottled water, and fresh towels included.",
    ],
    highlights: [
      "100% private 4x4 waterfall-hopping adventure at your own relaxed pace",
      "Swim in the refreshing emerald plunge pool below 150-foot Big Rock Falls (towels provided!)",
      "Relax in terraced natural granite jacuzzis at Rio On Pools",
      "Marvel at 1,600-foot Thousand Foot Falls & walk inside massive Rio Frio Cave",
      "All entrance fees, authentic Belizean lunch, fresh towels & cold bottled water included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private 4x4 Departure from San Ignacio", detail: "Climb into the cool highland granite plateau of Mountain Pine Ridge." },
      { time: "9:30 AM", title: "Thousand Foot Falls & Rio Frio Cave", detail: "Take in Central America's tallest waterfall overlook, then stroll beneath towering limestone cave arches." },
      { time: "12:00 PM", title: "Swim & Belizean Lunch at Rio On Pools", detail: "Slide down natural granite pools, dry off with fresh towels, and enjoy authentic Belizean lunch." },
      { time: "1:45 PM", title: "Big Rock Falls", detail: "Descend the wooden stair trail to swim beneath a thunderous 150-foot waterfall before cruising back to San Ignacio by ~3:30 PM." },
    ],
    included: [
      "100% private AC 4x4 vehicle & licensed local Belizean guide",
      "All Mountain Pine Ridge reserve access & entrance fees",
      "Authentic Belizean lunch, fresh towels & cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: ["Water shoes or grippy hiking sandals, swimsuit, dry change of clothes, sunscreen & camera (towels provided!)"],
    faqs: [
      {
        question: "Can we visit Mountain Pine Ridge waterfalls AND Caracol in one day?",
        answer: "Yes! Our #1 most-booked Caracol tour ($145) already includes Rio Frio Cave and Rio On Pools. Pick this dedicated $110 Mountain Pine Ridge tour if you'd like extra swimming time at Big Rock Falls and Thousand Foot Falls without the longer Caracol drive.",
      },
    ],
    reviews: [
      {
        author: "Courtney K.",
        source: "Peek · 5.0★ Review",
        rating: 5,
        quote: "Absolutely recommend!! Spending a private day chasing waterfalls and exploring Cayo with CMATours was the highlight of our Belize vacation.",
      },
    ],
  },
];

// Belize Zoo is strictly a +$45/pp Add-On paired with Cave Tubing or Private Transfers (never sold standalone).
export const BELIZE_ZOO_ADDON = {
  name: "The Belize Zoo Wildlife Stop (Add-On Only)",
  priceUsdPerPerson: 45,
  image: "/images/belize-zoo-wildlife.webp",
  summary:
    "Meet rescued native jaguars, tapirs, spider monkeys, and toucans at 'The Best Little Zoo in the World.' Offered exclusively as a $45 USD/person add-on paired with either our Cave Tubing tour or your private BZE Airport / Water Taxi transfer (all entrance fees included!).",
};

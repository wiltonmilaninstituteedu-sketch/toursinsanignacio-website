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

export interface TourItem {
  slug: string;
  name: string;
  shortTitle: string;
  category: "Caving & Underworld" | "Maya Ruins" | "Waterfalls & Adventure" | "Culture & Wildlife";
  featured: boolean;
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
  // Paste an individual direct card payment link here (Stripe, PayPal, Fygaro, WiPay, etc.) to override SITE.integrations.defaultCardPaymentUrl
  cardPaymentUrl?: string;
}

export const FLAGSHIP_TOURS: TourItem[] = [
  {
    slug: "atm-cave-tour-belize",
    name: "ATM Cave Tour (Actun Tunichil Muknal)",
    shortTitle: "ATM Cave (Xibalba)",
    category: "Caving & Underworld",
    featured: true,
    isSemiPrivate: true,
    privacyBadge: "Private Transport · Max-6 Pre-Booked Cave Group",
    privacyNote:
      "Your round-trip AC transportation from San Ignacio is 100% private. At the Tapir Mountain trailhead, per Belize Institute of Archaeology rules, you join a small pre-booked cave group capped at 6 guests with a specially licensed ATM guide.",
    cancellationNote:
      "Advance pre-booking is required (daily permits sell out weeks ahead in peak season). Cancellations carry a 50% refund because certified ATM cave guides and park permits are charged upfront upon booking. 100% Weather/River-Closure Guarantee applies if park officials close the cave.",
    startingPriceUsd: 135,
    otaTypicalUsd: 165,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 145, note: "Private round-trip transport included" },
      { label: "Small Private Party", guests: "3–4", perPersonFrom: 140, note: "Private round-trip transport included" },
      { label: "Family / Group", guests: "5–6", perPersonFrom: 135, note: "Max 6 guests per cave permit group" },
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
      "Book your Actun Tunichil Muknal (ATM) Cave tour directly from San Ignacio. 100% private round-trip transport + small max-6 pre-booked cave group. Prices start at $135 USD.",
    tagline: "Journey into Xibalba—the sacred Maya cave ranked #1 by National Geographic—with private hotel transport and small-group cave access.",
    overview: [
      "Actun Tunichil Muknal (ATM Cave) is Belize's most extraordinary living museum. Deep inside Tapir Mountain Nature Reserve, you'll hike 45 minutes through lush rainforest, wade across three crystal-clear jungle streams, swim into the dramatic cathedral-like cave mouth, and climb into dry upper chambers holding 1,000-year-old ceremonial Maya pottery and calcified skeletal remains—including the famed Crystal Maiden.",
      "Because Belize's Institute of Archaeology strictly caps daily permits and requires certified ATM cave guides, advance pre-booking is essential. With CMATours, you skip crowded hotel-hopping shuttle vans: your round-trip transport from San Ignacio is 100% private, and you enter the cave in a small capped group of no more than 6 guests.",
    ],
    highlights: [
      "100% private round-trip AC vehicle pickup & drop-off at your San Ignacio / Cayo hotel",
      "Small capped cave group (maximum 6 guests) with a licensed ATM archaeologist-trained guide",
      "45-minute jungle hike with 3 shallow river crossings and a refreshing cave-mouth swim",
      "Explore sparkling stalactites, ancient Maya pottery, and sacred ceremonial chambers",
      "Fresh Belizean picnic lunch, bottled water, snacks, helmet, and headlamp included",
    ],
    itinerary: [
      { time: "7:45 AM", title: "Private Pickup in San Ignacio", detail: "Your CMATours driver picks your party up directly from your hotel or villa in an AC 4Runner or van—no waiting on other hotels." },
      { time: "8:45 AM", title: "Jungle Trail & River Crossings", detail: "Arrive at Tapir Mountain Nature Reserve, gear up with helmets/headlamps, and hike 45 minutes through the rainforest across three knee-to-waist-deep streams." },
      { time: "9:45 AM", title: "Enter the Mayan Underworld (Xibalba)", detail: "Swim ~15 feet across the cool spring pool into the cave entrance, then spend ~3 hours wading, climbing boulders, and ascending in socks into the sacred Artifact Chamber." },
      { time: "1:30 PM", title: "Belizean Picnic Lunch & Dry Clothes", detail: "Hike back to the trailhead, change into dry clothes, and enjoy an authentic Belizean lunch with cold drinks and local fruit." },
      { time: "3:30 PM", title: "Private Drop-Off at Your Hotel", detail: "Relax on the scenic private drive back to San Ignacio or Santa Elena." },
    ],
    included: [
      "100% private round-trip AC transportation (San Ignacio / Santa Elena)",
      "Licensed ATM Cave specialist guide (max 6 guests in cave)",
      "All Tapir Mountain park & archaeological entrance fees",
      "Helmet, headlamp, and safety gear",
      "Authentic Belizean lunch, snacks, and bottled water",
    ],
    notIncluded: [
      "Guide gratuities (optional)",
      "Out-of-district pickup surcharge (Belize City / Belmopan / Placencia quoted custom)",
    ],
    whatToBring: [
      "Closed-toe sturdy water shoes or sneakers that can get soaked (NO flip-flops or open sandals)",
      "Extra pair of socks (mandatory inside the dry Artifact Chamber to protect the limestone floor)",
      "Swimsuit worn under quick-dry shorts and t-shirt",
      "Complete change of dry clothes & towel (stays safely locked in your private CMATours vehicle)",
      "Note: NO cameras, GoPros, or phones are permitted inside ATM Cave per Belize law",
    ],
    faqs: [
      {
        question: "Why is ATM Cave partial-private instead of 100% private inside the cave?",
        answer: "Belize's Institute of Archaeology strictly limits daily ATM permits and licensed cave guides. To keep your rate fair while guaranteeing a seamless experience, CMATours provides 100% private round-trip transportation for your party, and at the trailhead you join a small pre-booked cave group strictly capped at 6 guests.",
      },
      {
        question: "What is the cancellation policy for ATM Cave?",
        answer: "Because certified ATM cave guides and permits must be reserved and paid upfront, ATM Cave cancellations receive a 50% refund. However, if park officials close the cave due to high river water, you receive a 100% refund or free reschedule/tour swap.",
      },
      {
        question: "Can I bring my phone or GoPro inside ATM Cave?",
        answer: "No. After a tourist accidentally dropped a camera onto an ancient skull years ago, the Belize Institute of Archaeology strictly banned all cameras, phones, and GoPros inside the cave. You can safely lock your devices in our private vehicle.",
      },
      {
        question: "How physically demanding is the ATM Cave tour?",
        answer: "Moderate to active: expect a 45-minute flat jungle hike each way, brief swimming at the cave entrance (life jackets available on request), wading through chest-deep water, and climbing a few slick rocks/ladders. Minimum height is 40 inches (approx. age 6+).",
      },
    ],
  },
  {
    slug: "caracol-maya-ruins-tour",
    name: "Private Caracol Maya Ruins, Rio Frio Cave & Rio On Pools",
    shortTitle: "Caracol + Waterfalls",
    category: "Maya Ruins",
    featured: true,
    privacyBadge: "100% Private Tour",
    privacyNote: "Your own private AC 4x4/van and dedicated Ixtecoc family guide for the entire day—set your own pace at every temple and waterfall.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure. 30% card deposit or full payment.",
    startingPriceUsd: 125,
    otaTypicalUsd: 175,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 145 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 135 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 125, note: "Best per-person value" },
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
      "Explore Belize's largest ancient Maya city—Caracol—plus Rio Frio Cave and Rio On Pools waterfalls on a 100% private tour from San Ignacio. Prices start at $125 USD.",
    tagline: "Climb Caana—still the tallest man-made structure in Belize—deep inside the Chiquibul jungle, then cool off in Mountain Pine Ridge waterfalls.",
    overview: [
      "Hidden deep within the Chiquibul Forest Reserve, Caracol was once a mighty Maya metropolis of over 120,000 inhabitants that famously defeated rival Tikal. Standing atop Caana ('Sky Place') at 141 feet high, you look out across endless untouched rainforest canopy with howler monkeys echoing below and almost zero crowds.",
      "Because this tour is 100% private with CMATours, we depart early in a comfortable AC 4x4, pause whenever wildlife crosses the Mountain Pine Ridge road, explore the towering archway of Rio Frio Cave, and finish with a refreshing swim in the natural granite jacuzzis of Rio On Pools.",
    ],
    highlights: [
      "100% private full-day expedition—never rushed by a tour bus schedule",
      "Climb Caana ('Sky Place'), the tallest Maya temple in Belize, and explore massive plazas",
      "Walk through the dramatic 65-foot limestone arches of Rio Frio Cave",
      "Swim and relax in the cascading natural rock pools of Rio On Pools",
      "Spot oscillating pine-to-broadleaf rainforest wildlife with Damian or Agusto",
    ],
    itinerary: [
      { time: "7:30 AM", title: "Private Hotel Pickup", detail: "Depart San Ignacio heading south into the scenic Mountain Pine Ridge Forest Reserve as the landscape shifts from tropical jungle to cool Caribbean pine forest." },
      { time: "9:30 AM", title: "Guided Exploration of Caracol", detail: "Spend 2.5–3 hours exploring the Astronomical Plaza, Ball Court, Baroque stucco masks, and climbing Caana with your private guide." },
      { time: "12:30 PM", title: "Traditional Belizean Picnic Lunch", detail: "Enjoy freshly prepared Belizean stew chicken, rice & beans, coleslaw, fried plantains, and cold drinks right beneath the jungle canopy." },
      { time: "2:00 PM", title: "Rio Frio Cave", detail: "Walk into one of Belize's most photogenic open-air river caves, featuring massive stalactites and sunlit sandy riverbanks." },
      { time: "3:00 PM", title: "Swim at Rio On Pools", detail: "Cool off in terraced granite pools and mini waterfalls before your private return to San Ignacio around 4:30 PM." },
    ],
    included: [
      "100% private AC 4x4 vehicle & licensed local Belizean guide",
      "All Caracol & Mountain Pine Ridge entrance fees",
      "Authentic Belizean picnic lunch, snacks, and cold bottled water",
      "Hotel pickup and drop-off in San Ignacio / Santa Elena",
    ],
    notIncluded: [
      "Guide gratuities (optional)",
      "Out-of-district pickup surcharge (quoted custom)",
    ],
    whatToBring: [
      "Comfortable walking/hiking shoes with good grip for stone temple steps",
      "Swimsuit & towel for Rio On Pools",
      "Bug spray, reef-safe sunscreen, hat, and sunglasses",
      "Camera / phone (fully allowed at Caracol & waterfalls!)",
    ],
    faqs: [
      {
        question: "How is the road to Caracol now?",
        answer: "Major stretches of the Caracol road have been upgraded and paved in recent years, making the drive much smoother and faster than it used to be—and our spotless private AC 4x4 vehicles keep the entire journey comfortable.",
      },
      {
        question: "Can we still climb the temples at Caracol?",
        answer: "Yes! Unlike many ruins in Mexico, visitors can still climb to the very top of Caana (141 feet) for breathtaking 360-degree views of the Chiquibul rainforest.",
      },
      {
        question: "Is Caracol good for kids or older travelers?",
        answer: "Yes. Because our tour is 100% private, we tailor walking speed, shade breaks, and swimming time at Rio On Pools specifically to your family's energy level.",
      },
    ],
  },
  {
    slug: "tikal-day-tour-from-san-ignacio",
    name: "Private Tikal Maya Ruins Day Tour from San Ignacio (Guatemala)",
    shortTitle: "Tikal (Guatemala)",
    category: "Maya Ruins",
    featured: true,
    privacyBadge: "100% Private Cross-Border Tour",
    privacyNote: "Seamless private border escort from San Ignacio to Tikal National Park—your own transport, private Guatemalan/Belizean guide coordination, and zero tour-bus delays.",
    cancellationNote: "Free cancellation or rescheduling up to 72 hours before departure (border & cross-border guide coordination). 30% card deposit or full payment.",
    startingPriceUsd: 165,
    otaTypicalUsd: 245,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 195 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 175 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 165, note: "Save big vs. $250+ OTA private rates" },
    ],
    duration: "9–10 Hours (Full Day)",
    departureTime: "6:30 AM – 7:00 AM",
    difficulty: "Moderate",
    pickupArea: "San Ignacio / Santa Elena (20 minutes from the Guatemala border)",
    heroImage: "/images/tikal-guatemala-day-tour.webp",
    galleryImages: [
      "/images/tikal-guatemala-day-tour.webp",
      "/images/tikal-temple-pyramids.webp",
      "/images/tour-guests-maya-temple.webp",
    ],
    imageAlt: "Towering ancient Maya pyramids of Tikal National Park visited on a private day tour from San Ignacio Belize",
    metaTitle: "Private Tikal Day Tour from San Ignacio Belize | Seamless Border Crossing",
    metaDescription:
      "Visit UNESCO World Heritage Tikal National Park in Guatemala on a stress-free 100% private day trip from San Ignacio, Belize. Prices start at $165 USD.",
    tagline: "Stand above the emerald jungle canopy at UNESCO World Heritage Tikal—just 2 hours from San Ignacio with seamless private border escort.",
    overview: [
      "Staying in San Ignacio puts you just 20 minutes from the Belize–Guatemala western border—making a day trip to Tikal National Park one of the most unforgettable bucket-list experiences in Central America. Towering 200+ feet above the Petén rainforest, Tikal's iconic temples (Temple I, Temple II, and Temple IV—featured in Star Wars) are surrounded by spider monkeys, keel-billed toucans, and coatimundis.",
      "Crossing an international border can feel intimidating on your own. CMATours handles every step smoothly: we walk you personally through Belize exit immigration and Guatemala entry, pair you with a dedicated private vehicle and licensed Tikal guide, include park tickets and lunch, and bring you safely back to San Ignacio by late afternoon.",
    ],
    highlights: [
      "100% private day trip—usually $240–$260/person elsewhere, starting at $165 with CMATours",
      "Personal step-by-step escort through the Belize–Guatemala border crossing",
      "Climb Temple IV for the famous panoramic view above the rainforest canopy",
      "Explore the Great Plaza (Temple I & II), Mundo Perdido, and Temple V",
      "Abundant wildlife sightings: spider monkeys, howler monkeys, toucans, and ocellated turkeys",
    ],
    itinerary: [
      { time: "6:45 AM", title: "Private Pickup in San Ignacio", detail: "Meet your CMATours team early to beat both border lines and midday heat. Just a 20-minute drive to the Benque Viejo / Melchor border." },
      { time: "7:15 AM", title: "Assisted Border Crossing", detail: "We walk with you through Belize departure and Guatemala immigration (passport required; $20 USD Belize exit fee paid directly at border)." },
      { time: "9:30 AM", title: "Arrive at Tikal National Park", detail: "Begin your 3.5–4 hour private guided exploration of Tikal's shaded jungle trails, Great Plaza, Lost World, and Temple IV viewpoints." },
      { time: "1:30 PM", title: "Guatemalan Lunch inside the Park", detail: "Sit down for a fresh hot lunch at a shaded restaurant near the park entrance before browsing local Mayan artisan crafts." },
      { time: "4:30 PM", title: "Border Return & San Ignacio Drop-Off", detail: "Smooth assisted return into Belize and direct drop-off at your San Ignacio hotel." },
    ],
    included: [
      "100% private AC transportation on both sides of the border",
      "Dedicated private licensed tour guide inside Tikal National Park",
      "Tikal National Park entrance ticket (150 Quetzales value included)",
      "Fresh sit-down lunch & bottled water",
      "Personal border-crossing escort and logistics handling",
    ],
    notIncluded: [
      "Belize border exit fee ($20 USD / $40 BZD per person, paid in cash at immigration)",
      "Guide & driver gratuities (optional)",
    ],
    whatToBring: [
      "Original valid Passport (required—must have 6+ months validity)",
      "$20 USD cash per person for Belize border exit fee (clean bills preferred)",
      "Breathable walking shoes, light moisture-wicking clothing, hat & sunscreen",
      "Insect repellent and camera/binoculars",
    ],
    faqs: [
      {
        question: "Do US citizens need a visa to visit Tikal from Belize?",
        answer: "No! US, Canadian, UK, and EU passport holders do not need an advance visa for Guatemala—just a valid passport. You will pay the $20 USD Belize exit fee in cash at the border (no fee to re-enter Belize).",
      },
      {
        question: "Is it safe to cross the border to Tikal on a day trip?",
        answer: "Yes—thousands of travelers make this day trip from San Ignacio every month. With CMATours, you are personally escorted through immigration and travel exclusively in vetted private tourist vehicles.",
      },
      {
        question: "Can we visit Tikal as part of a 4- or 5-day mainland Belize package?",
        answer: "Absolutely! Tikal pairs wonderfully with ATM Cave and Caracol in our 5-Day Ultimate Mainland Belize + Tikal Package, unlocking automatic $50 bundle savings.",
      },
    ],
  },
  {
    slug: "xunantunich-maya-ruins-tour",
    name: "Private Xunantunich Maya Ruins (+ Optional Cahal Pech Combo)",
    shortTitle: "Xunantunich Ruins",
    category: "Maya Ruins",
    featured: true,
    privacyBadge: "100% Private Tour",
    privacyNote: "100% private half-day tour (or combine with Cahal Pech, Cave Tubing, or Barton Creek for a full-day private adventure).",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure. 30% card deposit or full payment.",
    startingPriceUsd: 80,
    otaTypicalUsd: 110,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 95 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 85 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 80, note: "Add Cahal Pech or Cave Tubing for full-day savings" },
    ],
    duration: "3.5–4 Hours (Half Day) · Optional Full-Day Combo",
    departureTime: "8:00 AM or 1:00 PM (Flexible!)",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena (15 minutes away)",
    heroImage: "/images/xunantunich-maya-ruins.webp",
    galleryImages: [
      "/images/xunantunich-maya-ruins.webp",
      "/images/xunantunich-stucco-frieze.webp",
      "/images/cahal-pech-maya-ruins.webp",
    ],
    imageAlt: "El Castillo pyramid at Xunantunich Maya Ruins near San Ignacio Belize",
    metaTitle: "Private Xunantunich Maya Ruins Tour | San Ignacio Belize | CMATours",
    metaDescription:
      "Cross the hand-cranked Mopan River ferry and climb El Castillo at Xunantunich with a private local family guide. Half-day & full-day combos from $80 USD.",
    tagline: "Cross a hand-cranked river ferry and climb 130-foot El Castillo for sweeping views across Belize and Guatemala—just 15 minutes from San Ignacio.",
    overview: [
      "Perched on a limestone ridge above the Mopan River, Xunantunich ('Maiden of the Rock') is Cayo's most iconic and accessible Maya ceremonial center. Your adventure starts by crossing the sparkling turquoise river on Belize's beloved hand-cranked wooden ferry before ascending into ancient royal plazas.",
      "With Damian, Agusto, or Wilton guiding your private group, you'll decipher the intricate astronomical stucco friezes on El Castillo (130 feet high), hear the local legend of the Stone Woman, and easily combine Xunantunich with Cahal Pech, Cave Tubing, or Barton Creek Cave for an unforgettable full day.",
    ],
    highlights: [
      "Cross the historic hand-cranked Mopan River ferry in San Jose Succotz",
      "Climb El Castillo (130 ft) for panoramic views overlooking Belize and Guatemala",
      "Inspect remarkably preserved ancient Maya stucco carvings depicting sun & moon gods",
      "Flexible morning or afternoon departure—easy half-day fit for arrival/departure days",
      "Popular Add-On: Upgrade to 'Maya Day' with Cahal Pech Ruins & local lunch",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Hotel Pickup", detail: "Short 15-minute scenic drive west from San Ignacio along the Mopan River valley." },
      { time: "8:20 AM", title: "Hand-Cranked River Ferry", detail: "Cross the Mopan River on the famous cable ferry and drive up the shaded jungle hill to the Visitor Center." },
      { time: "8:45 AM", title: "Private Guided Ruins Exploration", detail: "Walk through Plazas A, B, and C, the Ball Court, and climb El Castillo with deep storytelling and unhurried photo stops." },
      { time: "11:15 AM", title: "Optional Lunch / Cahal Pech Add-On", detail: "Return directly to your San Ignacio hotel—or continue to Cahal Pech Mayan Ruins, Cave Tubing, or Barton Creek Cave." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "Xunantunich archaeological site entrance fees",
      "Bottled water and light local snacks",
      "Hotel pickup & drop-off in San Ignacio / Santa Elena",
    ],
    notIncluded: [
      "Lunch (included automatically when upgrading to any Full-Day Combo)",
      "Guide gratuities (optional)",
    ],
    whatToBring: [
      "Comfortable sneakers or walking sandals",
      "Sunscreen, hat, sunglasses, and light breathable clothing",
      "Camera / phone",
    ],
    faqs: [
      {
        question: "Can we combine Xunantunich with Cave Tubing or Barton Creek Cave?",
        answer: "Yes! Xunantunich + Cave Tubing and Xunantunich + Barton Creek Cave are two of our most popular full-day private combos, saving you money compared to booking separately.",
      },
      {
        question: "Should I visit Xunantunich or Caracol?",
        answer: "If you have time, do both! Xunantunich is only 15 minutes from town (great half-day or combo), while Caracol is a massive lost city deep in the jungle paired with Rio Frio Cave and Rio On Pools waterfalls.",
      },
    ],
  },
  {
    slug: "belize-cave-tubing-zipline-tour",
    name: "Private Belize Cave Tubing (+ Optional Rainforest Zipline)",
    shortTitle: "Cave Tubing + Zipline",
    category: "Caving & Underworld",
    featured: true,
    privacyBadge: "100% Private Guide & Vehicle",
    privacyNote: "Float through ancient limestone caves with your own private guide—never tied into a massive 20-person cruise-ship chain!",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather/River-Closure Guarantee.",
    startingPriceUsd: 95,
    otaTypicalUsd: 135,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 115, note: "+$45/pp to add Rainforest Ziplining" },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 105, note: "+$45/pp to add Rainforest Ziplining" },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 95, note: "Great for kids ages 5+ & multi-gen families" },
    ],
    duration: "5–6 Hours (Cave Tubing) · 6.5 Hours w/ Zipline",
    departureTime: "8:00 AM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena (or en route from BZE Airport!)",
    heroImage: "/images/cave-tubing-nohoch-cheen.webp",
    galleryImages: [
      "/images/cave-tubing-nohoch-cheen.webp",
      "/images/cave-tubing-river-group.webp",
      "/images/ziplining-belize-rainforest.webp",
    ],
    imageAlt: "Private cave tubing through illuminated limestone caverns at Nohoch Che'en Belize",
    metaTitle: "Private Belize Cave Tubing & Zipline from San Ignacio | CMATours",
    metaDescription:
      "Float through the sacred Nohoch Che'en caves with your own private family guide—and add jungle ziplining or do it en route from BZE Airport. Prices start at $95 USD.",
    tagline: "Drift effortlessly beneath sparkling stalactites in Nohoch Che'en—and optionally soar over the rainforest canopy on Belize's premier zipline.",
    overview: [
      "\"Butts up!\" calls Damian as the cool, spring-fed Caves Branch River carries your tube beneath soaring limestone arches into the ancient Mayan underworld of Nohoch Che'en. After an easy 35-minute shaded rainforest walk where your guide shares local medicinal plant lore, you settle into comfortable inner tubes with headlamps illuminating glittering crystal walls.",
      "Unlike crowded cruise-ship tours that chain 20 strangers together, your CMATours experience is 100% private—giving families, kids, and couples an unhurried float at your own rhythm. Want extra adrenaline? Add 6 thrilling rainforest canopy zipline runs right at the reserve—or schedule this tour right on your arrival drive from BZE Airport to San Ignacio!",
    ],
    highlights: [
      "100% private guide & AC transport—zero waiting on big cruise groups",
      "Safe, relaxing adventure ideal for families with kids (ages 5+) and first-time cavers",
      "Optional add-on: Soar above the jungle canopy on 6 thrilling zipline cables",
      "Pro Travel Hack: Can be added directly on your BZE Airport ↔ San Ignacio transfer day!",
      "All tubes, life vests, helmets, headlamps, towels, water, and snacks included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup from San Ignacio", detail: "Scenic 1-hour drive east along the George Price Highway to Nohoch Che'en Caves Branch Archaeological Reserve." },
      { time: "9:15 AM", title: "Optional Rainforest Ziplining", detail: "If selected, harness up with certified canopy rangers and fly across 6 platforms suspended high above the limestone cliffs and river." },
      { time: "10:45 AM", title: "Jungle Walk & Cave Tubing Float", detail: "Easy 35-minute flat trail walk along the river, then ~1.5 hours drifting gently through cathedral-sized river caverns with headlamps glowing." },
      { time: "1:00 PM", title: "Local Belizean Lunch Stop & Return", detail: "Change into dry clothes, grab delicious Belizean lunch (included on full-day combos), and cruise privately back to San Ignacio." },
    ],
    included: [
      "100% private AC transportation & licensed local guide",
      "Nohoch Che'en park entrance fees",
      "Heavy-duty inner tubes, life vest, helmet, headlamp & towels",
      "Bottled water & local snacks (plus Belizean lunch on Zipline combo)",
    ],
    notIncluded: [
      "Rainforest Zipline add-on (+$45 USD/person if selected)",
      "Guide gratuities (optional)",
    ],
    whatToBring: [
      "Water shoes or secure closed-toe sandals/sneakers (rentals available on site if needed)",
      "Swimsuit, quick-dry clothes, and a dry change of clothes",
      "Waterproof phone pouch (cameras/GoPros ARE allowed here!)",
    ],
    faqs: [
      {
        question: "Is Cave Tubing safe for young kids or non-swimmers?",
        answer: "Yes! Every guest receives a fitted life vest and inner tube, the river current is gentle, and your private guide stays right alongside your family the entire time (minimum height 40 inches / ~5 years old).",
      },
      {
        question: "Can we do Cave Tubing on our way from Belize Airport (BZE) to San Ignacio?",
        answer: "Yes—this is one of our favorite traveler hacks! Nohoch Che'en sits right off the highway between BZE Airport and San Ignacio, and your luggage stays safely locked inside our private AC vehicle while you float.",
      },
    ],
  },
  {
    slug: "barton-creek-cave-butterfly-tour",
    name: "Private Barton Creek Cave Canoeing & Green Hills Butterfly Ranch",
    shortTitle: "Barton Creek + Butterflies",
    category: "Caving & Underworld",
    featured: true,
    privacyBadge: "100% Private Tour",
    privacyNote: "Your own private vehicle, personal guide, and unhurried canoe paddle through ancient ceremonial caves.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather/River-Closure Guarantee.",
    startingPriceUsd: 95,
    otaTypicalUsd: 135,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 115 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 105 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 95 },
    ],
    duration: "5–6 Hours (Half to Full Day)",
    departureTime: "8:30 AM or 1:00 PM",
    difficulty: "Easy",
    pickupArea: "San Ignacio / Santa Elena",
    heroImage: "/images/barton-creek-cave-canoeing.webp",
    galleryImages: [
      "/images/barton-creek-cave-canoeing.webp",
      "/images/barton-creek-paddle.webp",
      "/images/green-hills-butterfly-ranch.webp",
    ],
    imageAlt: "Canoeing inside Barton Creek Cave near San Ignacio Belize with CMATours",
    metaTitle: "Private Barton Creek Cave Canoeing & Butterfly Ranch | San Ignacio Belize",
    metaDescription:
      "Glide by canoe through ancient Maya ceremonial chambers at Barton Creek Cave, drive through a Mennonite village, and visit Green Hills Butterfly Ranch. From $95 USD.",
    tagline: "Glide silently by canoe past glistening stalactites and ancient Maya ledges—paired with Belize's premier Blue Morpho butterfly sanctuary.",
    overview: [
      "Want to experience the awe of Belize's ancient Mayan caves without swimming or strenuous climbing? Barton Creek Cave is pure magic. Your scenic drive passes straight through the horse-and-buggy farmlands of Upper Barton Creek Mennonite community before arriving at a serene emerald creek.",
      "With high-powered lights illuminating cathedral ceilings overhead, your private guide paddles your canoe a full mile inside the cave—pointing out ancient pottery shelves, dramatic limestone draperies, and sparkling calcite formations. Pair it with Green Hills Butterfly Ranch to walk among hundreds of iridescent Blue Morpho butterflies and wild hummingbirds.",
    ],
    highlights: [
      "Zero swimming or hard hiking required—perfect for all ages, families & multi-gen trips",
      "Scenic drive through an authentic traditional Mennonite farming community",
      "Glide 1 mile deep into ancient Maya ceremonial cave chambers by guided canoe",
      "Walk inside Green Hills Butterfly Ranch surrounded by 30+ native Belizean species",
      "Easy half-day combo—or add Xunantunich Maya Ruins for a complete full-day adventure",
    ],
    itinerary: [
      { time: "8:30 AM", title: "Scenic Mennonite Valley Drive", detail: "Depart San Ignacio along rolling green hills and horse-drawn buggies in the Upper Barton Creek community." },
      { time: "9:30 AM", title: "Guided Barton Creek Cave Canoeing", detail: "Board comfortable canoes with life vests and spotlight torches for an unforgettable ~1.5-hour paddle inside the subterranean river." },
      { time: "11:30 AM", title: "Green Hills Butterfly Ranch", detail: "Discover the full life cycle of the iconic Blue Morpho butterfly and enjoy dozens of wild hummingbirds feeding on the veranda." },
      { time: "1:30 PM", title: "Optional Lunch & Return to San Ignacio", detail: "Return to your San Ignacio hotel with the afternoon free—or continue to Xunantunich Ruins." },
    ],
    included: [
      "100% private AC vehicle & licensed local Belizean guide",
      "Barton Creek Cave & Green Hills Butterfly Ranch entrance fees",
      "Canoes, paddles, life vests & cave spotlights",
      "Bottled water & local snacks",
    ],
    notIncluded: [
      "Lunch (stop at a local San Ignacio spot on request)",
      "Guide gratuities (optional)",
    ],
    whatToBring: [
      "Comfortable clothes and water-friendly sandals or sneakers",
      "Camera / phone (allowed inside Barton Creek Cave!)",
      "Light bug spray and swimsuit if you'd like to dip in the cool creek outside the cave",
    ],
    faqs: [
      {
        question: "Do I have to paddle the canoe myself?",
        answer: "Not unless you want to! Your CMATours guide steers and paddles from the stern so you can relax, take photos, and soak in the cave formations.",
      },
      {
        question: "Is Barton Creek a good alternative if ATM Cave is sold out or too strenuous?",
        answer: "Yes! Barton Creek Cave offers authentic ancient Maya cave archaeology and dramatic subterranean scenery with zero swimming or climbing required—making it ideal for kids under 6, seniors, or photography lovers.",
      },
    ],
  },
  {
    slug: "crystal-cave-belize-tour",
    name: "Private Crystal Cave (Mountain Cow) Extreme Caving Expedition",
    shortTitle: "Crystal Cave Expedition",
    category: "Caving & Underworld",
    featured: true,
    privacyBadge: "100% Private Expedition",
    privacyNote: "100% private technical-free wilderness caving with a certified adventure guide—raw, wild, and completely crowd-free.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure + 100% Weather Guarantee.",
    startingPriceUsd: 135,
    otaTypicalUsd: 175,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 155 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 145 },
      { label: "Private Adventure Group", guests: "5+", perPersonFrom: 135 },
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
      "Rappel/descend into Belize's rugged Crystal Cave in St. Herman's Blue Hole National Park—see Maya pottery & crystal chambers, then swim in the Inland Blue Hole. From $135 USD.",
    tagline: "For true thrill-seekers: scramble into glittering crystal chambers and untouched Maya fire pits—finished with a swim in the Inland Blue Hole.",
    overview: [
      "Located inside St. Herman's Blue Hole National Park along the lush Hummingbird Highway, Crystal Cave (Mountain Cow Cave) is Belize's ultimate off-the-beaten-path caving adventure. If you loved ATM Cave—or want something even wilder, drier, and completely free of crowds—Crystal Cave delivers.",
      "After a steep 50-minute rainforest hike, you descend 15 feet into the cave mouth and spend 3 hours navigating mud slides, shimmering crystalline columns, ancient Maya obsidian blades, pottery shards, and skeletal remains. Afterward, rinse off in the sapphire-blue waters of the famous Inland Blue Hole cenote!",
    ],
    highlights: [
      "100% private expedition—often the only group inside the entire cave system",
      "Explore dramatic crystalline formations, cathedral halls, and ancient Maya fire pits",
      "Cameras ARE allowed (unlike ATM Cave!) so you can photograph real Maya cave artifacts",
      "Wash off the adventure mud with a refreshing swim in St. Herman's Inland Blue Hole",
      "Full Belizean picnic lunch, helmets, headlamps, and safety gear included",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private Pickup & Hummingbird Highway Drive", detail: "Scenic 1.25-hour drive from San Ignacio through lush karst mountains to St. Herman's Blue Hole National Park." },
      { time: "9:30 AM", title: "Rainforest Ridge Hike", detail: "Hike 50 minutes up through dense tropical jungle to the dramatic sinkhole entrance of Crystal Cave." },
      { time: "10:30 AM", title: "3-Hour Crystal Cave Exploration", detail: "Descend safely into the subterranean chambers—navigating narrow passages, crystal walls, and sacred Maya artifacts." },
      { time: "2:00 PM", title: "Inland Blue Hole Swim & Lunch", detail: "Dive into the cool turquoise cenote waters to rinse off, change into dry clothes, and enjoy a hearty Belizean lunch before returning to San Ignacio." },
    ],
    included: [
      "100% private AC vehicle & certified caving specialist guide",
      "St. Herman's Blue Hole National Park & Crystal Cave entrance fees",
      "Helmet, headlamp, gloves, and safety harness/rope support",
      "Belizean picnic lunch, snacks, and cold bottled water",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: [
      "Sturdy hiking shoes/boots that can get very muddy",
      "Long lightweight pants or shorts you don't mind getting muddy + swimsuit",
      "Complete change of dry clothes, towel, and bag for muddy gear",
    ],
    faqs: [
      {
        question: "How does Crystal Cave compare to ATM Cave?",
        answer: "ATM Cave involves swimming and river wading (no cameras allowed), whereas Crystal Cave is mostly dry mud/rock scrambling with steeper climbs, far fewer visitors, and cameras ARE allowed!",
      },
    ],
  },
  {
    slug: "san-ignacio-culture-chocolate-tour",
    name: "Private San Ignacio Culture Day: Market, Maya Chocolate, Cahal Pech & Iguanas",
    shortTitle: "Culture, Chocolate & Ruins",
    category: "Culture & Wildlife",
    featured: true,
    privacyBadge: "100% Private Local Immersion",
    privacyNote: "100% private cultural day tailored to foodies, families, and travelers who want the authentic heartbeat of Cayo.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 95,
    otaTypicalUsd: 130,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 110 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 100 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 95 },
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
      "/images/cahal-pech-maya-ruins.webp",
    ],
    imageAlt: "Hands-on traditional Maya bean-to-bar chocolate making tour in San Ignacio Belize",
    metaTitle: "Private San Ignacio Cultural Tour: Maya Chocolate, Market & Cahal Pech",
    metaDescription:
      "Taste authentic Belizean culture on a 100% private San Ignacio day tour: make Maya bean-to-bar chocolate, stroll the Farmers Market, meet green iguanas & tour Cahal Pech. From $95 USD.",
    tagline: "Grind organic cacao on volcanic stone, taste tropical fruits at the San Ignacio Market, meet endangered Green Iguanas, and explore hilltop Cahal Pech.",
    overview: [
      "Belize's magic isn't only in its caves and temples—it lives in the warmth, flavors, and traditions of Cayo's Maya and Mestizo communities. This relaxed, 100% private cultural immersion is the perfect breather day between big jungle expeditions.",
      "Start with tropical fruit tastings and handmade crafts at the vibrant San Ignacio Farmers Market, get hands-on roasting and stone-grinding cacao beans into traditional Maya chocolate (AJAW Chocolate), interact with rescued iguanas at the Green Iguana Conservation Project, and explore the shaded royal courtyards of Cahal Pech Maya Ruins overlooking town.",
    ],
    highlights: [
      "Hands-on Maya bean-to-bar chocolate workshop—roast, grind, and taste organic cacao",
      "Guided tasting walk through the bustling San Ignacio Farmers Market",
      "Up-close encounter at the Green Iguana Conservation Project (kids adore this!)",
      "Explore Cahal Pech—one of the oldest continuously inhabited Maya hilltop palaces in Belize",
      "Optional upgrade: Swap in a traditional San Antonio Maya Village pottery & tortilla-making immersion",
    ],
    itinerary: [
      { time: "8:30 AM", title: "San Ignacio Farmers Market", detail: "Stroll along the Macal River sampling seasonal Belizean fruits, pupusas, and local spices with your guide." },
      { time: "10:00 AM", title: "Hands-On Maya Chocolate Making", detail: "Learn ancient Maya cacao rituals, grind roasted cacao nibs on a traditional stone metate, and sip rich spiced hot chocolate." },
      { time: "11:30 AM", title: "Green Iguana Conservation Project", detail: "Learn about Cayo's vital iguana conservation program and gently interact with friendly green iguanas." },
      { time: "1:00 PM", title: "Authentic Belizean Lunch & Cahal Pech Ruins", detail: "Savor rice & beans or fry jacks, then wander Cahal Pech's tranquil shaded plazas and museum before drop-off." },
    ],
    included: [
      "100% private AC vehicle & local Ixtecoc family guide",
      "Chocolate workshop, Green Iguana Project & Cahal Pech entrance fees",
      "Local market fruit tastings & bottled water",
      "Authentic Belizean lunch",
    ],
    notIncluded: ["Market souvenirs & guide gratuities (optional)"],
    whatToBring: ["Light comfortable clothing, walking shoes, sunscreen, and camera"],
    faqs: [
      {
        question: "Which day of the week is best for the San Ignacio Farmers Market?",
        answer: "Saturday morning is the biggest, most vibrant market day, though the market operates daily and this private cultural tour runs great any day of the week!",
      },
    ],
  },
  {
    slug: "mountain-pine-ridge-waterfalls-tour",
    name: "Private Mountain Pine Ridge Waterfalls: Big Rock Falls, Rio On Pools & Rio Frio Cave",
    shortTitle: "Mountain Pine Ridge Waterfalls",
    category: "Waterfalls & Adventure",
    featured: true,
    privacyBadge: "100% Private Waterfall Day",
    privacyNote: "100% private 4x4 waterfall-chasing day across Belize's dramatic highland pine forest—swim as long as you like.",
    cancellationNote: "Free cancellation or rescheduling up to 48 hours before departure.",
    startingPriceUsd: 110,
    otaTypicalUsd: 145,
    priceTiers: [
      { label: "Couples / 2 Guests", guests: "2", perPersonFrom: 125 },
      { label: "Small Private Group", guests: "3–4", perPersonFrom: 115 },
      { label: "Private Family / Group", guests: "5+", perPersonFrom: 110 },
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
      "Chase Belize's best inland waterfalls on a 100% private 4x4 tour from San Ignacio: 150-foot Big Rock Falls, Rio On Pools, Rio Frio Cave & Thousand Foot Falls. From $110 USD.",
    tagline: "Escape to Belize's cool highland granite canyons: swim beneath 150-foot Big Rock Falls, soak in Rio On Pools, and gaze over Thousand Foot Falls.",
    overview: [
      "Trade tropical humidity for fragrant Caribbean pine breezes and thunderous mountain waterfalls! Just 45 minutes south of San Ignacio, the 106,000-acre Mountain Pine Ridge Forest Reserve feels like a hidden world of red-clay trails, towering granite cliffs, and crystalline swimming holes.",
      "In your private CMATours 4x4, you'll peer over the misty valley of Thousand Foot Falls (Central America's tallest waterfall at 1,600 feet), walk through the giant sandstone arches of Rio Frio Cave, scramble down wooden steps to swim beneath the roaring 150-foot curtain of Big Rock Falls, and lounge in the natural rock pools of Rio On Pools.",
    ],
    highlights: [
      "100% private 4x4 waterfall-hopping adventure at your own relaxed pace",
      "Swim in the refreshing emerald plunge pool below 150-foot Big Rock Falls",
      "Relax in terraced natural granite jacuzzis at Rio On Pools",
      "Marvel at 1,600-foot Thousand Foot Falls & walk inside massive Rio Frio Cave",
      "Belizean picnic lunch & cold drinks served overlooking the pine forest",
    ],
    itinerary: [
      { time: "8:00 AM", title: "Private 4x4 Departure from San Ignacio", detail: "Climb into the highland granite plateau of Mountain Pine Ridge." },
      { time: "9:30 AM", title: "Thousand Foot Falls Overlook", detail: "Take in breathtaking views of Central America's highest waterfall cascading into untouched jungle." },
      { time: "10:45 AM", title: "Rio Frio Cave", detail: "Stroll beneath towering limestone arches and sparkling cave formations." },
      { time: "12:00 PM", title: "Swim & Picnic at Rio On Pools", detail: "Slide down smooth natural granite waterslides, soak in warm pools, and enjoy a freshly packed Belizean lunch." },
      { time: "1:45 PM", title: "Big Rock Falls", detail: "Hike down a short stair trail to swim beneath a thunderous 150-foot waterfall before cruising back to San Ignacio by ~3:30 PM." },
    ],
    included: [
      "100% private AC 4x4 vehicle & local Belizean guide",
      "All Mountain Pine Ridge reserve access",
      "Belizean picnic lunch, snacks, and cold bottled water",
      "San Ignacio / Santa Elena hotel pickup & drop-off",
    ],
    notIncluded: ["Guide gratuities (optional)"],
    whatToBring: [
      "Water shoes or grippy hiking sandals for wet granite rocks",
      "Swimsuit, towel, dry clothes, sunscreen, and camera",
    ],
    faqs: [
      {
        question: "Can we visit Mountain Pine Ridge waterfalls AND Caracol in one day?",
        answer: "Yes! Our Caracol Maya Ruins tour already includes stops at Rio Frio Cave and Rio On Pools. Choose this dedicated Mountain Pine Ridge tour if you'd rather spend a full relaxed day swimming at Big Rock Falls and Thousand Foot Falls without the longer Caracol drive.",
      },
    ],
  },
];

export const ADDITIONAL_EXPERIENCES = [
  {
    name: "Private Belize Birding Expedition",
    startingPriceUsd: 95,
    duration: "Half or Full Day (Early Start)",
    image: "/images/belize-birding-tour.webp",
    description: "Spot Keel-Billed Toucans, Scarlet Macaws, Trogons, and 500+ Belizean bird species with co-founder Agusto Ixtecoc.",
  },
  {
    name: "Private Belize Zoo Wildlife Stop",
    startingPriceUsd: 75,
    duration: "3–4 Hours (or En-Route BZE Stop)",
    image: "/images/belize-zoo-wildlife.webp",
    description: "Meet rescued native jaguars, tapirs, spider monkeys, and harpy eagles at 'The Best Little Zoo in the World'—ideal on airport transfer day!",
  },
  {
    name: "Jungle Rappelling (Black Hole Drop / Waterfalls)",
    startingPriceUsd: 130,
    duration: "Full Day · Thrill-Seekers",
    image: "/images/jungle-rappelling-belize.webp",
    description: "Conquer your fears rappelling into a dramatic jungle sinkhole or down cascading rainforest cliffs with certified safety gear.",
  },
  {
    name: "Private Horseback Riding to Xunantunich",
    startingPriceUsd: 95,
    duration: "4–5 Hours",
    image: "/images/horseback-riding-cayo.webp",
    description: "Ride well-cared-for horses along quiet jungle trails and riverbanks straight to the base of Xunantunich Maya Ruins.",
  },
  {
    name: "Pontoon Boat Waterfall River Tour",
    startingPriceUsd: 115,
    duration: "5–6 Hours",
    image: "/images/pontoon-boat-river-tour.webp",
    description: "Cruise calmly along the serene Vaca Lake canyon spotting wildlife, swimming beneath hidden lakeside waterfalls, and grilling lunch onboard.",
  },
  {
    name: "Cahal Pech Maya Ruins & Museum",
    startingPriceUsd: 65,
    duration: "2–3 Hours (Great Add-On)",
    image: "/images/cahal-pech-maya-ruins.webp",
    description: "Walk through one of Belize's oldest hilltop Maya royal palaces—right above San Ignacio Town, ideal for arrival afternoon.",
  },
];

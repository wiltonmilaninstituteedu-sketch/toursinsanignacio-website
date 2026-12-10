export interface TravelGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  heroImage: string;
  imageAlt: string;
  excerpt: string;
  relatedTourSlug: string;
  relatedTourLabel: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: "atm-cave-belize-complete-guide-rules-footwear",
    title: "ATM Cave Belize Complete Guide (2026): Rules, Footwear, Difficulty & Why You Must Pre-Book",
    metaTitle: "ATM Cave Belize Guide (2026): Rules, Shoes, Camera Ban & Booking Tips",
    metaDescription:
      "Everything Americans need to know before visiting Actun Tunichil Muknal (ATM Cave) from San Ignacio: strict permit limits, required shoes & socks, camera ban, 50% cancellation rule & private transport tips.",
    category: "ATM Cave & Caving",
    readTime: "6 min read",
    publishedDate: "2026-01-15",
    author: "Damian & Wilton Ixtecoc",
    heroImage: "/images/atm-cave-belize-tour.webp",
    imageAlt: "Wading into the jungle river mouth of Actun Tunichil Muknal ATM Cave in Belize",
    excerpt:
      "Planning the #1 bucket-list adventure in Belize? Here are the exact footwear rules, camera ban, fitness reality check, and why waiting until you land in San Ignacio can cost you a spot.",
    relatedTourSlug: "atm-cave-tour-belize",
    relatedTourLabel: "View ATM Cave Tour & Rates (From $160)",
    sections: [
      {
        heading: "1. Why You Must Pre-Book ATM Cave Weeks Ahead",
        paragraphs: [
          "Unlike Maya ruins where you can walk up and buy a ticket at the gate, Actun Tunichil Muknal (ATM Cave) is a strictly protected archaeological monument. Belize's Institute of Archaeology caps daily visitors and allows only specially certified ATM guides (like our licensed ATM specialists Chiko and Pedro) to enter.",
          "During US winter/spring peak travel months (December through April), ATM Cave spots sell out weeks ahead. With CMATours, your round-trip AC transportation from San Ignacio remains 100% private, and at the trailhead you join a small pre-booked cave group capped at 6 guests.",
        ],
      },
      {
        heading: "2. Exact Footwear, Socks & Packing Rules",
        paragraphs: [
          "Park rangers inspect gear before entering the reserve. Showing up in flip-flops or without socks is the #1 mistake travelers make.",
        ],
        bullets: [
          "Closed-toe sturdy water shoes or old sneakers that can get soaked (NO flip-flops or open sandals).",
          "Mandatory clean socks to walk inside the dry upper 'Cathedral' Artifact Chamber.",
          "Zero cameras, GoPros, or phones inside ATM Cave per Belize law (safely locked in your private CMATours vehicle).",
          "Full dry change of clothes (fresh towels, helmet, headlamp, lunch & bottled water are provided by CMATours!).",
        ],
      },
      {
        heading: "3. Honest Cancellation & Weather Policy Check",
        paragraphs: [
          "Because certified ATM cave guides and daily permits are reserved and charged upfront, ATM Cave cancellations carry a 50% refund. However, if park officials close the cave due to high river water, our 100% Weather/River-Closure Guarantee gives you a free reschedule, tour swap, or full refund.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-from-belize-airport-to-san-ignacio",
    title: "How to Get from Belize Airport (BZE) to San Ignacio: Private Transfer vs. Rental Car vs. Bus",
    metaTitle: "Belize Airport (BZE) to San Ignacio Transfer Guide (2026 Costs & Tips)",
    metaDescription:
      "Compare private transfers ($150 flat 1–4 guests), rental cars, and buses from Philip Goldson International Airport (BZE) to San Ignacio—plus the +$45/pp Belize Zoo en-route stop.",
    category: "Trip Logistics & Transfers",
    readTime: "5 min read",
    publishedDate: "2026-01-22",
    author: "Wilton Ixtecoc",
    heroImage: "/images/belize-airport-private-transfer.webp",
    imageAlt: "Private air-conditioned SUV transfer from Belize International Airport to San Ignacio",
    excerpt:
      "San Ignacio is an easy 2-hour drive west of BZE Airport—but should you rent a car, take a shuttle, or book a $150 private transfer with a Belize Zoo stop on the way?",
    relatedTourSlug: "belize-cave-tubing-zipline-tour",
    relatedTourLabel: "Explore Cave Tubing & BZE En-Route Stops",
    sections: [
      {
        heading: "Option 1: Private AC Transfer ($150 Flat for 1–4 Guests)",
        paragraphs: [
          "After clearing customs at Philip Goldson International Airport (BZE), a private transfer gets you to your San Ignacio hotel in ~2 hours with zero stress. At $150 USD flat per private AC vehicle for 1–4 guests (+$15 per additional guest)—and the exact same $150 rate to/from the Belize City Water Taxi or Municipal Airport—a private vehicle for a family or group often costs LESS than shared shuttles.",
        ],
      },
      {
        heading: "Option 2: Renting a Car at BZE Airport (The Hidden Costs)",
        paragraphs: [
          "Rental cars in Belize typically run $90–$130/day once mandatory Belizean liability insurance is added, plus high fuel prices (~$6–$7 USD/gallon). Worse, you still can't drive yourself into ATM Cave, Nohoch Che'en, or across the Guatemala border to Tikal—meaning your rental car sits parked while you're on guided tours.",
        ],
      },
      {
        heading: "The Insider Hack: Add The Belize Zoo En Route (+$45/pp)",
        paragraphs: [
          "Both The Belize Zoo (Mile 29) and Nohoch Che'en Cave Tubing (Mile 37) sit right off the George Price Highway between BZE Airport and San Ignacio. With a private CMATours transfer, your luggage stays safely locked inside our AC vehicle while you explore The Belize Zoo for just $45 USD/person (all entrance fees included!)—saving an entire day of your vacation.",
        ],
      },
    ],
  },
  {
    slug: "tikal-day-trip-from-san-ignacio-border-guide",
    title: "Tikal Day Trip from San Ignacio, Belize: Border Crossing Steps, Fees & Insider Tips",
    metaTitle: "Tikal Day Trip from San Ignacio Belize: 2026 Border Crossing & Tour Guide",
    metaDescription:
      "Step-by-step guide to visiting Tikal National Park in Guatemala on a $165 private day tour from San Ignacio—passports, $20 exit fee, timing, and what to pack.",
    category: "Maya Ruins & Cross-Border",
    readTime: "5 min read",
    publishedDate: "2026-02-04",
    author: "Damian Ixtecoc",
    heroImage: "/images/tikal-guatemala-day-tour.webp",
    imageAlt: "Tikal Temple I in the Grand Plaza visited on a day trip from San Ignacio Belize",
    excerpt:
      "San Ignacio sits just 20 minutes from the Guatemala border—making UNESCO World Heritage Tikal an easy, unforgettable day trip when you know how the crossing works.",
    relatedTourSlug: "tikal-day-tour-from-san-ignacio",
    relatedTourLabel: "View Private Tikal Day Tour (From $165)",
    sections: [
      {
        heading: "How the Belize–Guatemala Border Crossing Works",
        paragraphs: [
          "Many American travelers hesitate to book Tikal because they worry about crossing an international land border. With an experienced local escort, it takes 15–25 minutes. You depart San Ignacio around 6:45 AM, walk through Belize departure immigration, pay the $20 USD ($40 BZD) Belize exit fee in cash, receive your Guatemala entry stamp (no visa needed for US/Canadian citizens), and transfer straight into your private Guatemalan tourist vehicle for the scenic 1.5-hour drive to Tikal.",
        ],
      },
      {
        heading: "Why Go Private Instead of a Shared Tour Bus?",
        paragraphs: [
          "Shared Tikal buses often wait 45+ minutes at the border for 18 passengers to clear customs, then rush through the ruins in midday heat. With CMATours, our 100% private Tikal day trip starts at $165 USD/person (vs. $245+ private elsewhere)—with Tikal entrance tickets, hot sit-down lunch, cold bottled water, and personal border escort all included.",
        ],
      },
      {
        heading: "Quick Tikal Border Checklist",
        paragraphs: ["Double-check these essentials the night before departure:"],
        bullets: [
          "Original valid passport (at least 6 months remaining validity).",
          "$20 USD cash per person in clean, untorn bills for the Belize exit fee.",
          "Breathable walking shoes (expect 4–5 miles on shaded jungle trails and wooden staircases).",
          "Sunscreen, bug spray, hat, and plenty of camera/phone battery.",
        ],
      },
    ],
  },
  {
    slug: "caracol-vs-xunantunich-belize-maya-ruins",
    title: "Caracol vs. Xunantunich: Which Belize Maya Ruins Should You Visit from San Ignacio?",
    metaTitle: "Caracol vs. Xunantunich Belize: Honest Comparison for 2026 Travelers",
    metaDescription:
      "Trying to choose between Caracol ($145 w/ waterfalls) and Xunantunich ($95 solo or $145 Maya Day w/ Cahal Pech)? Compare drive time, temple size, wildlife & difficulty.",
    category: "Maya Ruins",
    readTime: "4 min read",
    publishedDate: "2026-02-12",
    author: "Agusto Ixtecoc",
    heroImage: "/images/caracol-maya-ruins-belize.webp",
    imageAlt: "Caracol Maya Ruins Caana pyramid deep in the Belize rainforest",
    excerpt:
      "Short on days in Cayo? Here's our honest local comparison between Belize's massive jungle metropolis (Caracol) and its iconic hilltop temple (Xunantunich).",
    relatedTourSlug: "caracol-maya-ruins-tour",
    relatedTourLabel: "View Private Caracol + Waterfalls Tour ($145)",
    sections: [
      {
        heading: "Choose Xunantunich (& Cahal Pech 'Maya Day') for Half-Day or Easy Pacing",
        paragraphs: [
          "Located just 15 minutes from San Ignacio across a hand-cranked river ferry, Xunantunich (from $95/pp solo, or $145/pp combined with hilltop Cahal Pech in our signature 'Maya Day' package) is unbeatable for easy access, dramatic stucco carvings, and sweeping views from 130-foot El Castillo.",
        ],
      },
      {
        heading: "Choose Caracol + Rio Frio Cave & Rio On Pools for Raw Jungle Scale + Waterfalls",
        paragraphs: [
          "Caracol ($145/pp) is our #1 most-booked tour for good reason: it's Belize's largest ancient Maya city tucked deep inside the Chiquibul rainforest, home to 141-foot Caana (still the tallest structure in Belize) and paired with Rio Frio Cave and swimming at Rio On Pools waterfalls—all fees, lunch, bottled water, and fresh towels included!",
        ],
      },
    ],
  },
  {
    slug: "ultimate-3-to-5-day-san-ignacio-belize-itinerary",
    title: "The Ultimate 3-, 4- & 5-Day San Ignacio Mainland Belize Itinerary (Local Guide)",
    metaTitle: "3, 4 & 5-Day San Ignacio Belize Itinerary | Local Cayo Guide (2026)",
    metaDescription:
      "How many days do you need in San Ignacio, Belize? Follow our local family-designed 3-, 4-, and 5-day inland itinerary covering Caracol, Barton Creek, ATM Cave, Tikal & BZE transfers.",
    category: "Itineraries & Planning",
    readTime: "6 min read",
    publishedDate: "2026-02-20",
    author: "Wilton Ixtecoc",
    heroImage: "/images/hero-san-ignacio-belize-jungle.webp",
    imageAlt: "Aerial view of Cayo rainforest rivers and jungle adventures near San Ignacio Belize",
    excerpt:
      "Most Americans split Belize between inland jungle and the Caribbean coast. Here's how to maximize 3, 4, or 5 unforgettable inland days in San Ignacio with zero wasted driving.",
    relatedTourSlug: "caracol-maya-ruins-tour",
    relatedTourLabel: "Explore Most-Booked San Ignacio Tours",
    sections: [
      {
        heading: "3 Days in San Ignacio (The Classic Jungle Leg)",
        paragraphs: ["Ideal if you're spending 7 total days in Belize (3 days inland + 4 days on the islands)."],
        bullets: [
          "Day 1: Private BZE Airport pickup ($150 flat 1–4) → add The Belize Zoo (+$45/pp) en route → check in & dinner in San Ignacio.",
          "Day 2: Private Caracol + Rio Frio Cave & Rio On Pools ($145/pp) OR pre-booked ATM Cave ($160/pp).",
          "Day 3: Barton Creek & Green Hills Butterfly ($145/pp) or Maya Day ($145/pp) → private transfer straight to the Belize City Water Taxi ($150 flat 1–4).",
        ],
      },
      {
        heading: "4–5 Days in San Ignacio (Add ATM Cave, Cave Tubing & UNESCO Tikal)",
        paragraphs: [
          "Adding 1–2 extra nights lets you experience BOTH Caracol and ATM Cave without rushing, plus Cave Tubing & Zip Lining ($170/pp), Dawn Birding ($95/pp), or our private cross-border day trip to Tikal National Park ($165/pp) before heading south to Dangriga, Hopkins, or Placencia.",
        ],
      },
    ],
  },
  {
    slug: "private-vs-shared-tours-in-san-ignacio-belize",
    title: "Private vs. Shared Tours in San Ignacio, Belize: Why Private Costs Less Than You Think",
    metaTitle: "Private vs. Shared Tours in San Ignacio Belize | Real Cost Comparison",
    metaDescription:
      "Compare private vs. shared tours in San Ignacio, Belize. Discover why booking directly with CMATours gets you a 100% private tour with lunch, fees & towels at regular-tour rates.",
    category: "Smart Booking Tips",
    readTime: "4 min read",
    publishedDate: "2026-03-01",
    author: "Wilton Ixtecoc",
    heroImage: "/images/tour-guests-maya-temple.webp",
    imageAlt: "Private tour guests exploring ancient Maya temples in Belize with a local family guide",
    excerpt:
      "Most travelers assume private Belize tours cost twice as much—because big booking sites add 20–30% commissions on top of luxury markups. Here's the real math.",
    relatedTourSlug: "barton-creek-cave-butterfly-tour",
    relatedTourLabel: "See Direct Private Tour Rates",
    sections: [
      {
        heading: "How CMATours Delivers 100% Private Tours at Near-Group Prices",
        paragraphs: [
          "When you book on Viator, Booking.com, or resort desks, 20–35% of your ticket goes straight to middleman commissions. Because Classic Maya Adventure Tours is a direct local operator in Santa Elena/San Ignacio with 15+ years in Belize tourism, we pass those savings directly to you—offering 100% private tours (with all fees, lunch, bottled water, caving gear & towels included!) at virtually the same rate others charge for crowded shared vans.",
          "The only exception is ATM Cave due to Belize's strict daily park permit rules—and even on ATM Cave, your round-trip transport remains 100% private while your cave group is strictly capped at 6 guests.",
        ],
      },
    ],
  },
  // --- 6 UPGRADED BEST-PERFORMING LEGACY CMATOURS BLOG POSTS ---
  {
    slug: "san-ignacio-farmers-market-guide",
    title: "San Ignacio Farmers Market Guide: Best Days, Local Foods, Crafts & Shopping Tips",
    metaTitle: "San Ignacio Market Belize Guide (2026): Best Days, Food Stalls & Tips",
    metaDescription:
      "Everything you need to know about visiting the bustling San Ignacio Farmers Market in Belize: why Saturday morning is best, tropical fruits, handmade souvenirs, pupusas & local etiquette.",
    category: "San Ignacio Culture",
    readTime: "4 min read",
    publishedDate: "2026-03-05",
    author: "Wilton Ixtecoc",
    heroImage: "/images/maya-village-culture-day.webp",
    imageAlt: "Colorful local Belizean culture and fresh market stalls in San Ignacio Cayo District",
    excerpt:
      "Open daily along the Macal River—and exploding with color every Saturday morning—the San Ignacio Farmers Market is Cayo's ultimate spot for fresh tropical fruits, pupusas, and handmade Mayan crafts.",
    relatedTourSlug: "san-ignacio-culture-chocolate-tour",
    relatedTourLabel: "Explore 'San Ignacio Day' Culture & Chocolate Tour ($115)",
    sections: [
      {
        heading: "When Is the Best Time to Visit San Ignacio Market?",
        paragraphs: [
          "Located right alongside the Macal River in downtown San Ignacio, the market operates every day of the week, but Saturday morning (6:30 AM – 11:30 AM) is the main event! Farmers, Mennonite families, and Maya artisans travel from villages all across the Cayo District to sell fresh harvest, spices, honey, hot sauces, carved slate, and woven crafts.",
        ],
      },
      {
        heading: "What to Eat & Buy at the Market",
        paragraphs: ["Come hungry and bring small USD or BZD bills!"],
        bullets: [
          "Freshly hacked cold coconut water and seasonal tropical smoothies (soursop, mango, dragon fruit, starfruit).",
          "Hot local breakfast stalls serving Belizean fry jacks, pupusas, tamales, and stew chicken with rice & beans.",
          "Handmade Belizean souvenirs: Maya slate carvings, woven baskets, beaded jewelry, organic cacao & local spices.",
          "Respectful bargaining tip: Prices are already very fair—friendly smiles go far, and supporting local families directly makes a huge difference.",
        ],
      },
    ],
  },
  {
    slug: "traditional-foods-and-drinks-in-belize",
    title: "Traditional Foods & Drinks in Belize: What Every Traveler Must Try in San Ignacio",
    metaTitle: "Traditional Belizean Food & Drinks Guide (Rice & Beans, Fry Jacks, Belikin)",
    metaDescription:
      "Discover Belize's must-try local dishes & drinks—Rice and Beans, Fry Jacks, Tamales/Bollos, Escabeche, Pupusas, Rum Punch & Belikin Beer—plus how every CMATours tour includes authentic Belizean lunch!",
    category: "Belize Food & Culture",
    readTime: "4 min read",
    publishedDate: "2026-03-08",
    author: "Wilton Ixtecoc",
    heroImage: "/images/san-ignacio-chocolate-culture.webp",
    imageAlt: "Authentic Belizean chocolate, cacao, and culinary traditions in San Ignacio",
    excerpt:
      "From coconut-simmered Rice & Beans and warm breakfast Fry Jacks to Travelers Rum Punch and unexported Belikin Beer—here's your delicious guide to eating like a local in Belize.",
    relatedTourSlug: "san-ignacio-culture-chocolate-tour",
    relatedTourLabel: "Taste Local Belize on Our San Ignacio Day Tour ($115)",
    sections: [
      {
        heading: "Must-Try Traditional Belizean Dishes",
        paragraphs: [
          "Belize's cuisine is a mouthwatering crossroads of Maya, Mestizo, Creole, and Garifuna traditions—and one of our favorite perks at CMATours is that an authentic Belizean lunch is included on every single tour!",
        ],
        bullets: [
          "Rice and Beans (The National Dish): Red kidney beans and white rice cooked together in creamy coconut milk, thyme, and garlic—served with recado-spiced stew chicken (or pork/beef), coleslaw or potato salad, and sweet fried plantains.",
          "Fry Jacks: Pillowy golden fried dough served hot for breakfast alongside refried beans, eggs, cheese, bacon, and fresh tropical fruit.",
          "Tamales / Bollos: Seasoned corn masa filled with savory spiced chicken or pork, wrapped and steamed in fragrant plantain leaves.",
          "Escabeche & Cochinita Pibil: Tangy Maya onion-and-vinegar poultry soup (Escabeche) and slow pit-roasted achiote pork (Pibil), plus street-side tacos and Salvadoran-style pupusas.",
        ],
      },
      {
        heading: "Iconic Belizean Drinks",
        paragraphs: [
          "Cool off after a day climbing Caracol or tubing Nohoch Che'en with Belize's two signature drinks: classic Caribbean Rum Punch (made with Belizean Travelers Liquor rum, lime, pineapple, and orange juice) and ice-cold Belikin Beer—Belize's beloved local lager. We don't export our local beer, so make sure to enjoy a cold Belikin while you're here!",
        ],
      },
    ],
  },
  {
    slug: "belize-packing-checklist-san-ignacio",
    title: "Belize Packing Checklist (2026): Exactly What to Pack for San Ignacio, Caves & Ruins",
    metaTitle: "Belize Packing List (2026): What to Pack for San Ignacio, ATM Cave & Jungle",
    metaDescription:
      "Pack smart for inland Belize! Complete checklist for San Ignacio Maya ruins, ATM Cave mandatory shoes & socks, waterfalls, rain gear & Tikal border essentials.",
    category: "Packing & Prep",
    readTime: "4 min read",
    publishedDate: "2026-03-11",
    author: "Wilton Ixtecoc",
    heroImage: "/images/cave-tubing-river-group.webp",
    imageAlt: "Travelers geared up with water shoes and helmets for Belize cave adventures",
    excerpt:
      "Packing for Belize's Cayo jungle is very different from packing for a beach resort. Use our local guide checklist—and skip packing bulky towels, because CMATours provides them!",
    relatedTourSlug: "atm-cave-tour-belize",
    relatedTourLabel: "Check ATM Cave Mandatory Gear & Rates ($160)",
    sections: [
      {
        heading: "Footwear & Clothing Essentials",
        paragraphs: ["The right shoes make or break inland Belize adventures:"],
        bullets: [
          "Closed-toe sturdy water shoes or grippy trail sneakers you don't mind getting wet/muddy (mandatory for ATM Cave & great for Rio On Pools waterfalls).",
          "Extra pair of clean socks (strictly required inside ATM Cave's dry Artifact Chamber).",
          "Quick-dry hiking shorts, lightweight breathable shirts & a swimsuit.",
          "Leave bulky beach towels at home—CMATours provides fresh towels on every water, cave, river & waterfall tour!",
        ],
      },
      {
        heading: "Documents, Money & Jungle Gear",
        paragraphs: ["Keep these in a small daypack (which stays safely locked in your private CMATours vehicle during wet cave tours):"],
        bullets: [
          "Valid passport + $20 USD clean cash per person if taking our private Tikal Guatemala day tour.",
          "Reef-safe sunscreen, DEET or Picaridin bug spray, hat & polarized sunglasses.",
          "Waterproof phone pouch (for Cave Tubing, Barton Creek & waterfalls—note cameras are banned inside ATM Cave).",
          "Light rain poncho if visiting during the lush green season (June–November).",
        ],
      },
    ],
  },
  {
    slug: "visiting-the-belize-zoo-en-route-guide",
    title: "Visiting The Belize Zoo: Why It's the #1 En-Route Stop from BZE Airport to San Ignacio",
    metaTitle: "Visiting The Belize Zoo: $45 En-Route Transfer & Cave Tubing Add-On Guide",
    metaDescription:
      "Meet rescued native jaguars, tapirs, harpy eagles & toucans at The Belize Zoo—located right on the highway between BZE Airport and San Ignacio ($45/pp CMATours add-on).",
    category: "Wildlife & Transfers",
    readTime: "4 min read",
    publishedDate: "2026-03-14",
    author: "Agusto Ixtecoc",
    heroImage: "/images/belize-zoo-wildlife.webp",
    imageAlt: "Native Belizean wildlife at The Belize Zoo located along George Price Highway",
    excerpt:
      "Home to 170+ rescued native Belizean animals in natural jungle habitats, The Belize Zoo sits right at Mile 29—making it the smartest $45 add-on to your BZE airport transfer or Cave Tubing day.",
    relatedTourSlug: "belize-cave-tubing-zipline-tour",
    relatedTourLabel: "Pair Belize Zoo (+$45) with Cave Tubing or Transfer",
    sections: [
      {
        heading: "Why It's Called 'The Best Little Zoo in the World'",
        paragraphs: [
          "Unlike conventional zoos filled with exotic animals from around the globe, The Belize Zoo is a beloved wildlife rescue sanctuary featuring exclusively native Belizean species—including jaguars, Baird's tapirs (Belize's national animal), pumas, ocelots, spider monkeys, keel-billed toucans, scarlet macaws, and harpy eagles—all living in lush shaded forest habitats.",
        ],
      },
      {
        heading: "How to Visit with CMATours (+$45 USD / Person Add-On)",
        paragraphs: [
          "Because The Belize Zoo sits halfway between Belize City and San Ignacio (Mile 29 on the George Price Highway), we never ask you to waste a whole separate day driving back and forth. Instead, we offer The Belize Zoo as a super-convenient $45 USD/person add-on (all entrance fees included!) paired with either your private BZE Airport / Water Taxi transfer ($150 flat 1–4) or our Cave Tubing tour ($125 + $45 = $170/pp)—while your luggage stays safely locked inside our AC vehicle.",
        ],
      },
    ],
  },
  {
    slug: "best-things-to-do-in-san-ignacio-belize",
    title: "Best Things to Do in San Ignacio, Belize (2026 Local Guide)",
    metaTitle: "12 Best Things to Do in San Ignacio, Belize (2026 Local Insider Guide)",
    metaDescription:
      "Discover the top things to do in San Ignacio and the Cayo District of Belize: Caracol, Barton Creek & Butterflies, Xunantunich & Cahal Pech, Cave Tubing, Tikal, ATM Cave & Birding.",
    category: "Destination Guides",
    readTime: "5 min read",
    publishedDate: "2026-03-17",
    author: "Damian & Wilton Ixtecoc",
    heroImage: "/images/xunantunich-maya-ruins.webp",
    imageAlt: "Top things to do in San Ignacio Belize including Xunantunich Maya Ruins and Cayo rainforest",
    excerpt:
      "San Ignacio is the adventure capital of mainland Belize. Here are the top Maya ruins, sacred caves, waterfalls, and cultural experiences our local guides recommend first.",
    relatedTourSlug: "caracol-maya-ruins-tour",
    relatedTourLabel: "Browse All 12 Private San Ignacio Tours",
    sections: [
      {
        heading: "Top 6 Most-Booked Adventures from San Ignacio",
        paragraphs: ["If it's your first time in the Cayo District, start your wishlist right here:"],
        bullets: [
          "1. Caracol Maya Ruins + Rio Frio Cave & Rio On Pools ($145/pp): Climb Belize's tallest Maya temple and swim in granite waterfall pools.",
          "2. Barton Creek Cave Canoeing & Green Hills Butterfly Ranch ($145/pp package · $115 cave solo): Peaceful subterranean canoeing, optional creek swim break & Blue Morpho butterflies.",
          "3. Maya Day — Xunantunich & Cahal Pech ($145/pp package): Hand-cranked river ferry to 130-ft El Castillo + shaded hilltop royal palaces.",
          "4. Cave Tubing & Rainforest Zip Lining ($170/pp full day · $125 tubing solo): Canopy ziplining + private river cave floating.",
          "5. Tikal National Park Day Tour in Guatemala ($165/pp): UNESCO World Heritage pyramids just 20 minutes from the border.",
          "6. Dawn Belize Birding ($95/pp) & Pre-Booked ATM Cave ($160/pp): World-class toucans/trogons and National Geographic's #1 sacred cave.",
        ],
      },
    ],
  },
  {
    slug: "10-things-americans-must-know-before-visiting-belize",
    title: "10 Things Americans Must Know Before Visiting Belize (Currency, Language, Safety & Tips)",
    metaTitle: "10 Things to Know Before Visiting Belize (2026 Guide for US Travelers)",
    metaDescription:
      "Essential Belize travel tips for Americans: English official language, 2:1 USD currency, Central Time zone, weather, tipping, safety, and booking direct inland tours in San Ignacio.",
    category: "Travel Essentials",
    readTime: "5 min read",
    publishedDate: "2026-03-20",
    author: "Wilton Ixtecoc",
    heroImage: "/images/hero-river-valley-aerial.webp",
    imageAlt: "Lush Belize river valley and tropical landscape in Cayo District",
    excerpt:
      "First time flying to Belize from the United States? Here are the 10 practical facts about currency, language, weather, time zones, and smart tour booking that make your trip effortless.",
    relatedTourSlug: "xunantunich-maya-ruins-tour",
    relatedTourLabel: "Start Planning Your Inland Belize Adventures",
    sections: [
      {
        heading: "Quick Belize Country Essentials for US Travelers",
        paragraphs: ["Belize is one of the easiest, friendliest international destinations from the US—only a 2–4 hour direct flight from Houston, Miami, Dallas, Atlanta, Denver, or Los Angeles!"],
        bullets: [
          "1. Official Language is English: Zero language barrier anywhere in Belize (Spanish, Kriol, and Maya languages are also widely spoken).",
          "2. US Dollars Accepted Everywhere (Fixed 2:1 Rate): $1 USD always equals $2 Belize Dollars (BZD)—no need to exchange cash at the airport.",
          "3. Time Zone: Central Standard Time (CST) year-round (Belize does not observe Daylight Saving Time).",
          "4. Direct Flights Land at BZE (Belize City): San Ignacio is just a scenic 2-hour private transfer west ($150 flat for 1–4 guests).",
          "5. Dry vs. Green Season: Dec–May is warm and sunny; June–Nov brings lush waterfalls, fewer crowds, and refreshing brief tropical showers.",
          "6. Pre-Book ATM Cave Early: Daily archaeological permits are strictly capped—lock ATM dates before you fly.",
          "7. Book Direct & Go Private: Booking directly with licensed local San Ignacio operators like CMATours gets you 100% private tours with lunch, fees & towels included for nearly shared-bus prices!",
        ],
      },
    ],
  },
];

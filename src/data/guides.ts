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
      "Everything Americans need to know before visiting Actun Tunichil Muknal (ATM Cave) from San Ignacio: strict permit limits, required shoes & socks, camera ban, and private transport tips.",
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
          "Unlike Maya ruins where you can walk up and buy a ticket at the gate, Actun Tunichil Muknal (ATM Cave) is a strictly protected archaeological monument. Belize's Institute of Archaeology caps the number of daily visitors and allows only a small roster of specially licensed ATM guides to enter the cave.",
          "During US winter/spring peak travel months (December through April) and holidays, ATM Cave spots regularly sell out 1 to 3 weeks in advance. With CMATours, we provide 100% private round-trip AC transportation from your San Ignacio hotel and reserve your spot inside a small capped cave group (maximum 6 guests) at the trailhead.",
        ],
      },
      {
        heading: "2. Exact Footwear, Socks & Packing Rules (Don't Get Turned Away)",
        paragraphs: [
          "Park rangers check gear before you enter the reserve. Showing up in flip-flops or without socks is the #1 mistake first-time visitors make.",
        ],
        bullets: [
          "Closed-toe sturdy shoes that can get completely soaked (old sneakers, Keens, or rugged water shoes—NO flip-flops or Crocs without heel straps).",
          "Mandatory clean socks: Before climbing into the dry upper 'Cathedral' Artifact Chamber, everyone removes shoes and walks in socks to protect the fragile calcite floor and ancient relics.",
          "Zero cameras, GoPros, or phones: All photography devices are banned by Belize law inside ATM Cave. Leave them safely locked inside your private CMATours vehicle.",
          "Full dry change of clothes & towel for after lunch.",
        ],
      },
      {
        heading: "3. Honest Difficulty & Weather Policy Check",
        paragraphs: [
          "You don't need to be an extreme athlete, but you should be comfortable walking 45 minutes on flat jungle trails, crossing 3 waist-deep streams, swimming ~15 feet into the cave entrance (life vests available), and climbing a few slick boulders and a sturdy wooden ladder. Minimum height is 40 inches.",
          "Because ATM Cave is an active river cave, heavy rains can occasionally cause park officials to close access for safety. When you book with CMATours, our 100% Weather/River-Closure Guarantee protects you with a free reschedule, swap to Crystal Cave or Caracol, or full refund.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-from-belize-airport-to-san-ignacio",
    title: "How to Get from Belize Airport (BZE) to San Ignacio: Private Transfer vs. Rental Car vs. Bus",
    metaTitle: "Belize Airport (BZE) to San Ignacio Transfer Guide (2026 Costs & Tips)",
    metaDescription:
      "Compare private transfers, rental cars, and buses from Philip Goldson International Airport (BZE) to San Ignacio—plus the en-route Belize Zoo & Cave Tubing hack.",
    category: "Trip Logistics & Transfers",
    readTime: "5 min read",
    publishedDate: "2026-01-22",
    author: "Wilton Ixtecoc",
    heroImage: "/images/belize-airport-private-transfer.webp",
    imageAlt: "Private air-conditioned SUV transfer from Belize International Airport to San Ignacio",
    excerpt:
      "San Ignacio is an easy 2-hour drive west of BZE Airport—but should you rent a car, take a shuttle, or book a private transfer with a Belize Zoo stop on the way?",
    relatedTourSlug: "belize-cave-tubing-zipline-tour",
    relatedTourLabel: "Explore Private BZE Transfers & En-Route Stops",
    sections: [
      {
        heading: "Option 1: Private AC Transfer (Fastest & Best Value for 2–6 Travelers)",
        paragraphs: [
          "After clearing customs at Philip Goldson International Airport (BZE), a private transfer gets you to your San Ignacio hotel in ~2 hours with zero stress. At $150 USD flat per private AC vehicle for 1–4 guests (+$15 per additional guest), a private transfer for a couple or family often costs LESS than shared per-person shuttles—and you don't wait 90 minutes at the airport for delayed flights.",
        ],
      },
      {
        heading: "Option 2: Renting a Car at BZE Airport (The Hidden Costs)",
        paragraphs: [
          "Rental cars in Belize typically run $85–$130/day once mandatory Belizean liability insurance is added, plus high fuel prices (~$6–$7 USD/gallon). Worse, you still can't drive yourself into ATM Cave, Nohoch Che'en, or across the Guatemala border to Tikal—meaning your rental car sits parked at the hotel while you're on tours anyway.",
        ],
      },
      {
        heading: "The Insider Hack: Turn Transfer Day Into an Adventure Day",
        paragraphs: [
          "Both the world-famous Belize Zoo (Mile 29) and Nohoch Che'en Cave Tubing sit right along the George Price Highway between BZE Airport and San Ignacio. With a private CMATours transfer, your luggage stays safely locked inside our AC vehicle while you meet rescued jaguars and tapirs or float through caves—saving an entire day of your itinerary!",
        ],
      },
    ],
  },
  {
    slug: "tikal-day-trip-from-san-ignacio-border-guide",
    title: "Tikal Day Trip from San Ignacio, Belize: Border Crossing Steps, Fees & Insider Tips",
    metaTitle: "Tikal Day Trip from San Ignacio Belize: 2026 Border Crossing & Tour Guide",
    metaDescription:
      "Step-by-step guide to visiting Tikal National Park in Guatemala on a private day tour from San Ignacio, Belize—passports, $20 exit fee, timing, and what to pack.",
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
          "Many American travelers hesitate to book Tikal because they worry about crossing an international land border. In reality, it takes 15–25 minutes with an experienced local escort. You depart San Ignacio around 6:45 AM, walk through Belize departure immigration, pay the $20 USD ($40 BZD) Belize exit fee in cash, receive your Guatemala entry stamp (no visa needed for US/Canadian citizens), and transfer directly into your private Guatemalan tourist vehicle for the scenic 1.5-hour drive to Tikal.",
        ],
      },
      {
        heading: "Why Go Private Instead of a Shared Tour Bus?",
        paragraphs: [
          "Shared Tikal buses often wait 45+ minutes at the border for 18 passengers to clear customs, then rush through the ruins during the hottest part of the afternoon. With CMATours, our 100% private Tikal day trip starts at $165 USD/person for groups (vs. $250+ private elsewhere)—giving you early morning wildlife sightings, shaded trails, and unhurried time atop Temple IV.",
        ],
      },
      {
        heading: "Quick Tikal Border Checklist",
        paragraphs: ["Double-check these four essentials the night before departure:"],
        bullets: [
          "Original valid passport (at least 6 months remaining validity).",
          "$20 USD cash per person in clean, untorn bills for the Belize exit fee.",
          "Breathable walking shoes (you'll walk 4–5 miles on jungle paths and wooden temple staircases).",
          "Sunscreen, bug spray, hat, and plenty of phone/camera storage.",
        ],
      },
    ],
  },
  {
    slug: "caracol-vs-xunantunich-belize-maya-ruins",
    title: "Caracol vs. Xunantunich: Which Belize Maya Ruins Should You Visit from San Ignacio?",
    metaTitle: "Caracol vs. Xunantunich Belize: Honest Comparison for 2026 Travelers",
    metaDescription:
      "Trying to choose between Caracol and Xunantunich near San Ignacio? Compare drive time, temple size, wildlife, waterfalls, and difficulty to pick the right ruin.",
    category: "Maya Ruins",
    readTime: "4 min read",
    publishedDate: "2026-02-12",
    author: "Agusto Ixtecoc",
    heroImage: "/images/caracol-maya-ruins-belize.webp",
    imageAlt: "Caracol Maya Ruins Caana pyramid deep in the Belize rainforest",
    excerpt:
      "Short on days in Cayo? Here's our honest local comparison between Belize's massive jungle metropolis (Caracol) and its iconic hilltop temple (Xunantunich).",
    relatedTourSlug: "caracol-maya-ruins-tour",
    relatedTourLabel: "Compare Private Caracol & Xunantunich Tours",
    sections: [
      {
        heading: "Choose Xunantunich If You Want Iconic Views in Half a Day",
        paragraphs: [
          "Located just 15 minutes from San Ignacio across a charming hand-cranked river ferry, Xunantunich is unbeatable for half-day schedules or combos. You can climb 130-foot El Castillo, admire its intricate astronomical stucco friezes, and still pair it with Cave Tubing or Barton Creek Cave the same afternoon.",
        ],
      },
      {
        heading: "Choose Caracol If You Want Raw Jungle Scale + Waterfalls",
        paragraphs: [
          "Caracol is vastly larger—an ancient rival superpower to Tikal tucked deep inside the Chiquibul rainforest. You'll climb Caana (still the tallest structure in Belize at 141 feet), hear howler monkeys echoing through untouched forest, and finish the day exploring Rio Frio Cave and swimming in the granite waterfalls of Rio On Pools.",
        ],
      },
      {
        heading: "Our Local Verdict",
        paragraphs: [
          "If you have 3+ days in San Ignacio, do BOTH: give Caracol + Rio On Pools its own full day, and pair half-day Xunantunich with Cave Tubing, Barton Creek Cave, or your arrival/departure day.",
        ],
      },
    ],
  },
  {
    slug: "ultimate-3-to-5-day-san-ignacio-belize-itinerary",
    title: "The Ultimate 3-, 4- & 5-Day San Ignacio Mainland Belize Itinerary (Local Guide)",
    metaTitle: "3, 4 & 5-Day San Ignacio Belize Itinerary | Local Cayo Guide (2026)",
    metaDescription:
      "How many days do you need in San Ignacio, Belize? Follow our local family-designed 3-, 4-, and 5-day inland itinerary covering ATM Cave, Caracol, Tikal, caves & BZE transfers.",
    category: "Itineraries & Planning",
    readTime: "6 min read",
    publishedDate: "2026-02-20",
    author: "Wilton Ixtecoc",
    heroImage: "/images/hero-san-ignacio-belize-jungle.webp",
    imageAlt: "Aerial view of Cayo rainforest rivers and jungle adventures near San Ignacio Belize",
    excerpt:
      "Most Americans split Belize between inland jungle and the Caribbean coast. Here's how to maximize 3, 4, or 5 unforgettable inland days in San Ignacio with zero wasted driving.",
    relatedTourSlug: "atm-cave-tour-belize",
    relatedTourLabel: "Price Your Custom Mainland Package",
    sections: [
      {
        heading: "3 Days in San Ignacio (The Classic Jungle Leg)",
        paragraphs: [
          "Ideal if you're spending 7 total days in Belize (3 days inland + 4 days on the islands).",
        ],
        bullets: [
          "Day 1: Private BZE Airport pickup → stop at Belize Zoo or Cave Tubing en route → check in & dinner on Burns Avenue.",
          "Day 2: ATM Cave (full-day bucket-list caving) OR Caracol + Rio On Pools waterfalls.",
          "Day 3: Morning Xunantunich Maya Ruins → private transfer straight to the Belize City Water Taxi for Caye Caulker or Ambergris Caye.",
        ],
      },
      {
        heading: "4 Days in San Ignacio (Our #1 Recommended Sweet Spot)",
        paragraphs: [
          "Adding one extra night lets you experience BOTH ATM Cave AND Caracol + Rio On Pools without rushing, plus a relaxed half-day of Xunantunich, Barton Creek Cave Canoeing, or Maya Chocolate making before heading to the coast.",
        ],
      },
      {
        heading: "5 Days in San Ignacio (Add UNESCO Tikal in Guatemala)",
        paragraphs: [
          "With 4 nights in Cayo, you can effortlessly add our 100% private cross-border day trip to Tikal National Park—checking off two countries, two ancient Maya superpowers, sacred caves, and highland waterfalls in one seamless mainland adventure.",
        ],
      },
    ],
  },
  {
    slug: "private-vs-shared-tours-in-san-ignacio-belize",
    title: "Private vs. Shared Tours in San Ignacio, Belize: Why Private Costs Less Than You Think",
    metaTitle: "Private vs. Shared Tours in San Ignacio Belize | Real Cost Comparison",
    metaDescription:
      "Compare private vs. shared tours in San Ignacio, Belize. Discover why booking directly with a local family operator gets you a 100% private tour at regular-tour rates.",
    category: "Smart Booking Tips",
    readTime: "4 min read",
    publishedDate: "2026-03-01",
    author: "Wilton Ixtecoc",
    heroImage: "/images/tour-guests-maya-temple.webp",
    imageAlt: "Private tour guests exploring ancient Maya temples in Belize with a local family guide",
    excerpt:
      "Most travelers assume private Belize tours cost twice as much—because big booking sites add 20–30% commissions on top of luxury markups. Here's the real math.",
    relatedTourSlug: "caracol-maya-ruins-tour",
    relatedTourLabel: "See CMATours Direct Private Rates",
    sections: [
      {
        heading: "The Hidden Hassles of Shared Group Tours",
        paragraphs: [
          "On a standard shared tour in Belize, you often spend 45 minutes picking up strangers at four different hotels, hike at the slowest group member's pace, skip wildlife photo stops, and sit crowded in a 15-passenger van.",
        ],
      },
      {
        heading: "How CMATours Delivers 100% Private Tours at Near-Group Prices",
        paragraphs: [
          "When you book on Viator, Booking.com, or through luxury resort desks, 20–35% of your payment goes straight to middleman commissions. Because Classic Maya Adventure Tours is a direct, family-owned operator in Santa Elena/San Ignacio, we pass those savings directly to you—offering 100% private tours (your own spotless AC 4Runner/van and licensed guide) starting at nearly the exact same rate others charge for shared vans!",
          "The only exception is ATM Cave due to Belize's strict daily park permit rules—and even on ATM Cave, your round-trip transport remains 100% private while your cave group is strictly capped at 6 guests.",
        ],
      },
    ],
  },
];

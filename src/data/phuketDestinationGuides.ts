import imgSpeedboatVsBig from "@/assets/phuket-big-boat-1.jpg";
import imgPhuketVsKrabi from "@/assets/city-krabi.jpg";
import imgJamesBondVsPhiPhi from "@/assets/james-bond-island-hero.jpg";
import imgPrivateVsGroup from "@/assets/phuket-speedboat-1.jpg";
import imgDolphinVsSafari from "@/assets/dolphin-show-1.webp";
import imgCityVsIsland from "@/assets/phuket-night-market-1.webp";
import imgSharedVsPrivate from "@/assets/blog-bkk-airport-transfer.webp";
import imgPhuketVsBali from "@/assets/phuket-longtail-boats-beach-1.jpg";
import imgLuxuryVsBudget from "@/assets/phuket-island-viewpoint-1.jpg";
import imgBestPhiPhi from "@/assets/phuket-speedboat-1.jpg";
import imgMayaBay from "@/assets/phuket-longtail-boats-beach-1.jpg";
import imgDolphin from "@/assets/dolphin-show-1.webp";
import imgBigBuddha from "@/assets/phuket-island-viewpoint-1.jpg";
import imgJamesBond from "@/assets/james-bond-island-hero.jpg";
import imgCityTour from "@/assets/phuket-night-market-1.webp";
import imgSnorkeling from "@/assets/phuket-big-boat-1.jpg";
import imgItin4Days from "@/assets/phi-phi-1.jpg";
import imgItin5Days from "@/assets/james-bond-island-hero.jpg";
import imgItinHoneymoon from "@/assets/phuket-longtail-boats-beach-1.jpg";
import imgItinKrabiCombo from "@/assets/krabi-longtail-boats-1.jpg";
import imgItinLuxury from "@/assets/phuket-island-viewpoint-1.jpg";
import imgTransferAirportPatong from "@/assets/phuket-mai-khao-beach-plane.webp";
import imgIndTrip from "@/assets/city-phuket.jpg";
import imgIndPhiPhi from "@/assets/phuket-phi-phi-harbour-1.jpg";
import imgIndPackages from "@/assets/phuket-longtail-boat-1.jpg";
import imgIndFood from "@/assets/phuket-night-market-1.webp";
import imgIndBudget from "@/assets/phuket-kayaks-beach-1.jpg";
import imgIndHoneymoon from "@/assets/phuket-longtail-boats-beach-1.jpg";
import imgIndVisa from "@/assets/blog-bangkok-visa-india.webp";
import imgIndSafety from "@/assets/blog-bangkok-safety-india.webp";
import imgPriceCheapestPhiPhi from "@/assets/phuket-big-boat-1.jpg";
import imgPriceTripCost from "@/assets/city-phuket.jpg";
import imgPriceHotel from "@/assets/phuket-longtail-boats-beach-1.jpg";
import imgPriceFood from "@/assets/phuket-night-market-1.webp";
import imgStreetFoodFeatured from "@/assets/phuket-street-food-featured.webp";
import imgPricePackages from "@/assets/phuket-island-viewpoint-1.jpg";


export type PhuketBlogCategory =
  | "activity"
  | "comparison"
  | "price-cost"
  | "itinerary"
  | "indian-audience"
  | "transfer";

export interface PhuketCategoryMeta {
  key: PhuketBlogCategory;
  label: string;
  short: string;
  description: string;
}

export const PHUKET_CATEGORIES: PhuketCategoryMeta[] = [
  { key: "activity", label: "Activity Blogs", short: "Activities",
    description: "Phi Phi, James Bond, Big Buddha, cabaret shows and Phuket must-do experiences." },
  { key: "comparison", label: "Comparison Blogs", short: "Comparisons",
    description: "Phuket vs Krabi, Phuket vs Bali, speedboat vs big boat — side-by-side decision guides." },
  { key: "price-cost", label: "Price / Cost Blogs", short: "Price & Cost",
    description: "Trip costs, ticket pricing and detailed Phuket budget breakdowns." },
  { key: "itinerary", label: "Itinerary Blogs", short: "Itineraries",
    description: "3-day, 5-day and family / honeymoon Phuket itineraries." },
  { key: "indian-audience", label: "Indian Audience Blogs", short: "For Indians",
    description: "Visa, food, currency and safety tips written for Indian travelers." },
  { key: "transfer", label: "Transfer Blogs", short: "Transfers",
    description: "Phuket airport pickups, drops and city-to-city transport explained." },
];

export interface PhuketBlogEntry {
  title: string;
  description: string;
  category: PhuketBlogCategory;
  image: string;
  date: string;
  readTime: string;
  link: string;
}

export const phuketBlogs: PhuketBlogEntry[] = [
  {
    title: "Phuket vs Krabi: Which Is Better for Indian Travelers? (2026 Guide)",
    description: "Honest 2026 Phuket vs Krabi comparison — connectivity, beaches, nightlife, honeymoon vibe, food and which suits Indian travelers best.",
    category: "comparison", image: imgPhuketVsKrabi, date: "May 7, 2026", readTime: "11 min read",
    link: "/thailand/krabi/destination-guides/comparison/krabi-vs-phuket-for-indian-travelers/",
  },
  {
    title: "Phuket vs Bali: Budget, Beaches & Activities Comparison (2026)",
    description: "Phuket vs Bali for Indian travelers — flights, budget, beaches, food, nightlife and which delivers a better tropical holiday in 2026.",
    category: "comparison", image: imgPhuketVsBali, date: "May 7, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/comparison/phuket-vs-bali/",
  },
  {
    title: "Best Phi Phi Island Tours from Phuket (2026 Updated Guide)",
    description: "Compare speedboat, big boat, luxury and private Phi Phi tours from Phuket — pricing, inclusions and best pick for Indian travelers.",
    category: "activity", image: imgBestPhiPhi, date: "May 7, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/activity/best-phi-phi-island-tours/",
  },
  {
    title: "Maya Bay Tour Guide: Rules, Best Time & What to Expect (2026)",
    description: "Maya Bay 2026 rules, opening hours, no-swim zones, best time and how to plan a Phi Phi Leh tour from Phuket.",
    category: "activity", image: imgMayaBay, date: "May 7, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/activity/maya-bay-tour-guide/",
  },
  {
    title: "Dolphin Show Phuket: Tickets, Timing & Honest Review (2026)",
    description: "Phuket Dolphin Show 2026 — ticket price in INR, seat types, timings and is it worth it for families.",
    category: "activity", image: imgDolphin, date: "May 7, 2026", readTime: "8 min read",
    link: "/thailand/phuket/destination-guides/activity/dolphin-show-phuket/",
  },
  {
    title: "Big Buddha Phuket: Timings, Entry & Complete Visitor Guide (2026)",
    description: "Big Buddha Phuket 2026 — free entry, timings, dress code, how to reach and best photo spots.",
    category: "activity", image: imgBigBuddha, date: "May 7, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/activity/big-buddha-phuket-guide/",
  },
  {
    title: "James Bond Island Tour from Phuket: Complete Experience Guide (2026)",
    description: "James Bond Island & Phang Nga Bay 2026 — speedboat vs big boat, sea canoeing, Koh Panyee floating village and cost in INR.",
    category: "activity", image: imgJamesBond, date: "May 7, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/activity/james-bond-island-tour-guide/",
  },
  {
    title: "Phuket City Tour: Big Buddha, Wat Chalong & Old Town Guide (2026)",
    description: "Phuket City Tour 2026 — full itinerary covering Big Buddha, Wat Chalong, Karon Viewpoint, Old Town and cost in INR.",
    category: "activity", image: imgCityTour, date: "May 7, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/activity/phuket-city-tour-guide/",
  },
  {
    title: "Phuket City Tour with Tiger Kingdom & Transfer: Complete Guide for Indians",
    description: "Discover Tiger Kingdom, Wat Chalong, Big Buddha, Karon Viewpoint and local experiences with this complete Phuket sightseeing guide for Indian travellers.",
    category: "activity", image: imgBigBuddha, date: "Aug 10, 2026", readTime: "12 min read",
    link: "/thailand/phuket/destination-guides/activity/phuket-city-tour-tiger-kingdom-transfer-guide/",
  },
  {
    title: "Snorkeling in Phuket: Best Spots, Tours & Cost Guide (2026)",
    description: "Best snorkeling spots in Phuket 2026 — Coral Island, Phi Phi reefs, Khai Islands — tour options and cost in INR.",
    category: "activity", image: imgSnorkeling, date: "May 7, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/activity/snorkeling-in-phuket-guide/",
  },
  {
    title: "25 Best Things to Do in Phuket in 2026 (Prices & Booking Guide)",
    description: "Complete 2026 guide to the 25 best activities in Phuket — island tours, attractions, nightlife, transfers, itinerary and cost in INR.",
    category: "activity", image: imgBestPhiPhi, date: "Jul 14, 2026", readTime: "15 min read",
    link: "/thailand/phuket/destination-guides/activity/25-best-things-to-do-in-phuket-2026/",
  },
  {
    title: "4 Days Phuket Itinerary: Phi Phi, City Tour & Activities Plan (2026)",
    description: "Perfectly balanced 4-day Phuket itinerary — Phi Phi, city tour, adventure activities, costs in INR and smart tips for Indian travelers.",
    category: "itinerary", image: imgItin4Days, date: "May 8, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/itinerary/phuket-4-days-itinerary/",
  },
  {
    title: "5 Days Phuket Itinerary with Phi Phi & James Bond Island (2026)",
    description: "Ideal 5-day Phuket plan covering Phi Phi, James Bond Island, city tour and adventure — costs in INR and Indian-traveler tips.",
    category: "itinerary", image: imgItin5Days, date: "May 8, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/itinerary/phuket-5-days-itinerary/",
  },
  {
    title: "Phuket Honeymoon Itinerary (4–5 Days Romantic Plan) — 2026",
    description: "Romantic 4–5 day Phuket honeymoon itinerary — Phi Phi, sunset cliffs, spa, candlelight dinners and budget in INR for Indian couples.",
    category: "itinerary", image: imgItinHoneymoon, date: "May 8, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/itinerary/phuket-honeymoon-itinerary/",
  },
  {
    title: "Phuket + Krabi Combo Itinerary: 6–7 Days Thailand Plan (2026)",
    description: "Smart 6–7 day Phuket + Krabi combo itinerary — why it works, day-by-day plan, transfer tips and total cost in INR.",
    category: "itinerary", image: imgItinKrabiCombo, date: "May 8, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/itinerary/phuket-krabi-combo-itinerary/",
  },
  {
    title: "Phuket Luxury Itinerary: Premium Experiences & Resorts (5–6 Days) — 2026",
    description: "Premium 5–6 day Phuket luxury itinerary — private Phi Phi, beach clubs, sunset yachts, fine dining and signature resorts in INR.",
    category: "itinerary", image: imgItinLuxury, date: "May 8, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/itinerary/phuket-luxury-itinerary/",
  },
  {
    title: "Phuket Airport to Patong: Best Transfer Options (Taxi, Private, Shared) — 2026 Guide",
    description: "HKT to Patong in 2026 — taxi, private and shared transfers compared with cost in INR, travel time and the smartest pick for Indian travelers.",
    category: "transfer", image: imgTransferAirportPatong, date: "May 8, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/transfer/phuket-airport-to-patong/",
  },
  {
    title: "Phuket Honeymoon Guide for Indian Couples (2026 Complete Travel Plan)",
    description: "2026 Phuket honeymoon guide for Indian couples — best resorts, romantic experiences, 5-day itinerary, costs in INR and tips to pick the right area.",
    category: "indian-audience", image: imgIndHoneymoon, date: "May 8, 2026", readTime: "11 min read",
    link: "/thailand/phuket/destination-guides/indian-audience/phuket-honeymoon-for-indian-couples/",
  },
  {
    title: "Phuket Visa for Indians: Requirements, Fees & Process (2026 Updated Guide)",
    description: "2026 Phuket visa guide for Indians — VOA vs e-visa, fees in INR, documents, step-by-step process and which option to pick for stress-free entry.",
    category: "indian-audience", image: imgIndVisa, date: "May 8, 2026", readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/thailand-visa-for-indians/",
  },
  {
    title: "Cheapest Phi Phi Island Tour from Phuket: 2026 Deals & Budget Guide",
    description: "Cheapest Phi Phi Island tour from Phuket in 2026 — big boat vs speedboat cost in INR, full budget breakdown, where to book and smart money-saving tips.",
    category: "price-cost", image: imgPriceCheapestPhiPhi, date: "May 8, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/price-cost/cheapest-phi-phi-tour-from-phuket/",
  },
  {
    title: "Phuket Trip Cost from India 2026: Complete Budget Breakdown (INR)",
    description: "Real Phuket trip cost from India in 2026 — flights, visa, hotels, food, island tours and transfers compared for budget, mid-range and luxury Indian travelers.",
    category: "price-cost", image: imgPriceTripCost, date: "May 8, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/price-cost/phuket-trip-cost-from-india/",
  },
  {
    title: "Phuket Hotel Price Guide 2026: Cost by Area, Season & Star Rating (INR)",
    description: "Phuket hotel prices in 2026 — Patong, Karon, Kata, Bangtao, Surin compared with INR per night, season-wise rates and where Indian travelers get best value.",
    category: "price-cost", image: imgPriceHotel, date: "May 8, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/price-cost/phuket-hotel-price-guide/",
  },
  {
    title: "Phuket Street Food Guide for Indian Travellers | Best Thai Foods to Try",
    description: "Discover the best Phuket street food for Indian travellers in 2026, from Hokkien noodles and moo hong to grilled seafood, Thai desserts and exotic local snacks.",
    category: "price-cost", image: imgStreetFoodFeatured, date: "August 19, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/price-cost/phuket-street-food-guide-indian-travellers/",
  },
  {
    title: "Phuket Tour Package Price Comparison 2026: 3D, 4D, 5D & 7D Plans (INR)",
    description: "Compare Phuket tour packages in 2026 — 3-day, 4-day, 5-day and 7-day plans with INR pricing, inclusions and the best pick for Indian travelers.",
    category: "price-cost", image: imgPricePackages, date: "May 8, 2026", readTime: "9 min read",
    link: "/thailand/phuket/destination-guides/price-cost/phuket-tour-package-price-comparison/",
  },
  {
    title: "Top Phuket Island Tours for Indian Travelers — 2026 Guide",
    description: "Complete guide to the best Phuket island tours and activities for Indian travelers. From Phi Phi Island to James Bond Island, find the perfect tour with prices and booking tips.",
    category: "activity", image: imgItin4Days, date: "Mar 5, 2026", readTime: "14 min read",
    link: "/thailand/phuket/destination-guides/activity/top-phuket-island-tours/",
  },
  {
    title: "Complete Guide to Phi Phi Island Tours in Thailand",
    description: "Plan the perfect Phi Phi Island tour — speedboat, longtail, or luxury private tours. Everything you need to know about visiting Maya Bay, snorkelling, and more.",
    category: "activity", image: imgItin4Days, date: "Feb 22, 2026", readTime: "10 min read",
    link: "/thailand/phuket/destination-guides/activity/phi-phi-island-tours-thailand/",
  },
];

export const getPhuketBlogsByCategory = (cat: PhuketBlogCategory) =>
  phuketBlogs.filter((b) => b.category === cat);

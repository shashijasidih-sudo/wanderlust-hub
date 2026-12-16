import marinaBayImg from "@/assets/singapore-marina-bay-sands-night-1.webp";
import sentosa4DImg from "@/assets/singapore-sentosa-4d.webp";
import universalImg from "@/assets/singapore-universal-studios.webp";
import gardensBayNightImg from "@/assets/singapore-gardens-bay-night-1.jpg";
import cityTourImg from "@/assets/singapore-city-tour.jpg";
import nightSafariImg from "@/assets/singapore-night-safari.jpg";
import cableCarImg from "@/assets/singapore-cable-car.webp";
import wingsTimeImg from "@/assets/singapore-wings-time.webp";
import riverCruiseImg from "@/assets/singapore-river-cruise.jpg";
import gardensBayImg from "@/assets/singapore-gardens-bay.jpg";
import flyerImg from "@/assets/singapore-flyer.webp";
import bigBusImg from "@/assets/singapore-big-bus.webp";
import zooImg from "@/assets/singapore-zoo.webp";
import adventureCoveImg from "@/assets/singapore-adventure-cove.jpg";
import flyerTwilightImg from "@/assets/singapore-flyer-twilight-1.jpg";
import touristsCityImg from "@/assets/singapore-tourists-city-1.webp";
import marinaBayDayImg from "@/assets/singapore-marina-bay-sands-day-1.jpg";
import cityscapeWomanImg from "@/assets/singapore-cityscape-woman-1.jpg";
import merlionNightImg from "@/assets/singapore-merlion-night-1.jpg";
import coupleWalkingImg from "@/assets/singapore-couple-walking-1.webp";
import movedSgMarinaImg from "@/assets/singapore-marina-bay-sands-night-1.webp";
import movedSgGardensImg from "@/assets/singapore-gardens-bay-night-1.jpg";
import movedSgUniversalImg from "@/assets/singapore-universal-studios.webp";
import movedSgMerlionImg from "@/assets/singapore-merlion-night-1.jpg";
import movedSgSummerImg from "@/assets/blog/singapore-summer-2026/hero-sentosa.webp";
import movedSgNightSafariImg from "@/assets/singapore-night-safari.jpg";


export type SingaporeBlogCategory =
  | "indian-audience"
  | "itinerary"
  | "activity"
  | "comparison";

export interface SingaporeCategoryMeta {
  key: SingaporeBlogCategory;
  label: string;
  short: string;
  description: string;
}

export const SINGAPORE_CATEGORIES: SingaporeCategoryMeta[] = [
  { key: "itinerary", label: "Itinerary Blogs", short: "Itineraries",
    description: "3-day, 4-day, 5-day and honeymoon Singapore itineraries with day-by-day plans." },
  { key: "indian-audience", label: "Indian Audience Blogs", short: "For Indians",
    description: "Visa, food, currency and tips for Indian travelers visiting Singapore." },
  { key: "activity", label: "Activity Blogs", short: "Activities",
    description: "Universal Studios, Sentosa, Gardens by the Bay, Night Safari and must-do experiences." },
  { key: "comparison", label: "Comparison Blogs", short: "Comparisons",
    description: "Singapore vs Bangkok, Sentosa vs city stay and side-by-side decision guides." },
];

export interface SingaporeBlogEntry {
  title: string;
  description: string;
  category: SingaporeBlogCategory;
  image: string;
  date: string;
  readTime: string;
  link: string;
}

export const SINGAPORE_CATEGORY_HERO: Record<SingaporeBlogCategory, string> = {
  itinerary: marinaBayImg,
  "indian-audience": gardensBayNightImg,
  activity: universalImg,
  comparison: sentosa4DImg,
};

const ACT = "/singapore/destination-guides/activity";

export const singaporeBlogs: SingaporeBlogEntry[] = [
  {
    title: "Singapore Airport Pickup Guide for Indian Travellers (2026)",
    description: "Complete guide to Changi Airport transfers for Indian travellers — taxi vs Grab vs private pickup, vehicle options, INR pricing, hotel routes, FAQs and tips.",
    category: "activity", image: cityTourImg, date: "July 21, 2026", readTime: "18 min read",
    link: `${ACT}/singapore-airport-pickup-guide-indian-travellers`,
  },
  {
    title: "Why Everyone Goes to Marina Bay Sands… But Locals Recommend These 12 Experiences Instead (2026 Guide)",
    description: "Skip the tourist queue. 12 local-recommended Singapore experiences beyond Marina Bay Sands — river cruise, Sentosa beaches, Night Safari, Kampong Glam, hawker food, Cloud Forest, Pulau Ubin, Chinatown, Cable Car, Southern Ridges, Jewel Changi and rooftop bars.",
    category: "activity", image: marinaBayImg, date: "July 15, 2026", readTime: "14 min read",
    link: `${ACT}/why-everyone-goes-to-marina-bay-sands-12-local-experiences-instead`,
  },
  {
    title: "Singapore City Tour with Guide & Shared Transfer Itinerary (2026)",
    description: "Half-day Singapore city tour with shared transfer — Merlion Park, Marina Bay, Chinatown, Little India and Orchard Road. INR pricing, timings and tips.",
    category: "activity", image: cityTourImg, date: "May 18, 2026", readTime: "9 min read",
    link: `${ACT}/singapore-city-tour-with-shared-transfer`,
  },
  {
    title: "Night Safari Singapore Experience Guide (Tram, Trails & Tips)",
    description: "Complete Night Safari Singapore guide — tram zones, walking trails, Creatures of the Night show, best timings and INR ticket cost for 2026.",
    category: "activity", image: nightSafariImg, date: "May 18, 2026", readTime: "10 min read",
    link: `${ACT}/night-safari-singapore-guide`,
  },
  {
    title: "Sentosa 4D Adventureland Complete Experience (Rides, Tips & Cost)",
    description: "Inside Sentosa 4D Adventureland — Journey 2 ride, Desperados shooting game, Extreme Log Ride, combo tickets and 2026 INR cost from India.",
    category: "activity", image: sentosa4DImg, date: "May 18, 2026", readTime: "8 min read",
    link: `${ACT}/sentosa-4d-adventureland-guide`,
  },
  {
    title: "Sentosa Cable Car Ride Guide (Mount Faber Line) — 2026",
    description: "Mount Faber Line Sentosa Cable Car guide — stations, sunset timings, glass-bottom cabins, round-trip cost and how to combine with Sentosa attractions.",
    category: "activity", image: cableCarImg, date: "May 18, 2026", readTime: "9 min read",
    link: `${ACT}/sentosa-cable-car-mount-faber-line`,
  },
  {
    title: "Wings of Time Singapore Show — Seating, Timings & Tips (2026)",
    description: "Wings of Time Sentosa night show guide — story, show timings, premium vs standard seating, fireworks finale and INR ticket price.",
    category: "activity", image: wingsTimeImg, date: "May 18, 2026", readTime: "8 min read",
    link: `${ACT}/wings-of-time-singapore-show`,
  },
  {
    title: "Singapore River Cruise Experience — Day vs Night & Route Guide",
    description: "Singapore River Cruise complete guide — Clarke Quay to Marina Bay route, day vs night cruise, ticket cost in INR and best photo spots.",
    category: "activity", image: riverCruiseImg, date: "May 18, 2026", readTime: "8 min read",
    link: `${ACT}/singapore-river-cruise-guide`,
  },
  {
    title: "Gardens by the Bay Attractions Guide — Cloud Forest, Flower Dome & Supertrees",
    description: "Gardens by the Bay 2026 guide — Supertree Grove, Cloud Forest, Flower Dome, Garden Rhapsody light show, free vs paid attractions and INR cost.",
    category: "activity", image: gardensBayImg, date: "May 18, 2026", readTime: "10 min read",
    link: `${ACT}/gardens-by-the-bay-guide`,
  },
  {
    title: "Singapore Flyer Observation Wheel Experience — Complete 2026 Guide",
    description: "Singapore Flyer guide — 165m capsule ride, sunset vs night timing, ticket options, Flyer vs SkyHelix comparison and INR ticket cost from India.",
    category: "activity", image: flyerImg, date: "May 18, 2026", readTime: "8 min read",
    link: `${ACT}/singapore-flyer-observation-wheel`,
  },
  {
    title: "Universal Studios Singapore Full Experience — Rides, Tips & Itinerary",
    description: "Universal Studios Singapore 2026 guide — all 7 themed zones, top rides, Express Pass value, full-day itinerary and INR ticket pricing.",
    category: "activity", image: universalImg, date: "May 18, 2026", readTime: "11 min read",
    link: `${ACT}/universal-studios-singapore-guide`,
  },
  {
    title: "Big Bus Singapore Hop-On Hop-Off Experience — Routes, Tips & Cost",
    description: "Big Bus Singapore hop-on hop-off guide — Red heritage route, Yellow city route, 24/48-hour passes and how to plan your stops efficiently.",
    category: "activity", image: bigBusImg, date: "May 18, 2026", readTime: "8 min read",
    link: `${ACT}/big-bus-singapore-hop-on-hop-off`,
  },
  // Comparison
  {
    title: "Night Safari vs Singapore Zoo vs River Wonders — Which Wildlife Experience Is Best?",
    description: "Mandai showdown — Night Safari vs Singapore Zoo vs River Wonders compared on experience, animals, duration, INR cost and which one to pick.",
    category: "comparison", image: zooImg, date: "May 19, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/comparison/night-safari-vs-singapore-zoo-vs-river-wonders/",
  },
  {
    title: "Universal Studios vs Adventure Cove Waterpark — Which Is Better in Singapore?",
    description: "USS vs Adventure Cove — rides, duration, weather, INR ticket cost and which Sentosa park to choose for thrill-seekers, families and couples.",
    category: "comparison", image: adventureCoveImg, date: "May 19, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/comparison/universal-studios-vs-adventure-cove-singapore/",
  },
  {
    title: "Singapore Flyer vs SkyHelix Sentosa — Which View Experience Is Better?",
    description: "Singapore Flyer vs SkyHelix Sentosa — views, thrill, comfort, photos, INR ticket cost and the right pick for couples, families and first-timers.",
    category: "comparison", image: flyerTwilightImg, date: "May 19, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/comparison/singapore-flyer-vs-skyhelix-sentosa/",
  },
  {
    title: "Sentosa Cable Car vs Sentosa Express Monorail — Best Way to Reach Sentosa?",
    description: "Cable Car vs Sentosa Express Monorail — travel time, cost in INR, comfort and which to pick for first-timers, families and budget travelers.",
    category: "comparison", image: cableCarImg, date: "May 19, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/comparison/sentosa-cable-car-vs-sentosa-monorail/",
  },
  {
    title: "Gardens by the Bay vs Singapore Botanic Gardens — Which Garden Should You Visit?",
    description: "Gardens by the Bay vs UNESCO Singapore Botanic Gardens — concept, attractions, duration, INR cost and how to do both in one day.",
    category: "comparison", image: gardensBayNightImg, date: "May 19, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/comparison/gardens-by-the-bay-vs-singapore-botanic-gardens/",
  },
  // Itinerary
  {
    title: "3 Days Singapore Itinerary with Universal Studios & Sentosa (2026)",
    description: "Perfect 3-day Singapore itinerary — Marina Bay, Gardens by the Bay, Universal Studios, Sentosa Cable Car and Wings of Time with INR cost tips.",
    category: "itinerary", image: universalImg, date: "May 20, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/itinerary/singapore-3-days-itinerary-with-uss-sentosa/",
  },
  {
    title: "4 Days Singapore Itinerary with Night Safari & City Tour (2026)",
    description: "Relaxed 4-day Singapore itinerary covering city tour, USS, Singapore Zoo, River Wonders, Night Safari and river cruise with INR cost tips.",
    category: "itinerary", image: nightSafariImg, date: "May 20, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/itinerary/singapore-4-days-itinerary-with-night-safari/",
  },
  {
    title: "5 Days Singapore Itinerary — Complete Plan with Sentosa, Mandai & City",
    description: "Detailed 5-day Singapore itinerary — city tour, USS, Sentosa, Singapore Zoo, Night Safari, Gardens by the Bay and shopping with INR cost breakdown.",
    category: "itinerary", image: marinaBayImg, date: "May 20, 2026", readTime: "12 min read",
    link: "/singapore/destination-guides/itinerary/singapore-5-days-complete-itinerary/",
  },
  {
    title: "Singapore Honeymoon Itinerary (5 Days) — Romantic Plan for Couples",
    description: "Romantic 5-day Singapore honeymoon — Marina Bay, Sentosa, sunset cable car, river cruise, Wings of Time with INR cost tips for Indian couples.",
    category: "itinerary", image: coupleWalkingImg, date: "May 20, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/itinerary/singapore-honeymoon-itinerary/",
  },

  // Indian Audience
  {
    title: "Singapore Trip Cost from India with Activities (2026 Complete Breakdown)",
    description: "Realistic 2026 Singapore trip cost from India — flights, hotels, food, transfers and activities in INR, with budget, mid-range and luxury sample plans.",
    category: "indian-audience", image: touristsCityImg, date: "May 20, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/indian-audience/singapore-trip-cost-from-india-with-activities/",
  },
  {
    title: "Best Singapore Attractions for Indian Families (2026 Guide)",
    description: "Top family-friendly Singapore attractions for Indian travelers — Universal Studios, Singapore Zoo, Night Safari, Sentosa, Cable Car and a 5-day plan.",
    category: "indian-audience", image: marinaBayDayImg, date: "May 20, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/indian-audience/best-singapore-attractions-for-indian-families/",
  },
  {
    title: "Singapore Visa + Tour Planning Guide for Indians (2026 Edition)",
    description: "Singapore visa for Indians 2026 — documents, fees, processing, best time to visit, where to stay, sample 4-day plan and budget tips.",
    category: "indian-audience", image: cityscapeWomanImg, date: "May 20, 2026", readTime: "12 min read",
    link: "/singapore/destination-guides/indian-audience/singapore-visa-and-tour-planning-guide-for-indians/",
  },
  {
    title: "Is Singapore Expensive for Indian Travelers? (Complete 2026 Cost Breakdown)",
    description: "Honest 2026 answer for Indians — category-wise cost breakdown, smart saving tips and budget vs mid-range vs luxury trip totals in INR.",
    category: "indian-audience", image: merlionNightImg, date: "May 20, 2026", readTime: "12 min read",
    link: "/singapore/destination-guides/indian-audience/is-singapore-expensive-for-indian-travelers/",
  },
  {
    title: "Complete Guide to Airport Transfer Booking in Singapore",
    description: "Everything you need to know about booking airport transfers from Singapore Changi Airport — types, popular routes, tips, and the best platform to book.",
    category: "activity", image: movedSgMarinaImg, date: "Feb 18, 2026", readTime: "8 min read",
    link: "/singapore/destination-guides/activity/airport-transfer-booking-singapore/",
  },
  {
    title: "Best Singapore Attraction Tickets for Indian Travelers 2026",
    description: "Complete guide to booking Singapore attraction tickets online — from Gardens by the Bay to Universal Studios. Best prices, instant confirmation, and tips for Indian travelers.",
    category: "activity", image: movedSgGardensImg, date: "Mar 8, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/activity/best-singapore-attractions/",
  },
  {
    title: "Top Things to Do in Singapore — Complete 2026 Guide",
    description: "Discover the best things to do in Singapore from Marina Bay to Sentosa. Activities, attractions, tours & tickets — all bookable online with instant confirmation.",
    category: "activity", image: movedSgMarinaImg, date: "Mar 8, 2026", readTime: "11 min read",
    link: "/singapore/destination-guides/activity/top-things-singapore/",
  },
  {
    title: "Complete Guide to Sentosa Activities in Singapore",
    description: "Discover the best Sentosa Island activities — from Universal Studios and SEA Aquarium to beaches and Sky Helix. Your complete guide to Singapore's playground.",
    category: "activity", image: movedSgUniversalImg, date: "Feb 21, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/activity/sentosa-activities-singapore/",
  },
  {
    title: "Complete Guide to Singapore Combo Pass — Save Up to 40%",
    description: "Everything about Singapore Combo Pass — best attractions, pricing, how to book, and tips. Save up to 40% on Universal Studios, Gardens by the Bay, Night Safari & more.",
    category: "activity", image: movedSgGardensImg, date: "Mar 2, 2026", readTime: "9 min read",
    link: "/singapore/destination-guides/activity/singapore-combo-pass/",
  },
  {
    title: "Complete Guide to Singapore Food Experiences — Best Culinary Adventures 2026",
    description: "Discover the best Singapore food experiences — from hawker centres to Chinatown food tours, Little India flavors to night food markets. Plan your culinary journey.",
    category: "activity", image: movedSgMerlionImg, date: "Mar 6, 2026", readTime: "10 min read",
    link: "/singapore/destination-guides/activity/singapore-food-experiences/",
  },
  {
    title: "Best Singapore Summer Activities 2026",
    description: "Top Singapore summer activities 2026 — Sentosa, Gardens by the Bay, Night Safari, Marina Bay and East Coast Park outdoor experiences.",
    category: "activity", image: movedSgSummerImg, date: "Apr 28, 2026", readTime: "9 min read",
    link: "/singapore/destination-guides/activity/singapore-summer-activities/",
  },
  {
    title: "Singapore Night Safari Booking Guide 2026",
    description: "Complete guide to Singapore Night Safari — ticket options, what to expect, best time to visit, animal encounters, and how to book the cheapest tickets online.",
    category: "activity", image: movedSgNightSafariImg, date: "Mar 8, 2026", readTime: "9 min read",
    link: "/singapore/destination-guides/activity/night-safari-singapore-booking-guide/",
  },
  {
    title: "Universal Studios Singapore Ticket Guide 2026",
    description: "Everything you need to know about Universal Studios Singapore tickets — prices, best time to visit, top rides, and how to book the cheapest tickets online.",
    category: "activity", image: movedSgUniversalImg, date: "Mar 8, 2026", readTime: "9 min read",
    link: "/singapore/destination-guides/activity/universal-studios-singapore-ticket-guide/",
  },
];

export const getSingaporeBlogsByCategory = (category: SingaporeBlogCategory) =>
  singaporeBlogs.filter((b) => b.category === category);

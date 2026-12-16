import blogChaoPhrayaCruise from "@/assets/blog-chao-phraya-cruise-night.webp";
import { holidayPlanningGuideImage } from "@/assets/holidayPlanningGuideImage";
import blogCruiseCouples from "@/assets/blog-cruise-couples-watarun.webp";
import blogWatArunSunset from "@/assets/blog-wat-arun-sunset.webp";
import blogGrandPalace from "@/assets/blog-grand-palace-spires.jpg";
import blogMahanakhon from "@/assets/blog-mahanakhon-skywalk.webp";
import blogSeaLife from "@/assets/blog-sea-life-aquarium.webp";
import blogSafariWorld from "@/assets/blog-safari-world-lions.jpg";
import blogTemplesSunset from "@/assets/blog-temples-sunset-river.webp";
import blogCostBudget from "@/assets/blog-bangkok-cost-budget.webp";
import blogFamilyCost from "@/assets/blog-bangkok-family-cost.webp";
import blogCoupleCost from "@/assets/blog-bangkok-couple-cost.webp";
import blogStreetFoodCost from "@/assets/blog-bangkok-street-food-cost.webp";
import blogSafariCost from "@/assets/blog-bangkok-safari-cost.jpg";
import blogTransportCost from "@/assets/blog-bangkok-transport-cost.webp";
import blogBkkVsPhuket from "@/assets/blog-bangkok-vs-phuket.webp";
import blogBkkVsPattaya from "@/assets/blog-bangkok-vs-pattaya.webp";
import blogPrincessVsOrchid from "@/assets/blog-princess-vs-white-orchid.webp";
import blogWatArunVsPalace from "@/assets/blog-wat-arun-vs-grand-palace.webp";
import blogSafariVsSealife from "@/assets/blog-safari-vs-sealife.webp";
import blogBtsVsTaxi from "@/assets/blog-bts-vs-taxi.webp";

// Itinerary
import blogBkk2Day from "@/assets/blog-bangkok-2day-itinerary.webp";
import blogBkk3Day from "@/assets/blog-bangkok-3day-itinerary.webp";
import blogBkk4Day from "@/assets/blog-bangkok-4day-itinerary.webp";
import blogBkkFamilyIt from "@/assets/blog-bangkok-family-itinerary.webp";
import blogBkkCoupleIt from "@/assets/blog-bangkok-couple-itinerary.webp";
import blogBkkSoloIt from "@/assets/blog-bangkok-solo-itinerary.webp";
// Indian audience
import blogBkkVisaIn from "@/assets/blog-bangkok-visa-india.webp";
import blogBkkIndianFood from "@/assets/blog-bangkok-indian-food.webp";
import blogBkkCurrencyIn from "@/assets/blog-bangkok-currency-india.webp";
import blogBkkHoneymoonIn from "@/assets/blog-bangkok-honeymoon-india.webp";
import blogBkkSafetyIn from "@/assets/blog-bangkok-safety-india.webp";
import blogBkkIndianFamilyTips from "@/assets/blog-bangkok-india-family-tips.webp";
// Micro
import blogBkkTempleDress from "@/assets/blog-bangkok-temple-dress.webp";
import blogBkkBestTime from "@/assets/blog-bangkok-best-time-visit.webp";
import blogBkkMonsoon from "@/assets/blog-bangkok-monsoon.webp";
import blogBkkSim from "@/assets/blog-bangkok-sim-card.webp";
import blogBkkTipping from "@/assets/blog-bangkok-tipping.webp";
import blogBkkShopping from "@/assets/blog-bangkok-shopping-tips.jpg";
// Transfers
import blogBkkAirport from "@/assets/blog-bkk-airport-transfer.webp";
import blogDmkAirport from "@/assets/blog-dmk-airport-transfer.webp";
import blogBkkPattayaTransfer from "@/assets/blog-bangkok-pattaya-transfer.webp";
import blogBkkRail from "@/assets/blog-bangkok-airport-rail.webp";
import blogBkkPrivateTransfer from "@/assets/blog-bangkok-private-transfer.webp";
import blogBkkGrab from "@/assets/blog-bangkok-grab-taxi.webp";

import bangkokSkywalk from "@/assets/bangkok-skywalk-1.jpg";
import bangkokTemple from "@/assets/bangkok-temple-1.jpg";
import bangkokCity from "@/assets/bangkok-city-1.jpg";
import grandPalaceWatArun from "@/assets/grand-palace-wat-arun.jpg";
import cruiseNight from "@/assets/cruise-night-1.jpg";
import floatingMarket from "@/assets/floating-market-daylight-1.jpg";
import bangkokPagodaSunset from "@/assets/bangkok-pagoda-sunset-1.jpg";
import bangkokRiverside from "@/assets/bangkok-riverside-temple-1.webp";

export type BangkokBlogCategory =
  | "activity"
  | "price-cost"
  | "comparison"
  | "itinerary"
  | "indian-audience"
  | "micro"
  | "transfer";

export interface BangkokCategoryMeta {
  key: BangkokBlogCategory;
  label: string;
  short: string;
  description: string;
}

export const BANGKOK_CATEGORIES: BangkokCategoryMeta[] = [
  {
    key: "activity",
    label: "Activity Blogs",
    short: "Activities",
    description:
      "Attraction guides, experience-based reviews and Bangkok must-do tours.",
  },
  {
    key: "price-cost",
    label: "Price / Cost Blogs",
    short: "Price & Cost",
    description: "Trip costs, ticket pricing and detailed budget breakdowns.",
  },
  {
    key: "comparison",
    label: "Comparison Blogs",
    short: "Comparisons",
    description:
      "Bangkok vs Phuket, Princess vs White Orchid and other side-by-side guides.",
  },
  {
    key: "itinerary",
    label: "Itinerary Blogs",
    short: "Itineraries",
    description:
      "2-day, 3-day, 4-day and family / couple itineraries that actually work.",
  },
  {
    key: "indian-audience",
    label: "Indian Audience Blogs",
    short: "For Indians",
    description:
      "Visa, food, currency and safety tips written for Indian travelers.",
  },
  {
    key: "micro",
    label: "Micro Blogs",
    short: "Micro Guides",
    description:
      "Short, high-intent answers — dress codes, best timings, quick tips.",
  },
  {
    key: "transfer",
    label: "Transfer Blogs",
    short: "Transfers",
    description:
      "Airport pickups, drops and city-to-city transport explained.",
  },
];

export interface BangkokBlogEntry {
  title: string;
  description: string;
  category: BangkokBlogCategory;
  image: string;
  date: string;
  readTime: string;
  link: string;
  /** True for blogs that exist as full pages on the site already. */
  external?: boolean;
}

export const bangkokBlogs: BangkokBlogEntry[] = [
  {
    title: "International Holiday Packages & Itinerary Planning Guide",
    description: "Plan international holidays with itinerary tips, Thailand packages, sightseeing ideas and travel budgets for Indian travellers.",
    category: "itinerary",
    image: holidayPlanningGuideImage,
    date: "Nov 2, 2026",
    readTime: "12 min read",
    link: "/thailand/bangkok/destination-guides/international-holiday-packages-itinerary-planning/",
  },
  // ===================== ACTIVITY BLOGS (new from doc) =====================
  {
    title: "Chao Phraya Princess Dinner Cruise Review: Is It Worth It in 2026?",
    description:
      "An honest review of food, views, entertainment and pricing — plus who should book and who shouldn't.",
    category: "activity",
    image: blogChaoPhrayaCruise,
    date: "Apr 28, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/activity/chao-phraya-princess-cruise-review/",
  },
  {
    title: "Best Dinner Cruises in Bangkok for Couples (2026)",
    description:
      "Compare the most romantic Chao Phraya cruises — Princess, luxury options and White Orchid.",
    category: "activity",
    image: blogCruiseCouples,
    date: "Apr 27, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/activity/best-dinner-cruises-bangkok-couples/",
  },
  {
    title: "Wat Arun Bangkok Guide: Tickets, Timings & Photo Spots (2026)",
    description:
      "Everything about the Temple of Dawn — entry fee, best time to visit and the Insta-perfect angles.",
    category: "activity",
    image: blogWatArunSunset,
    date: "Apr 26, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/activity/wat-arun-bangkok-guide/",
  },
  {
    title: "Grand Palace Bangkok Guide: Tickets, Dress Code & Tips (2026)",
    description:
      "Skip the queues and the dress-code denials with this complete Grand Palace planning guide.",
    category: "activity",
    image: blogGrandPalace,
    date: "Apr 25, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/activity/grand-palace-bangkok-guide/",
  },
  {
    title: "Mahanakhon Skywalk Tickets: Price, Sunset Timing & Tips (2026)",
    description:
      "Bangkok's highest glass-floor observation deck — pricing, the best time to go and what to wear.",
    category: "activity",
    image: blogMahanakhon,
    date: "Apr 24, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/activity/mahanakhon-skywalk-tickets-guide/",
  },
  {
    title: "Safari World Bangkok Guide: Shows, Tickets & Timings (2026)",
    description:
      "Drive-through safari, marine park, dolphin and orangutan shows — plan a perfect family day.",
    category: "activity",
    image: blogSafariWorld,
    date: "Apr 23, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/activity/safari-world-bangkok-guide/",
  },
  {
    title: "Sea Life Bangkok: Is It Worth It? Tickets & Tips (2026)",
    description:
      "What to expect inside Bangkok's biggest aquarium — combo tickets, photography and best timing.",
    category: "activity",
    image: blogSeaLife,
    date: "Apr 22, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/activity/sea-life-bangkok-guide/",
  },
  {
    title: "Bangkok Half-Day vs Full-Day Temple Tour: Which to Choose?",
    description:
      "Compare temple tour formats by time, depth and cost so you book the right experience.",
    category: "activity",
    image: blogTemplesSunset,
    date: "Apr 21, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/activity/bangkok-temple-tour-half-vs-full-day/",
  },

  // ===== Existing Bangkok blogs reclassified under ACTIVITY =====
  {
    title: "Bangkok Activities Booking Guide",
    description:
      "Plan the perfect Bangkok itinerary — temples, cruises, markets and night tours with insider tips.",
    category: "activity",
    image: bangkokCity,
    date: "Mar 1, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/activity/bangkok-activities-guide/",
    external: true,
  },
  {
    title: "Bangkok's Iconic Temple Trail",
    description:
      "Wat Arun, Wat Pho, Wat Traimit and the Grand Palace — what to see and how to plan the day.",
    category: "activity",
    image: bangkokTemple,
    date: "Feb 28, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok-activities/wat-arun-wat-pho-golden-buddha-tour/",
    external: true,
  },
  {
    title: "Chao Phraya Dinner Cruise Experience",
    description:
      "Compare Princess, Viva Alangka and Valentine cruises — pricing, menus and best seats.",
    category: "activity",
    image: cruiseNight,
    date: "Mar 2, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok-activities/chao-phraya-princess-dinner-cruise-with-private-transfer/",
    external: true,
  },
  {
    title: "Ayutthaya & Sunset Cruise from Bangkok",
    description:
      "UNESCO temples by day and a Chao Phraya sunset cruise to round off the trip.",
    category: "activity",
    image: bangkokPagodaSunset,
    date: "Feb 18, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok-activities/ayutthaya-sunset-river-cruise/",
    external: true,
  },
  {
    title: "Best Thailand Activities to Book Online",
    description:
      "Top-rated tours across Bangkok, Phuket, Krabi and Pattaya — what's worth booking before you fly.",
    category: "activity",
    image: grandPalaceWatArun,
    date: "Feb 25, 2026",
    readTime: "10 min read",
    link: "/thailand/destination-guides/best-thailand-activities/",
    external: true,
  },
  {
    title: "Riverside Bangkok: Where to Stay & What to Do",
    description:
      "From Asiatique to IconSiam — the best riverside spots, hotels and easy transfer tips.",
    category: "activity",
    image: bangkokRiverside,
    date: "Feb 12, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/activity/bangkok-activities-guide/",
    external: true,
  },
  {
    title: "Complete Guide to Thailand Food Experiences",
    description:
      "Bangkok street food, riverside dining, floating markets and rooftop restaurants — all in one guide.",
    category: "activity",
    image: floatingMarket,
    date: "Mar 5, 2026",
    readTime: "11 min read",
    link: "/thailand/destination-guides/thailand-food-experiences/",
    external: true,
  },

  // ===================== PRICE / COST BLOGS =====================
  {
    title: "Bangkok Trip Cost from India 2026: Full Budget Breakdown",
    description:
      "Realistic Bangkok trip cost from India — flights, visa, hotels, food, activities and shopping in one transparent guide.",
    category: "price-cost",
    image: blogCostBudget,
    date: "Apr 29, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/bangkok-trip-cost-from-india/",
  },
  {
    title: "Bangkok Family Trip Cost 2026: Family of 4 Budget Guide",
    description:
      "How much a 5-day Bangkok family holiday actually costs — flights, hotels and family-friendly activities.",
    category: "price-cost",
    image: blogFamilyCost,
    date: "Apr 28, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/bangkok-family-trip-cost/",
  },
  {
    title: "Bangkok Couple Trip Cost 2026: Honeymoon & Romantic Budget",
    description:
      "Honeymoon-friendly Bangkok budget — boutique hotels, dinner cruises, rooftop nights and Thai spas.",
    category: "price-cost",
    image: blogCoupleCost,
    date: "Apr 27, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/bangkok-couple-trip-cost/",
  },
  {
    title: "How Much Does Food Cost in Bangkok? 2026 Daily Budget",
    description:
      "Street food, mid-range restaurants and fine dining prices — exactly what you'll spend per day.",
    category: "price-cost",
    image: blogStreetFoodCost,
    date: "Apr 26, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/bangkok-food-cost/",
  },
  {
    title: "Bangkok Attraction Ticket Prices 2026: Full List & Booking Tips",
    description:
      "2026 ticket prices for every major Bangkok attraction with online vs counter savings.",
    category: "price-cost",
    image: blogSafariCost,
    date: "Apr 25, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/bangkok-attraction-ticket-prices/",
  },
  {
    title: "Cheapest Time to Visit Bangkok in 2026 (Save 30–40%)",
    description:
      "Month-by-month breakdown — when flights, hotels and tours hit their lowest prices.",
    category: "price-cost",
    image: blogTransportCost,
    date: "Apr 24, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/price-cost/cheapest-time-to-visit-bangkok/",
  },

  // ===================== COMPARISON BLOGS =====================
  {
    title: "Bangkok vs Phuket: Which Should You Visit First in 2026?",
    description:
      "Side-by-side comparison of Bangkok and Phuket — vibe, cost, activities and weather to help you choose.",
    category: "comparison",
    image: blogBkkVsPhuket,
    date: "May 2, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/comparison/bangkok-vs-phuket/",
  },
  {
    title: "Bangkok vs Pattaya: Which City Suits Your Trip in 2026?",
    description:
      "Bangkok or Pattaya for your Thailand trip? Compare nightlife, family activities, beaches and costs.",
    category: "comparison",
    image: blogBkkVsPattaya,
    date: "May 1, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/comparison/bangkok-vs-pattaya/",
  },
  {
    title: "Chao Phraya Princess vs White Orchid Cruise: Which Is Better?",
    description:
      "Princess vs White Orchid — price, food, entertainment and ambience compared in this honest review.",
    category: "comparison",
    image: blogPrincessVsOrchid,
    date: "Apr 30, 2026",
    readTime: "9 min read",
    link: "/thailand/bangkok/destination-guides/comparison/chao-phraya-princess-vs-white-orchid/",
  },
  {
    title: "Wat Arun vs Grand Palace: Which Bangkok Temple Is Worth Your Time?",
    description:
      "If you only have time for one — Wat Arun or Grand Palace? Compare history, cost, photos and crowds.",
    category: "comparison",
    image: blogWatArunVsPalace,
    date: "Apr 29, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/comparison/wat-arun-vs-grand-palace/",
  },
  {
    title: "Safari World vs Sea Life Bangkok: Which Is Better for Families?",
    description:
      "Safari World or Sea Life Bangkok? Tickets, time needed, kids' enjoyment and value compared.",
    category: "comparison",
    image: blogSafariVsSealife,
    date: "Apr 28, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/comparison/safari-world-vs-sea-life-bangkok/",
  },
  {
    title: "BTS Skytrain vs Taxi in Bangkok: Which Is Better in 2026?",
    description:
      "Skytrain or taxi in Bangkok? Cost, time, comfort and best use cases compared for Indian travelers.",
    category: "comparison",
    image: blogBtsVsTaxi,
    date: "Apr 27, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/comparison/bts-vs-taxi-bangkok/",
  },

  // ===================== ITINERARY BLOGS =====================
  {
    title: "Bangkok 2-Day Itinerary 2026: Perfect Short Trip Plan",
    description:
      "A tested 2-day Bangkok itinerary covering the Grand Palace, Wat Arun, dinner cruise, shopping and rooftop bars — perfect for a quick weekend.",
    category: "itinerary",
    image: blogBkk2Day,
    date: "May 5, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-2-day-itinerary/",
  },
  {
    title: "Bangkok 3-Day Itinerary 2026: The Perfect First-Time Plan",
    description:
      "Our most-followed 3-day Bangkok itinerary — temples, cruise, Safari World and Mahanakhon Skywalk, balanced perfectly with shopping and food.",
    category: "itinerary",
    image: blogBkk3Day,
    date: "May 4, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-3-day-itinerary/",
  },
  {
    title: "Bangkok 4-Day Itinerary 2026: Temples, Markets & Day Trips",
    description:
      "A relaxed 4-day Bangkok itinerary including the floating market and Ayutthaya day trip — perfect for travelers who want depth, not just highlights.",
    category: "itinerary",
    image: blogBkk4Day,
    date: "May 3, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-4-day-itinerary/",
  },
  {
    title: "Bangkok Family Itinerary 2026: Best 5-Day Trip with Kids",
    description:
      "A complete 5-day Bangkok family itinerary with Safari World, Sea Life, Dream World and kid-friendly cruise — built for families with children aged 5–14.",
    category: "itinerary",
    image: blogBkkFamilyIt,
    date: "May 2, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-family-itinerary/",
  },
  {
    title: "Bangkok Couple Itinerary 2026: Perfect 4-Night Romantic Trip",
    description:
      "A romantic 4-night Bangkok couple itinerary — sunset cruises, rooftop bars, couple spas and boutique hotels designed for honeymooners and date trips.",
    category: "itinerary",
    image: blogBkkCoupleIt,
    date: "May 1, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-couple-itinerary/",
  },
  {
    title: "Bangkok Solo Itinerary 2026: Safe & Fun 4-Day Plan",
    description:
      "A complete solo travel itinerary for Bangkok — safe neighborhoods, affordable hostels, food walks, day tours and the best ways to meet other travelers.",
    category: "itinerary",
    image: blogBkkSoloIt,
    date: "Apr 30, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/itinerary/bangkok-solo-itinerary/",
  },

  // ===================== INDIAN AUDIENCE BLOGS =====================
  {
    title: "Thailand Visa for Indians 2026: Bangkok Trip Visa Guide",
    description:
      "Complete 2026 Thailand visa guide for Indian passport holders — visa-free entry, e-Visa, visa-on-arrival, documents, costs and common mistakes.",
    category: "indian-audience",
    image: blogBkkVisaIn,
    date: "May 6, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/thailand-visa-for-indians/",
  },
  {
    title: "Best Indian Restaurants in Bangkok 2026: Pure Veg & Jain Friendly",
    description:
      "The best Indian restaurants in Bangkok — pure vegetarian, Jain-friendly and South Indian options across Sukhumvit, Pahurat and Silom areas.",
    category: "indian-audience",
    image: blogBkkIndianFood,
    date: "May 5, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/best-indian-restaurants-bangkok/",
  },
  {
    title: "INR to Thai Baht 2026: Bangkok Currency Guide for Indians",
    description:
      "Complete Bangkok currency guide for Indian travelers — INR to THB rate, where to exchange, ATM tips, credit cards and how much cash to carry.",
    category: "indian-audience",
    image: blogBkkCurrencyIn,
    date: "May 4, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/inr-to-thai-baht-guide/",
  },
  {
    title: "Bangkok Honeymoon Guide 2026: Best Plan for Indian Couples",
    description:
      "Complete Bangkok honeymoon guide for Indian couples — best resorts, romantic experiences, packages, costs and 5-night itinerary tested by 1000+ couples.",
    category: "indian-audience",
    image: blogBkkHoneymoonIn,
    date: "May 3, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/bangkok-honeymoon-for-indians/",
  },
  {
    title: "Is Bangkok Safe for Indian Tourists 2026? Honest Safety Guide",
    description:
      "Honest 2026 Bangkok safety guide for Indian travelers including women — common scams, safe neighborhoods, transport tips and emergency contacts.",
    category: "indian-audience",
    image: blogBkkSafetyIn,
    date: "May 2, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/bangkok-safety-for-indians/",
  },
  {
    title: "Bangkok Tips for Indian Families 2026: 15 Things to Know",
    description:
      "15 must-know tips for Indian families visiting Bangkok — vegetarian food, kid-friendly attractions, hotel picks, weather and senior parent travel advice.",
    category: "indian-audience",
    image: blogBkkIndianFamilyTips,
    date: "May 1, 2026",
    readTime: "10 min read",
    link: "/thailand/bangkok/destination-guides/indian-audience/bangkok-tips-indian-families/",
  },

  // ===================== MICRO BLOGS =====================
  {
    title: "Bangkok Temple Dress Code 2026: What to Wear (and Avoid)",
    description:
      "What to wear at Bangkok temples — Grand Palace dress code, allowed clothing, banned items and rental options if you forget.",
    category: "micro",
    image: blogBkkTempleDress,
    date: "May 6, 2026",
    readTime: "5 min read",
    link: "/thailand/bangkok/destination-guides/micro/bangkok-temple-dress-code/",
  },
  {
    title: "Best Time to Visit Bangkok 2026: Month-by-Month Guide",
    description:
      "Best time to visit Bangkok — month-by-month weather, prices, festivals and the ideal months for first-time Indian travelers.",
    category: "micro",
    image: blogBkkBestTime,
    date: "May 5, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/micro/best-time-to-visit-bangkok/",
  },
  {
    title: "Bangkok in Monsoon 2026: Should You Visit in Rain Season?",
    description:
      "Bangkok monsoon guide — what to expect June to October, what's open, what's affected and is it worth visiting in the rainy season.",
    category: "micro",
    image: blogBkkMonsoon,
    date: "May 4, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/micro/bangkok-monsoon-guide/",
  },
  {
    title: "Bangkok SIM Card 2026: Best Tourist Plans for Indian Travelers",
    description:
      "Best Bangkok tourist SIM card options 2026 — DTAC, AIS, TrueMove plans, eSIM alternatives, prices and where to buy from India.",
    category: "micro",
    image: blogBkkSim,
    date: "May 3, 2026",
    readTime: "6 min read",
    link: "/thailand/bangkok/destination-guides/micro/bangkok-sim-card-guide/",
  },
  {
    title: "Bangkok Tipping Guide 2026: How Much to Tip Where",
    description:
      "Bangkok tipping etiquette — how much to tip taxis, restaurants, hotels, spas, tours and tour guides in 2026.",
    category: "micro",
    image: blogBkkTipping,
    date: "May 2, 2026",
    readTime: "5 min read",
    link: "/thailand/bangkok/destination-guides/micro/bangkok-tipping-guide/",
  },
  {
    title: "Bangkok Shopping Guide 2026: Best Markets, Malls & Bargaining",
    description:
      "Best Bangkok shopping spots — Chatuchak, Platinum, MBK, Pratunam, ICONSIAM — plus bargaining tips and what to buy.",
    category: "micro",
    image: blogBkkShopping,
    date: "May 1, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/micro/bangkok-shopping-guide/",
  },

  // ===================== TRANSFER BLOGS =====================
  {
    title: "Suvarnabhumi (BKK) Airport Transfer 2026: Best Options & Costs",
    description:
      "Complete Suvarnabhumi airport to Bangkok hotel transfer guide — taxi, Grab, Airport Rail Link, private cab and prices.",
    category: "transfer",
    image: blogBkkAirport,
    date: "May 6, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/transfer/suvarnabhumi-airport-transfer/",
  },
  {
    title: "Don Mueang (DMK) Airport Transfer 2026: How to Reach Bangkok",
    description:
      "Don Mueang DMK airport to Bangkok hotel transfer guide — taxi, Grab, A1 bus, train and prices for budget travelers.",
    category: "transfer",
    image: blogDmkAirport,
    date: "May 5, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/transfer/don-mueang-airport-transfer/",
  },
  {
    title: "Bangkok to Pattaya Transfer 2026: Bus, Taxi & Private Car",
    description:
      "Bangkok to Pattaya transfer options — bus, minivan, private cab, taxi and direct from Suvarnabhumi airport, prices and journey times.",
    category: "transfer",
    image: blogBkkPattayaTransfer,
    date: "May 4, 2026",
    readTime: "8 min read",
    link: "/thailand/bangkok/destination-guides/transfer/bangkok-to-pattaya-transfer/",
  },
  {
    title: "Bangkok Airport Rail Link 2026: Cheapest Way to City Center",
    description:
      "Bangkok Airport Rail Link guide — route, stations, ticket prices, schedule and whether it beats taxi for budget travelers.",
    category: "transfer",
    image: blogBkkRail,
    date: "May 3, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/transfer/bangkok-airport-rail-link/",
  },
  {
    title: "Bangkok Private Transfer 2026: Is It Worth the Extra Cost?",
    description:
      "Bangkok private transfer guide — when to book, costs, sedan vs SUV, top operators and whether it's worth the premium over taxi.",
    category: "transfer",
    image: blogBkkPrivateTransfer,
    date: "May 2, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/transfer/bangkok-private-transfer/",
  },
  {
    title: "Grab vs Taxi in Bangkok 2026: Which Should You Use?",
    description:
      "Grab vs taxi in Bangkok — pricing comparison, safety, language barriers, when to use which and tips for first-time travelers.",
    category: "transfer",
    image: blogBkkGrab,
    date: "May 1, 2026",
    readTime: "7 min read",
    link: "/thailand/bangkok/destination-guides/transfer/grab-vs-taxi-bangkok/",
  },
];

export const getBangkokBlogsByCategory = (cat: BangkokBlogCategory) =>
  bangkokBlogs.filter((b) => b.category === cat);

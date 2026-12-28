import BlogArticleLayout from "@/components/BlogArticleLayout";
import { getSingaporeInternalLinks } from "@/data/blogInternalLinks";
import heroImg from "@/assets/singapore-couple-walking-1.webp";

const BlogSingaporeHoneymoonItinerary = () => (
  <BlogArticleLayout
    title="Singapore Honeymoon Itinerary (5 Days) — Romantic Plan for Couples 2026"
    description="Romantic 5-day Singapore honeymoon itinerary — Marina Bay Sands, Sentosa, sunset cable car, river cruise, Wings of Time and Gardens by the Bay with INR cost tips for Indian couples."
    heroImage={heroImg}
    heroAlt="Couple walking together in Singapore at night"
    author="Yellodae Travel Expert"
    date="May 20, 2026"
    readTime="11 min read"
    category="Itinerary Blogs"
    keywords={["singapore honeymoon itinerary","singapore honeymoon package","singapore for couples","romantic singapore plan","singapore honeymoon from india"]}
    guidesLink="/singapore/destination-guides/"
    guidesLabel="Singapore Smart Guides"
    subCategory={{ label: "Itinerary Guides", link: "/singapore/destination-guides/#itinerary" }}
    cityHub={{ city: "Singapore", thingsToDoLink: "/singapore/things-to-do/", transfersLink: "/singapore-budget-airport-transfers/" }}
    sections={[
      { type: "paragraph", content: "Looking for a stylish, romantic getaway? This 5-day Singapore honeymoon itinerary is designed for Indian couples who want a mix of skyline glamour, Sentosa island time, sunset views and intimate dining — without the chaos of a packed family plan." },
      { type: "heading", content: "Quick Overview (5 Days Honeymoon Plan)" },
      { type: "list", items: [
        "Day 1 — Arrival + Marina Bay + Garden Rhapsody",
        "Day 2 — Singapore Flyer + River Cruise + Clarke Quay Dinner",
        "Day 3 — Sentosa Cable Car + Beach Day + Wings of Time",
        "Day 4 — Universal Studios (optional) OR Spa + Couple Activities",
        "Day 5 — Brunch + Shopping + Departure",
      ] },
      { type: "heading", content: "Day 1: Arrival + Marina Bay + Garden Rhapsody" },
      { type: "paragraph", content: "Arrive at Changi Airport — book a private transfer for a relaxed start. Check in to a romantic stay near Marina Bay (Marina Bay Sands or Pan Pacific are top picks). Evening: stroll along Marina Bay promenade, photo stop at the Merlion, walk across the Helix Bridge and head to Gardens by the Bay for the free Garden Rhapsody light show under the Supertrees." },
      { type: "heading", content: "Day 2: Singapore Flyer + River Cruise + Clarke Quay" },
      { type: "paragraph", content: "Spend a leisurely morning at Cloud Forest and Flower Dome. Late afternoon: book a private capsule on the Singapore Flyer at sunset for unforgettable 360° views. Follow it with a relaxed Singapore River Cruise from Clarke Quay and end the day with a candlelight riverside dinner." },
      { type: "cta", content: "Book a romantic Singapore River Cruise", link: "/singapore/things-to-do/", linkText: "Book River Cruise" },
      { type: "heading", content: "Day 3: Sentosa Cable Car + Beach + Wings of Time" },
      { type: "paragraph", content: "Head to Sentosa via the Mount Faber Line Cable Car — opt for a glass-bottom cabin if possible. Spend the day at Palawan Beach (the calmer, prettier side) and enjoy a couples’ lunch at a beach club. Sunset: Sentosa SkyHelix ride. Night: front-row tickets to the Wings of Time laser, fire and water show on Sentosa Beach." },
      { type: "cta", content: "Book Sentosa Cable Car (Mount Faber Line)", link: "/singapore/things-to-do/", linkText: "Book Cable Car" },
      { type: "heading", content: "Day 4: Universal Studios OR Spa + Couple Activities" },
      { type: "paragraph", content: "Pick your style. Adventurous couples: spend the day at Universal Studios Singapore — Transformers, Battlestar Galactica and Revenge of the Mummy are perfect for shared thrills. Relaxed couples: do a couples spa at Resorts World, brunch at Tanjong Beach Club and an evening drinks session at a rooftop bar like CÉ LA VI or 1-Altitude." },
      { type: "heading", content: "Day 5: Brunch + Shopping + Departure" },
      { type: "paragraph", content: "Final day — late brunch at Marina Bay Sands or a café in Tiong Bahru. Spend a few hours shopping at Orchard Road or ION Orchard for souvenirs and luxury picks. Don’t miss Jewel Changi’s Rain Vortex on your way out. Transfer to Changi Airport for departure." },
      { type: "heading", content: "Why This Honeymoon Itinerary Works" },
      { type: "list", items: [
        "Slow mornings + romantic evenings — no rushed sightseeing",
        "Sunset moments built in — Flyer, Cable Car, SkyHelix",
        "Mix of glamour (Marina Bay) and beach time (Sentosa)",
        "Optional theme park day for couples who love adventure",
      ] },
      { type: "heading", content: "Estimated Cost from India (Per Couple, 2026)" },
      { type: "list", items: [
        "Comfort honeymoon — ₹1,60,000 to ₹2,20,000 (4-star, private transfers)",
        "Premium honeymoon — ₹2,50,000 to ₹3,50,000 (Marina Bay Sands, premium tickets)",
        "Luxury honeymoon — ₹4,00,000+ (suite stays, private cruises, fine dining)",
      ] },
      { type: "heading", content: "Tips for Indian Couples" },
      { type: "list", items: [
        "Request honeymoon perks when booking — most Marina Bay hotels offer them",
        "Pre-book Wings of Time and the Singapore Flyer for premium seats/cabins",
        "Carry formals — many fine-dining venues have a smart dress code",
        "Use Grab for late-night returns instead of MRT after 11 PM",
      ] },
      { type: "heading", content: "Final Verdict" },
      { type: "paragraph", content: "This Singapore honeymoon itinerary delivers a polished, romantic 5-day trip — Marina Bay glamour, Sentosa beach time, sunset rides and intimate dinners — without overpacking the schedule. Perfect for Indian couples who want a stylish honeymoon close to home." },
      { type: "cta", content: "Plan your Singapore honeymoon with curated experiences", link: "/singapore/things-to-do/", linkText: "Explore Couple Experiences" },
    ]}
    relatedActivities={[
      { title: "Singapore Flyer Premium Capsule", link: "/singapore/things-to-do/" },
      { title: "Sentosa Cable Car (Mount Faber Line)", link: "/singapore/things-to-do/" },
      { title: "Wings of Time Sentosa Show", link: "/singapore/things-to-do/" },
      { title: "Singapore River Cruise (Clarke Quay)", link: "/singapore/things-to-do/" },
    ]}
    relatedLinks={[
      { title: "3 Days Singapore Itinerary with USS & Sentosa", link: "/singapore/destination-guides/itinerary/singapore-3-days-itinerary-with-uss-sentosa/" },
      { title: "4 Days Singapore Itinerary with Night Safari", link: "/singapore/destination-guides/itinerary/singapore-4-days-itinerary-with-night-safari/" },
      { title: "5 Days Singapore Itinerary (Complete Plan)", link: "/singapore/destination-guides/itinerary/singapore-5-days-complete-itinerary/" },
      { title: "Singapore Trip Cost from India with Activities", link: "/singapore/destination-guides/indian-audience/singapore-trip-cost-from-india-with-activities/" },
      { title: "Singapore Flyer vs SkyHelix Sentosa", link: "/singapore/destination-guides/comparison/singapore-flyer-vs-skyhelix-sentosa/" },
    ]}
    internalLinks={getSingaporeInternalLinks("/singapore/destination-guides/itinerary/singapore-honeymoon-itinerary")}
  />
);

export default BlogSingaporeHoneymoonItinerary;

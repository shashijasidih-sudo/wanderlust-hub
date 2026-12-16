import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";
import heroBeach from "@/assets/hero-thailand-beach.jpg";
import phiPhi from "@/assets/phi-phi-3.webp";
import bangkokTemple from "@/assets/bangkok-temple-3.jpg";
import pattayaBeach from "@/assets/pattaya-tropical-beach-1.jpg";

const trendingItems = [
  {
    title: "Best Thailand Activities to Book Online",
    image: heroBeach,
    slug: "/thailand/destination-guides/best-thailand-activities/",
  },
  {
    title: "Top Phuket Island Tours for Indian Travelers",
    image: phiPhi,
    slug: "/thailand/phuket/destination-guides/activity/top-phuket-island-tours/",
  },
  {
    title: "Best Things to Do in Bangkok (2026 Guide)",
    image: bangkokTemple,
    slug: "/thailand/bangkok/things-to-do/",
  },
  {
    title: "Best Things to Do in Pattaya (2026 Guide)",
    image: pattayaBeach,
    slug: "/thailand/pattaya/things-to-do/",
  },
  {
    title: "Bangkok Activities Booking Guide",
    image: bangkokTemple,
    slug: "/thailand/bangkok/destination-guides/activity/bangkok-activities-guide/",
  },
  {
    title: "Best Pattaya Activities for First-Time Visitors",
    image: pattayaBeach,
    slug: "/thailand/pattaya/destination-guides/activity/best-pattaya-activities/",
  },
];

const ThailandTrending = () => {
  return (
    <section className="py-10 md:py-14 bg-muted/30">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Thailand Trending Activities
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6 max-w-7xl mx-auto">
          {trendingItems.map((item) => (
            <Card
              key={item.title}
              className="group overflow-hidden hover:shadow-card-hover transition-all duration-300"
            >
              <Link to={item.slug} aria-label={item.title} className="block">
                <div className="relative h-52 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={416}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
              </Link>
              <div className="p-4 flex flex-col gap-3">
                <h3 className="font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors">
                  <Link to={item.slug} className="hover:text-primary">
                    {item.title}
                  </Link>
                </h3>
                <Button
                  asChild
                  size="sm"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Link to={item.slug}>Explore Now</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThailandTrending;

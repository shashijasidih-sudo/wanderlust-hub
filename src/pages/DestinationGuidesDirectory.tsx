import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Seo from "@/components/seo/Seo";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  buildDestinationGuidesDirectory,
  type DirectoryDestination,
  type DirectoryGroup,
} from "@/data/destinationGuidesDirectory";

const SEO_TITLE = "Destination Guides: Thailand, Singapore, Dubai & Japan | Yellodae";
const SEO_DESC =
  "Browse every Yellodae destination guide by place: Thailand and its cities, Singapore, Dubai, Japan and the Netherlands, with activities, costs, itineraries and transfers.";
const PATH = "/destination-guides/";
const ORIGIN = "https://yellodae.com";

const HubLink = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
  >
    {label}
    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
  </Link>
);

const GuideGroups = ({ groups, as: Heading }: { groups: DirectoryGroup[]; as: "h3" | "h4" }) => (
  <div className="space-y-6">
    {groups.map((group) => (
      <div key={group.label}>
        <Heading className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {group.label}
        </Heading>
        <ul className="gap-x-8 md:columns-2 lg:columns-3">
          {group.guides.map((guide) => (
            <li key={guide.href} className="break-inside-avoid py-1.5">
              <Link
                to={guide.href}
                className="text-sm leading-snug text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const DestinationSection = ({ destination }: { destination: DirectoryDestination }) => (
  <section id={destination.id} className="scroll-mt-24 border-t border-border py-10 first:border-t-0 first:pt-0">
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 className="text-2xl font-bold text-foreground">{destination.name}</h2>
      <HubLink to={destination.hubLink} label={destination.hubLabel} />
    </div>

    <GuideGroups groups={destination.groups} as="h3" />

    {destination.children?.map((city) => (
      <div key={city.id} id={city.id} className="mt-10 scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-2">
          <h3 className="text-lg font-semibold text-foreground">{city.name}</h3>
          <HubLink to={city.hubLink} label={city.hubLabel} />
        </div>
        <GuideGroups groups={city.groups} as="h4" />
      </div>
    ))}
  </section>
);

const DestinationGuidesDirectory = () => {
  const destinations = useMemo(() => buildDestinationGuidesDirectory(), []);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Destination Guides",
      description: SEO_DESC,
      url: `${ORIGIN}${PATH}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Destination Guides", item: `${ORIGIN}${PATH}` },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Seo title={SEO_TITLE} description={SEO_DESC} path={PATH} jsonLd={jsonLd} />
      <Header />
      <main className="flex-1">
        <div className="container px-4 py-8">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Destination Guides</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className="text-3xl font-bold text-foreground md:text-4xl">Destination Guides</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Every Yellodae guide in one place, organised by destination. Pick a place to see its guides, or open a
            destination hub for the full collection.
          </p>

          <nav aria-label="Destinations" className="mb-10 mt-6 flex flex-wrap gap-2">
            {destinations.map((d) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {d.name}
              </a>
            ))}
          </nav>

          {destinations.map((d) => (
            <DestinationSection key={d.id} destination={d} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DestinationGuidesDirectory;

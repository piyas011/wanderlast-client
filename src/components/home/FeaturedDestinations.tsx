import Link from "next/link";
import { ArrowRight } from "lucide-react";

import DestinationCard from "@/components/home/DestinationCard";
import { Destinations } from "@/types";
// import { destinations } from "@/data/destinations";

export default async function FeaturedDestinations() {
  const res = await fetch("http://localhost:5000/destinations");
  const destinations: Destinations = await res.json();
  return (
    <section className="bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-500">
              Explore the world
            </p>
            <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[32px]">
              Featured Destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="hidden items-center gap-2 text-[12px] font-semibold text-slate-800 sm:flex"
          >
            View All Destinations
            <ArrowRight className="size-4 text-cyan-500" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map((destination) => (
            <DestinationCard key={destination.name} destination={destination} />
          ))}
        </div>
        <Link
          href="/destinations"
          className="mt-7 flex items-center justify-center gap-2 text-[12px] font-semibold text-slate-800 sm:hidden"
        >
          View All Destinations
          <ArrowRight className="size-4 text-cyan-500" />
        </Link>
      </div>
    </section>
  );
}

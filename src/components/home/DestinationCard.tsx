import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";

import type { Destination } from "@/types";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href="#"
      className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_8px_25px_rgba(15,23,42,0.07)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={destination.imageUrl}
          alt={destination.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {destination.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-cyan-500 px-2.5 py-1 text-[10px] font-semibold text-white">
            {destination.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[16px] font-semibold text-slate-900">
              {destination.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
              <MapPin className="size-3 text-cyan-500" />
              {destination.location}
            </p>
          </div>
          <span className="flex items-center gap-1 text-[11px] font-medium text-slate-700">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            {destination.rating}
          </span>
        </div>
        <p className="mt-3 text-[12px] leading-5 text-slate-500">
          {destination.includedFacilities}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <p className="text-[12px] text-slate-500">
            <span className="text-[16px] font-bold text-slate-900">
              {destination.price}
            </span>{" "}
            / person
          </p>
          <Link
            href="/destinations"
            aria-label={`View ${destination.name}`}
            className="text-cyan-500 transition-colors hover:text-cyan-700"
          >
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </Link>
  );
}

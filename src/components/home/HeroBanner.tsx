import { ChevronDown, Search } from "lucide-react";

import HeroContent from "@/components/home/HeroContent";

const searchFields = [
  { label: "Location", value: "Address, City, or Zip" },
  { label: "Date/Duration", value: "Anytime/3 Days" },
  { label: "Budget", value: "$0-$5000" },
  { label: "People", value: "5-10" },
];

export default function HeroBanner() {
  return (
    <section className="relative">
      <div
        className="relative flex min-h-[430px] items-center overflow-hidden bg-cover bg-center md:min-h-[430px]"
        style={{ backgroundImage: "url('/assets/Banner.png')" }}
      >
        <div className="absolute inset-0 bg-slate-950/55" />
        <HeroContent />
      </div>

      <form
        className="grid w-full grid-cols-1 bg-slate-700/90 text-white sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_1fr_auto]"
      >
        {searchFields.map((field) => (
          <label
            key={field.label}
            className="flex min-h-[58px] cursor-pointer items-center border-b border-white/30 px-4 sm:border-r lg:min-h-[52px] lg:px-6"
          >
            <span className="flex-1">
              <span className="block text-[13px] font-medium sm:text-[14px]">
                {field.label}
              </span>
              <span className="mt-0.5 block text-[11px] text-white/75">
                {field.value}
              </span>
            </span>
            <ChevronDown className="size-3.5 text-white/60 lg:hidden" />
          </label>
        ))}
        <button
          type="submit"
          className="flex min-h-[58px] items-center justify-center gap-2 bg-cyan-500 px-7 text-[13px] font-medium text-white transition-colors hover:bg-cyan-600 lg:min-h-[52px]"
          aria-label="Search destinations"
        >
          <Search className="size-4 lg:hidden" />
          Search
        </button>
      </form>
    </section>
  );
}

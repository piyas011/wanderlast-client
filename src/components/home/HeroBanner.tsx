import { ChevronDown, Search } from "lucide-react";

import { destinations } from "@/data/destinations";
import HeroContent from "@/components/home/HeroContent";

const searchFields = [
  {
    id: "location",
    label: "Location",
    placeholder: "Address, City, or Zip",
    options: destinations.flatMap(({ name, location }) => [name, location]),
  },
  {
    id: "date-duration",
    label: "Date/Duration",
    placeholder: "Anytime / 3 Days",
    options: ["Weekend / 2 Days", "One Week / 7 Days", "Two Weeks / 14 Days"],
  },
  {
    id: "budget",
    label: "Budget",
    placeholder: "$0-$5000",
    options: ["$0-$1000", "$1000-$3000", "$3000-$5000", "$5000+"],
  },
  {
    id: "people",
    label: "People",
    placeholder: "5-10",
    options: ["1-2", "3-4", "5-10", "10+"],
  },
];

export default function HeroBanner() {
  return (
    <section className="relative">
      <div
        className="relative flex min-h-107.5 items-center overflow-hidden bg-cover bg-center md:min-h-107.5"
        style={{ backgroundImage: "url('/assets/Banner.png')" }}
      >
        <div className="absolute inset-0 bg-slate-950/55" />
        <HeroContent />
      </div>

      <form className="grid w-full grid-cols-1 bg-slate-700/90 text-white sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_1fr_auto]">
        {searchFields.map((field) => (
          <label
            key={field.id}
            htmlFor={field.id}
            className="flex min-h-14.5 cursor-text items-center border-b border-white/30 px-4 sm:border-r lg:min-h-13 lg:px-6"
          >
            <span className="flex-1">
              <span className="block text-[13px] font-medium sm:text-[14px]">
                {field.label}
              </span>
              <input
                id={field.id}
                name={field.id}
                type="text"
                list={`${field.id}-options`}
                placeholder={field.placeholder}
                autoComplete="off"
                className="mt-0.5 block w-full min-w-0 border-0 bg-transparent p-0 text-[11px] text-white placeholder:text-white/75 focus-visible:outline-none sm:text-xs"
              />
              <datalist id={`${field.id}-options`}>
                {field.options.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-3.5 text-white/60 lg:hidden"
            />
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

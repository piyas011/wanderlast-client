import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HeroContent() {
  return (
    <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center text-white">
      <h1 className="max-w-[650px] text-[42px] leading-[0.98] font-medium tracking-[-0.055em] sm:text-[58px] md:text-[68px]">
        Discover Your
        <br />
        Next Adventure
      </h1>
      <p className="mt-5 max-w-[520px] text-[12px] leading-5 text-white/85 sm:text-[14px] sm:leading-6">
        Explore breathtaking destinations and create unforgettable memories with
        <br className="hidden sm:block" /> our curated travel experiences.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          className="h-[38px] rounded-none bg-cyan-500 px-5 text-[11px] text-white hover:bg-cyan-600 sm:h-[42px] sm:px-6 sm:text-[12px]"
        >
          <Link href="/destinations" className="flex items-center gap-5">
            EXPLORE NOW
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-[38px] rounded-none border-white/30 bg-white/15 px-5 text-[11px] text-white backdrop-blur-sm hover:bg-white/25 hover:text-white sm:h-[42px] sm:px-6 sm:text-[12px]"
        >
          <Link href="/destinations">VIEW DESTINATION</Link>
        </Button>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <section className="relative min-h-[260px] overflow-hidden">
      <Image
        src="/assets/CTA.png"
        alt="Tropical island seen from above"
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-slate-950/72" />
      <div className="relative z-10 flex min-h-[260px] items-center justify-center px-5 py-12 text-center text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Start your journey</p>
          <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[38px]">Ready To Start Your Journey?</h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[12px] leading-5 text-white/75 sm:text-[14px]">
            Discover amazing destinations and create unforgettable memories with Wanderlast.
          </p>
          <Button size="lg" className="mt-6 h-10 rounded-sm bg-cyan-500 px-6 text-[12px] text-white hover:bg-cyan-600">
            <Link href="/destinations">Explore Destinations</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

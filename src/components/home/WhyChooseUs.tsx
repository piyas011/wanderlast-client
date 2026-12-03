import { Headset, Map, ShieldCheck } from "lucide-react";

import FeatureCard from "@/components/home/FeatureCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: Map,
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#eefbff] px-5 py-16 sm:px-8 sm:py-20 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <h2 className="text-[38px] font-normal leading-tight tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-[56px]">
            Why Choose Wanderlust
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>
        <Carousel opts={{ align: "start" }} className="mt-10 sm:mt-12">
          <CarouselContent>
            {features.map((feature) => (
              <CarouselItem key={feature.title} className="sm:basis-1/2 lg:basis-1/3">
                <FeatureCard {...feature} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex justify-center gap-3 lg:hidden">
            <CarouselPrevious className="static inset-auto m-0" />
            <CarouselNext className="static inset-auto m-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}

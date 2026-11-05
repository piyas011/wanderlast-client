import { BadgeDollarSign, Headset, ShieldCheck } from "lucide-react";

import FeatureCard from "@/components/home/FeatureCard";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description: "Travel with confidence through safe bookings and reliable experiences.",
  },
  {
    icon: BadgeDollarSign,
    title: "Best Price Guarantee",
    description: "Find great travel experiences at the most competitive prices.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Our friendly support team is available whenever you need help.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-sky-50 px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-500">Our difference</p>
          <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[32px]">Why Choose Wanderlast</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Star } from "lucide-react";

import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="grid grid-cols-[84px_1fr] gap-4 rounded-lg bg-white px-3 py-4 shadow-[0_7px_24px_rgba(15,23,42,0.06)] sm:grid-cols-[100px_1fr] sm:px-4 sm:py-5">
      <div className="relative h-[110px] overflow-hidden rounded-md bg-slate-100 sm:h-[130px]">
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          fill
          sizes="100px"
          className="object-cover"
        />
      </div>
      <div>
        <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="size-3 fill-current" />
          ))}
        </div>
        <blockquote className="mt-2 text-[11px] leading-[1.55] text-slate-600 sm:text-[12px]">
          &ldquo;{testimonial.message}&rdquo;
        </blockquote>
        <div className="mt-3">
          <h3 className="text-[12px] font-semibold text-slate-900">{testimonial.name}</h3>
          <p className="mt-0.5 text-[10px] text-slate-400">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}

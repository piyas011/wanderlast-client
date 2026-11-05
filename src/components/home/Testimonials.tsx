"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import TestimonialCard from "@/components/home/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleTestimonials = [
    testimonials[startIndex % testimonials.length],
    testimonials[(startIndex + 1) % testimonials.length],
  ];

  const previous = () => {
    setStartIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setStartIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section className="bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-500">Traveler stories</p>
            <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[32px]">What Travelers Say</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={previous} className="flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500 hover:text-cyan-500" aria-label="Previous testimonials">
              <ChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={next} className="flex size-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500 hover:text-cyan-500" aria-label="Next testimonials">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

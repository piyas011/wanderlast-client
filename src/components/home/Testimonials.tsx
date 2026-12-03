import TestimonialCard from "@/components/home/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Testimonials() {
  return (
    <section className="bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <Carousel opts={{ align: "start", loop: true, slidesToScroll: 1 }}>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-500">Traveler stories</p>
              <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[32px]">What Travelers Say</h2>
            </div>
            <div className="flex gap-2">
              <CarouselPrevious
                size="icon"
                className="static m-0 border-slate-200 bg-white text-slate-500 shadow-none hover:border-cyan-500 hover:bg-white hover:text-cyan-500"
                aria-label="Previous testimonials"
              />
              <CarouselNext
                size="icon"
                className="static m-0 border-slate-200 bg-white text-slate-500 shadow-none hover:border-cyan-500 hover:bg-white hover:text-cyan-500"
                aria-label="Next testimonials"
              />
            </div>
          </div>
          <CarouselContent className="-ml-5 mt-7">
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.name} className="pl-5 md:basis-1/2">
                <TestimonialCard testimonial={testimonial} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

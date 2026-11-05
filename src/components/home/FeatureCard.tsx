import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="flex flex-col items-center rounded-lg border border-slate-100 bg-white px-5 py-7 text-center shadow-[0_7px_24px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:items-start sm:text-left">
      <span className="flex size-11 items-center justify-center rounded-full bg-cyan-50 text-cyan-500">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-[12px] leading-5 text-slate-500">{description}</p>
    </article>
  );
}

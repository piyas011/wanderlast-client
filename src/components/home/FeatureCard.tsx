import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="h-full min-h-[220px] border-b border-slate-200 bg-white px-7 py-9 sm:px-9 sm:py-10">
      <Icon aria-hidden="true" className="size-10 text-cyan-600" />
      <h3 className="mt-5 text-[25px] font-normal leading-tight tracking-[-0.04em] text-slate-950">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
    </article>
  );
}

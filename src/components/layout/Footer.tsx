import Link from "next/link";
import { Camera, Globe2, Mail, MessageCircle, Users } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "My Bookings", href: "/my-bookings" },
  { name: "Admin", href: "/admin" },
];

const destinations = [
  { name: "Bali", href: "/destinations" },
  { name: "Santorini", href: "/destinations" },
  { name: "Maldives", href: "/destinations" },
  { name: "Swiss Alps", href: "/destinations" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-5 py-12 text-white sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
        <div>
          <Link href="/" className="text-[24px] font-bold text-cyan-400">Wanderlast</Link>
          <p className="mt-4 max-w-[260px] text-[12px] leading-5 text-slate-400">
            Discover breathtaking destinations and create unforgettable memories through thoughtfully curated travel experiences.
          </p>
          <div className="mt-5 flex gap-3 text-slate-400">
            {[Camera, Globe2, MessageCircle, Users].map((Icon, index) => (
              <Link key={index} href="/" aria-label="Social media" className="transition-colors hover:text-cyan-400">
                <Icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[14px] font-semibold">Quick Links</h2>
          <nav className="mt-4 flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-[12px] text-slate-400 transition-colors hover:text-cyan-400">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-[14px] font-semibold">Destinations</h2>
          <nav className="mt-4 flex flex-col gap-2.5">
            {destinations.map((link) => (
              <Link key={link.name} href={link.href} className="text-[12px] text-slate-400 transition-colors hover:text-cyan-400">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-[14px] font-semibold">Contact</h2>
          <div className="mt-4 flex flex-col gap-3 text-[12px] text-slate-400">
            <Link href="mailto:hello@wanderlast.com" className="flex items-center gap-2 transition-colors hover:text-cyan-400">
              <Mail className="size-4 text-cyan-400" />
              hello@wanderlast.com
            </Link>
            <p>About Us</p>
            <p>Travel Support</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-slate-800 pt-5 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright © 2026 Wanderlast. All rights reserved.</p>
        <p>Privacy Policy · Terms of Service</p>
      </div>
    </footer>
  );
}

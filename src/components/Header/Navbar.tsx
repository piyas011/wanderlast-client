"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "My Bookings", href: "/my-bookings" },
  { name: "Admin", href: "/admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <nav className="relative mx-auto flex h-[46px] items-center justify-between px-3 sm:px-5">
        {/* Left Navigation */}
        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[12px] font-medium transition-colors duration-200 lg:text-[13px] ${
                isActive(link.href)
                  ? "text-cyan-600"
                  : "text-gray-800 hover:text-cyan-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-9"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="left" className="w-[280px]">
              <SheetHeader>
                <SheetTitle className="text-left text-2xl font-bold text-cyan-600">
                  Wanderlast
                </SheetTitle>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? "bg-cyan-50 text-cyan-700"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t pt-5">
                <Link href="/profile">
                  <Button variant="outline" className="w-full">
                    <UserRound className="mr-2 size-4" />
                    Profile
                  </Button>
                </Link>

                <Link href="/login">
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>

                <Link href="/signup">
                  <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-xl font-bold tracking-tight text-cyan-500 md:text-[23px]"
        >
          Wanderlast
        </Link>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <Link
            href="/profile"
            className="flex items-center gap-1 text-[12px] font-medium text-gray-800 transition-colors hover:text-cyan-600 lg:text-[13px]"
          >
            <UserRound className="size-4" />
            Profile
          </Link>

          <Link
            href="/login"
            className="text-[12px] font-medium text-gray-800 transition-colors hover:text-cyan-600 lg:text-[13px]"
          >
            Login
          </Link>

          <Link href="/signup">
            <Button
              size="sm"
              className="h-[30px] bg-cyan-500 px-3 text-[12px] text-white hover:bg-cyan-600 lg:px-4 lg:text-[13px]"
            >
              Sign Up
            </Button>
          </Link>
        </div>

        {/* Mobile Right Spacer */}
        <div className="w-10 md:hidden" />
      </nav>
    </header>
  );
}

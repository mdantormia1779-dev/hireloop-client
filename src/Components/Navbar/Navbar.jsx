"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { authClient } from '@/lib/auth-client';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  //  correct session hook (better-auth)
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  //  FIXED SIGNOUT
  const handleSignOut = async () => {
    await authClient.signOut();
  };

  const navLinks = [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Company", href: "/company" },
    { label: "Pricing", href: "/pricing" },
  ];

  if (isPending) {
    return (
      <div className="h-20 flex items-center justify-center bg-[#0B0B0F] text-white">
        Loading...
      </div>
    );
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600 to-fuchsia-500 shadow-lg">
            <span className="text-xl font-bold text-white">P</span>
          </div>

          <h1 className="hidden text-lg font-bold text-white sm:block">
            Hire Loop
          </h1>
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-6 md:flex">

            {/* NAV LINKS */}
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="h-6 w-px bg-white/20" />

            {/* AUTH SECTION */}
            <div className="flex items-center gap-4">

              {user ? (
                <>
                  <span className="text-sm text-white">
                    Hi, {user.name}
                  </span>

                  <Button
                    onClick={handleSignOut}
                    variant="ghost"
                    className="text-white"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Sign In
                </Link>
              )}

              {/* GET STARTED (FIXED) */}
              <Link href="/signup">
                <Button
                  radius="lg"
                  className="h-11 bg-white px-6 text-sm font-semibold text-black hover:bg-gray-200"
                >
                  Get Started
                </Button>
              </Link>

            </div>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0F] md:hidden">
          <div className="space-y-3 px-4 py-6">

            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-4 space-y-3">

              {user ? (
                <>
                  <p className="text-white">Hi, {user.name}</p>

                  <Button
                    onClick={handleSignOut}
                    className="w-full"
                    variant="ghost"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-violet-400"
                  >
                    Sign In
                  </Link>

                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-white text-black">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}

            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
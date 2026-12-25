"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useExercise } from "../context/ExerciseContext";

const Navbar = () => {
  const pathname = usePathname();
  const { todaysPlan, saveLater, loaded } = useExercise();

  const isHomeActive = pathname === "/" || pathname.startsWith("/workLibrary");
  const isPlanActive = pathname.startsWith("/my-plan");

  const linkClass = (active) =>
    active
      ? "rounded-full bg-[#1d2d0d] px-3 py-2 text-xs font-semibold text-brand sm:px-5 sm:text-sm"
      : "rounded-full px-3 py-2 text-xs text-gray-400 transition hover:text-white sm:px-5 sm:text-sm";

  return (
    <header className="border-b border-white/5 bg-[#0c0d10] text-white">
      <div className="mx-auto flex h-[81px] max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/assets/logo.png" alt="FITLOG logo" width={32} height={32} />
          <span className="font-display text-lg font-bold tracking-wide">FITLOG</span>
        </Link>

        {/* Center Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link href="/" className={linkClass(isHomeActive)}>
            Workouts
          </Link>
          <Link href="/my-plan" className={linkClass(isPlanActive)}>
            My Plan
          </Link>
        </nav>

        {/* Right Side badges */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link href="/my-plan" className="flex items-center gap-2 text-sm">
            <span className="hidden text-gray-300 sm:inline">Plan</span>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-black">
              {loaded ? todaysPlan.length : 0}
            </span>
          </Link>

          <Link href="/my-plan" className="flex items-center gap-2 text-sm">
            <span className="hidden text-gray-400 sm:inline">Saved</span>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-gray-600 px-1 text-xs text-gray-300">
              {loaded ? saveLater.length : 0}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

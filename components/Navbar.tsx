"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/50 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Abstract Lightning/Banana SVG */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
              fill="url(#banana-gradient)"
            />
            <defs>
              <linearGradient
                id="banana-gradient"
                x1="3"
                y1="2"
                x2="21"
                y2="22"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F97316" />
                <stop offset="1" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Maazaa Man
          </span>
        </div>

        <button className="relative group overflow-hidden rounded-full bg-white text-black px-6 py-2 font-semibold">
          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Order Now</span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {/* Glowing effect */}
          <div className="absolute inset-0 rounded-full blur-md bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
        </button>
      </div>
    </nav>
  );
}

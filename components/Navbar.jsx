"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="w-full bg-orange-400 shadow-lg border-b-4 border-yellow-300 relative z-50">
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-12 py-3 mx-auto max-w-7xl">

        {/* Left: Logo + Text */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <Image
            src="/cat-logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <span className="nes-text is-primary text-lg sm:text-s" style={{ color: "white" }}>
            Meow Translator
          </span>
        </Link>

        {/* Right: Desktop Links */}
        <div className="hidden sm:flex gap-6 items-center">
          <Link
            href="/about"
            className="nes-text text-base cursor-pointer transition-transform hover:scale-110"
            style={{ color: "white" }}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="nes-text text-base cursor-pointer transition-transform hover:scale-110"
            style={{ color: "white" }}
          >
            Contact
          </Link>
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="sm:hidden flex items-center cursor-pointer" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Image
            src="/pixel-menu.png" // pixelated hamburger icon in public folder
            alt="Menu"
            width={32}
            height={32}
          />
        </div>
      </div>

      {/* Mobile Sidebar + Overlay */}
      {sidebarOpen && (
        <>
        

          {/* Sidebar */}
          <div
            className="fixed top-0 right-0 h-screen bg-orange-400 shadow-lg z-50 w-48 transform transition-transform duration-300 flex flex-col pt-4"
          >
            {/* Close Button */}
            <button
              className="nes-btn is-error mx-auto mb-6"
              onClick={() => setSidebarOpen(false)}
            >
              ✖ Close
            </button>

            {/* Links */}
            <Link
              href="/about"
              className="block nes-text text-white text-base px-4 py-3 cursor-pointer hover:bg-orange-500"
              onClick={() => setSidebarOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block nes-text text-white text-base px-4 py-3 cursor-pointer hover:bg-orange-500"
              onClick={() => setSidebarOpen(false)}
            >
              Contact
            </Link>
          </div>
        </>
      )}
    </nav>
  );
}

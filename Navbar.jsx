import React, { useState, useEffect } from "react";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ siteName = "RUTVIK", dark, setDark }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#portfolio", label: "Work" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className={`w-full fixed top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg" 
        : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 group-hover:scale-105">
            {siteName.split(" ").map((s) => s[0]).slice(0, 2).join("")}
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {siteName}
          </span>
        </a>

        <nav className="hidden md:flex gap-2 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="relative px-4 py-2 font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
          <button
            onClick={() => setDark(!dark)}
            className="ml-4 p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all duration-300"
          >
            {dark ? <FiSun className="text-xl text-yellow-400" /> : <FiMoon className="text-xl" />}
          </button>
        </nav>

        <button 
          onClick={() => setOpen(!open)} 
          className="md:hidden p-3 rounded-xl bg-gray-100 dark:bg-gray-800"
        >
          {open ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white dark:bg-gray-900 shadow-xl transition-all duration-300 ${
        open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
      }`}>
        <div className="px-6 py-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setDark(!dark); setOpen(false); }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 font-medium transition-colors"
          >
            {dark ? <FiSun className="text-yellow-400" /> : <FiMoon />}
            <span>{dark ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

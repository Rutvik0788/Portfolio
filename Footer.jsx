import React from "react";
import { FiHeart, FiMail, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";

export default function Footer({ email }) {
  const socialLinks = [
    { icon: <FiGithub />, href: "https://github.com/Rutvik0788", label: "GitHub" },
    { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/rutvik-makwana/", label: "LinkedIn" },
    { icon: <FiInstagram />, href: "https://www.instagram.com/rutvik_makwana_0788", label: "Instagram" },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-100 dark:from-purple-900/20 to-transparent"></div>
      
      <div className="relative border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                RUTVIK
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Frontend Developer & UI Enthusiast
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-purple-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
              <a
                href={`mailto:${email}`}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-purple-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center justify-center gap-2">
              © {new Date().getFullYear()} Made with 
              <FiHeart className="text-red-500 animate-pulse" /> 
              by Rutvik
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

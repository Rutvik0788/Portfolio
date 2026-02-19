import React from "react";
import { site } from "../data";
import logo from "../asrts/Rutvik.JPG";
import { FiDownload, FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center py-16 overflow-hidden">
      {/* Background gradient circles */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
        <div className="space-y-8 fade-in">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full border border-purple-500/20">
            <span className="text-sm font-medium bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              👋 Welcome to my portfolio
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent animate-gradient">
              {site.name}
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
            {site.description}
          </p>

          <div className="flex flex-wrap gap-4 items-center pt-4">
            <a
              href={site.resume}
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <FiDownload className="group-hover:animate-bounce" />
              Download Resume
            </a>
            <a 
              href="#portfolio" 
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-500 font-semibold transition-all duration-300"
            >
              See my work
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="flex justify-center fade-in">
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur-md opacity-50 animate-spin-slow"></div>
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
              <img 
                src={logo} 
                alt="Rutvik" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
              />
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 animate-float">
              <span className="text-2xl">⚛️</span>
            </div>
            <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 animate-float delay-500">
              <span className="text-2xl">🚀</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

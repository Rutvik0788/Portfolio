import React from "react";
import { projects } from "../data";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full text-sm font-medium mb-4">
          Portfolio
        </span>
        <h3 className="text-4xl md:text-5xl font-bold">
          Selected <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">Work</span>
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
          Here are some of my recent projects that showcase my skills and creativity
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

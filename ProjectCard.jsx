import React from "react";
import { FiExternalLink, FiArrowUpRight } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <article 
      className="group relative bg-white dark:bg-gray-800/50 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Quick action button */}
        <a 
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-purple-500 hover:text-white"
        >
          <FiArrowUpRight />
        </a>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags?.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        <h4 className="font-bold text-xl mb-2 group-hover:text-purple-600 transition-colors">
          {project.title}
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {project.description}
        </p>

        <div className="mt-6 flex items-center gap-4">
          <a 
            href={project.link} 
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
          >
            <FiExternalLink />
            Live Preview
          </a>
        </div>
      </div>
    </article>
  );
}

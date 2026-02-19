import React from "react";
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiBootstrap } from "react-icons/si";

const skills = [
  { name: "Node.js", level: 83, icon: <FaNodeJs />, color: "from-green-400 to-emerald-500" },
  { name: "React", level: 75, icon: <FaReact />, color: "from-cyan-400 to-blue-500" },
  { name: "JavaScript", level: 79, icon: <FaJs />, color: "from-yellow-400 to-orange-500" },
  { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss />, color: "from-cyan-400 to-teal-500" },
  { name: "Bootstrap", level: 82, icon: <SiBootstrap />, color: "from-purple-400 to-violet-500" },
  { name: "CSS", level: 80, icon: <FaCss3Alt />, color: "from-blue-400 to-indigo-500" },
  { name: "HTML", level: 77, icon: <FaHtml5 />, color: "from-orange-400 to-red-500" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-full text-sm font-medium mb-4">
          My Expertise
        </span>
        <h3 className="text-4xl md:text-5xl font-bold">
          Tech <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">Stack</span>
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((s, i) => (
          <div 
            key={s.name} 
            className="group relative p-6 bg-white dark:bg-gray-800/50 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
              {s.icon}
            </div>
            <h4 className="font-bold text-lg mb-2">{s.name}</h4>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${s.color} transition-all duration-1000`}
                  style={{ width: `${s.level}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                {s.level}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

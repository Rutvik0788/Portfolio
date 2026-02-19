import React from "react";
import { FiMapPin, FiLinkedin, FiMail, FiCode, FiLayout, FiZap } from "react-icons/fi";

export default function About() {
  const quickFacts = [
    { icon: <FiCode />, title: "Clean Code", desc: "Writing maintainable & scalable code" },
    { icon: <FiLayout />, title: "Responsive Design", desc: "Mobile-first approach" },
    { icon: <FiZap />, title: "Fast Performance", desc: "Optimized for speed" },
  ];

  return (
    <section id="about" className="py-20">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
          About Me
        </span>
        <h2 className="text-4xl md:text-5xl font-bold">
          Know Who <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">I Am</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="p-8 bg-white dark:bg-gray-800/50 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I'm a <span className="font-semibold text-purple-600">Frontend Developer</span> passionate about building clean,
              responsive, and user-friendly web applications. I specialize in
              <span className="font-semibold"> HTML, CSS, JavaScript, React, and Tailwind CSS</span>, turning designs into
              interactive experiences.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <FiMapPin className="text-purple-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                  <p className="font-medium">Rajkot, Gujarat</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <FiLinkedin className="text-blue-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">LinkedIn</p>
                  <p className="font-medium">Rutvik Makwana</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl sm:col-span-2">
                <FiMail className="text-pink-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <a href="mailto:makwanarutvik007@gmail.com" className="font-medium hover:text-purple-600 transition-colors">
                    makwanarutvik007@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {quickFacts.map((fact, i) => (
            <div 
              key={i} 
              className="p-6 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl mb-4">
                {fact.icon}
              </div>
              <h4 className="font-bold text-lg">{fact.title}</h4>
              <p className="text-sm text-white/80 mt-1">{fact.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

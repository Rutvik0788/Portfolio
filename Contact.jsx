import React, { useState } from "react";
import { FiMail, FiPhone, FiLinkedin, FiInstagram, FiSend, FiMapPin } from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 900);
  };

  const contactInfo = [
    { icon: <FiMail />, label: "Email", value: "makwanarutvik007@gmail.com", href: "mailto:makwanarutvik007@gmail.com" },
    { icon: <FiPhone />, label: "Phone", value: "+91 7777948330", href: "tel:+917777948330" },
    { icon: <FiLinkedin />, label: "LinkedIn", value: "Rutvik Makwana", href: "https://www.linkedin.com/in/rutvik-makwana" },
    { icon: <FiInstagram />, label: "Instagram", value: "@rutvik_makwana_0788", href: "https://www.instagram.com/rutvik_makwana_0788" },
  ];

  return (
    <section id="contact" className="py-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm font-medium mb-4">
          Get In Touch
        </span>
        <h3 className="text-4xl md:text-5xl font-bold">
          Let's <span className="bg-gradient-to-r from-green-500 to-cyan-500 bg-clip-text text-transparent">Connect</span>
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
          Have a project in mind? Let's talk about it. I'm always open to discussing new opportunities.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Contact Form */}
        <div className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="p-8 md:p-10 rounded-3xl bg-white dark:bg-gray-800/50 shadow-xl border border-gray-100 dark:border-gray-700"
          >
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                <FiSend />
              </span>
              Send a Message
            </h4>
            
            <div className="grid gap-6">
              {/* Name Input */}
              <div className="relative">
                <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'name' || form.name 
                    ? '-top-2.5 text-xs bg-white dark:bg-gray-800 px-2 text-purple-600' 
                    : 'top-4 text-gray-400'
                }`}>
                  Your Name
                </label>
                <input
                  required
                  value={form.name}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-200 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-500 outline-none transition-all duration-300"
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'email' || form.email 
                    ? '-top-2.5 text-xs bg-white dark:bg-gray-800 px-2 text-purple-600' 
                    : 'top-4 text-gray-400'
                }`}>
                  Your Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-200 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-500 outline-none transition-all duration-300"
                />
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'message' || form.message 
                    ? '-top-2.5 text-xs bg-white dark:bg-gray-800 px-2 text-purple-600' 
                    : 'top-4 text-gray-400'
                }`}>
                  Your Message
                </label>
                <textarea
                  required
                  rows="5"
                  value={form.message}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-200 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-500 outline-none transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-1 disabled:opacity-70"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === "sending" ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>
                
                {status === "sent" && (
                  <span className="flex items-center gap-2 text-green-500 font-medium animate-pulse">
                    ✅ Message sent successfully!
                  </span>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Info Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white shadow-xl">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mb-6">
              <FiMapPin />
            </div>
            <h4 className="text-2xl font-bold mb-2">Let's talk!</h4>
            <p className="text-white/80 mb-8">
              Feel free to reach out through any of these platforms.
            </p>
            
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <a
                  key={i}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300"
                >
                  <span className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                    {info.icon}
                  </span>
                  <div>
                    <p className="text-xs text-white/60">{info.label}</p>
                    <p className="font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Response Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Quick Response</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
              I typically respond within 24 hours. Looking forward to hearing from you!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

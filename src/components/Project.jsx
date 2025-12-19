import React from "react";

export default function Project() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24" id="projects">
      <h2 className="text-3xl font-bold mb-8 text-cyan-400">
        Projects
      </h2>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-cyan-400 transition">
        <h3 className="text-xl font-semibold mb-2">
          Portfolio Website
        </h3>
        <p className="text-gray-400">
          Website portfolio pribadi menggunakan React & Tailwind CSS.
        </p>
      </div>
    </section>
  );
}

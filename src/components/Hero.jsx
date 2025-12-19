import React from "react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Fadhlan
          </span>{" "}
          👋
        </h1>

        <p className="mt-6 text-gray-400 text-lg">
          Mahasiswa & Web Developer Pemula yang fokus belajar React,
          Tailwind CSS, dan web modern.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-gray-700 hover:border-cyan-400 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

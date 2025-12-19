import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-cyan-400">
          Fadhlan<span className="text-white">.dev</span>
        </h1>

        <ul className="flex gap-6 text-sm">
          <li className="hover:text-cyan-400 transition">About</li>
          <li className="hover:text-cyan-400 transition">Skills</li>
          <li className="hover:text-cyan-400 transition">Projects</li>
          <li className="hover:text-cyan-400 transition">Contact</li>
        </ul>
      </div>
    </nav>
  );
}

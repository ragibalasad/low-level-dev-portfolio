"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-start p-8 md:p-24 max-w-6xl mx-auto pt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-green-500 mb-4"
      >
        <span>root@system:~$</span> <span className="text-white typing-effect">whoami</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-4xl md:text-7xl font-bold mb-6 text-white glich-text"
      >
        SYSTEM_<span className="text-green-500">ARCHITECT</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="max-w-2xl text-gray-400 text-lg md:text-xl leading-relaxed mb-12"
      >
        <p className="mb-4">
          &gt; Low-level systems developer specializing in blockchain protocol design and high-performance computing.
        </p>
        <p>
          &gt; Constructing digital infrastructure at the bare metal.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="flex gap-4"
      >
        <a href="#projects" className="px-6 py-3 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black transition-all">
          ./EXECUTE_PROJECTS
        </a>
        <a href="#contact" className="px-6 py-3 border border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300 transition-all">
          ./INIT_CONTACT
        </a>
      </motion.div>
    </section>
  );
}

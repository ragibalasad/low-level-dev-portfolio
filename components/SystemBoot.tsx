"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SystemBoot({ children }: { children: React.ReactNode }) {
  const [booted, setBooted] = useState(false);
  const [text, setText] = useState<string[]>([]);
  
  const bootSequence = [
    "BIOS Check... OK",
    "Loading Kernel... OK",
    "Mounting File Systems... OK",
    "Initializing Graphics... OK",
    "Starting System Process...",
    "User: ADMIN authenticated.",
    "System Ready."
  ];

  useEffect(() => {
    let delay = 0;
    bootSequence.forEach((line, index) => {
      delay += Math.random() * 300 + 100;
      setTimeout(() => {
        setText((prev) => [...prev, line]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => setBooted(true), 800);
        }
      }, delay);
    });
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-overlay opacity-50">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />
      </div>
      
      <AnimatePresence mode="wait">
        {!booted ? (
          <motion.div
            key="boot"
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black text-green-500 font-mono p-10 z-[60] flex flex-col justify-end pb-20"
          >
            {text.map((line, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
                {line}
              </motion.div>
            ))}
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="mt-2"
            >
              _
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10 min-h-screen"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

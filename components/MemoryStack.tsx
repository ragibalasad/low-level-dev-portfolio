"use client";

import React from "react";
import { motion } from "framer-motion";

interface MemoryStackProps {
  items: { label: string; value: string; active?: boolean }[];
  title?: string;
}

export default function MemoryStack({ items, title = "STACK_TRACE" }: MemoryStackProps) {
  return (
    <div className="font-mono border border-green-500/30 bg-black/50 p-4 rounded backdrop-blur-sm">
      <div className="flex justify-between border-b border-green-500/30 mb-2 pb-1 text-green-400">
        <span>{title}</span>
        <span>ADDR: 0x7FFF...</span>
      </div>
      <div className="flex flex-col-reverse gap-1">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`border ${
              item.active 
                ? "border-green-500 bg-green-500/20 text-green-300" 
                : "border-gray-700 bg-gray-900/50 text-gray-500"
            } p-2 flex justify-between relative group hover:border-green-400 hover:text-green-400 transition-all`}
          >
            <span className="text-xs absolute -left-12 top-2 text-gray-600 group-hover:text-green-600/50">
              0x{(24 + i * 8).toString(16).toUpperCase()}
            </span>
            <span>{item.label}</span>
            <span>{item.value}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-2 text-gray-600 text-xs text-center border-t border-gray-800 pt-1">
        BASE POINTER (RBP)
      </div>
    </div>
  );
}

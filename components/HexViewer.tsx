"use client";

import React from "react";
import { motion } from "framer-motion";

interface HexViewerProps {
  data: string;
  title?: string;
}

export default function HexViewer({ data, title = "MEMORY_DUMP" }: HexViewerProps) {
  // Convert string to hex
  const toHex = (str: string) => {
    let hex = "";
    for (let i = 0; i < str.length; i++) {
      hex += str.charCodeAt(i).toString(16).padStart(2, "0") + " ";
    }
    return hex.toUpperCase();
  };

  // Chunk string into 16 byte lines
  const chunkString = (str: string, length: number) => {
    const chunks = [];
    for (let i = 0; i < str.length; i += length) {
      chunks.push(str.slice(i, i + length));
    }
    return chunks;
  };

  const lines = chunkString(data, 16);

  return (
    <div className="font-mono text-xs md:text-sm border border-green-500/30 bg-black/50 p-4 rounded backdrop-blur-sm w-full overflow-hidden">
      <div className="flex justify-between border-b border-green-500/30 mb-2 pb-1 text-green-400">
        <span>{title}</span>
        <span>SIZE: {data.length} BYTES</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500">
              <th className="pr-4 select-none">OFFSET</th>
              <th className="pr-4 select-none hidden md:table-cell">HEX REPRESENTATION</th>
              <th className="select-none">ASCII</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-green-500/10 transition-colors"
              >
                <td className="pr-4 text-gray-400 select-none">
                  {(i * 16).toString(16).padStart(8, "0").toUpperCase()}
                </td>
                <td className="pr-4 text-green-600 hidden md:table-cell font-mono whitespace-nowrap">
                  {toHex(line)}
                </td>
                <td className="text-gray-300 whitespace-pre font-mono">
                  {line.replace(/[^\x20-\x7E]/g, ".")}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-gray-500 border-t border-green-500/30 pt-1 text-right">
        END OF BUFFER
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SENT" | "ERROR">("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("SENDING");
    setTimeout(() => setStatus("SENT"), 1500);
  };

  return (
    <section id="contact" className="min-h-screen py-24 p-8 md:p-24 max-w-4xl mx-auto flex flex-col justify-center">
      <h2 className="text-3xl text-green-500 mb-8 border-b border-green-500/30 pb-4 inline-block">
        ./INITIATE_UPLINK
      </h2>
      
      <div className="bg-black/80 border border-gray-800 p-6 md:p-10 rounded font-mono relative overflow-hidden">
        {status === "SENT" ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-green-500 text-6xl mb-4">✓</div>
            <h3 className="text-2xl text-white mb-2">TRANSMISSION_COMPLETE</h3>
            <p className="text-gray-500">Wait for acknowledgement packet.</p>
            <button 
              onClick={() => setStatus("IDLE")} 
              className="mt-8 text-green-500 hover:text-green-400 underline decoration-dashed"
            >
              [SEND_NEW_PACKET]
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block text-gray-500 mb-1 text-xs uppercase tracking-widest">
                Input_Parameter: Reference_ID (Name)
              </label>
              <div className="flex bg-gray-900/30 border border-gray-700 focus-within:border-green-500 transition-colors">
                <span className="p-3 text-gray-500 select-none">&gt;</span>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="bg-transparent w-full p-3 text-white outline-none placeholder-gray-700"
                  placeholder="enter_name_string"
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-gray-500 mb-1 text-xs uppercase tracking-widest">
                Input_Parameter: Return_Path (Email)
              </label>
              <div className="flex bg-gray-900/30 border border-gray-700 focus-within:border-green-500 transition-colors">
                <span className="p-3 text-gray-500 select-none">&gt;</span>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="bg-transparent w-full p-3 text-white outline-none placeholder-gray-700"
                  placeholder="enter_email_address"
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-gray-500 mb-1 text-xs uppercase tracking-widest">
                Input_Parameter: Payload_Data (Message)
              </label>
              <div className="flex bg-gray-900/30 border border-gray-700 focus-within:border-green-500 transition-colors">
                <span className="p-3 text-gray-500 select-none">&gt;</span>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="bg-transparent w-full p-3 text-white outline-none resize-none placeholder-gray-700"
                  placeholder="enter_message_body..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "SENDING"}
              className="w-full border border-green-500 text-green-500 py-4 font-bold hover:bg-green-500 hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 group"
            >
              {status === "SENDING" ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                  UPLOADING...
                </>
              ) : (
                <>
                  [EXECUTE_TRANSMISSION]
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </>
              )}
            </button>
          </form>
        )}
        
        {/* Decorative corner markers */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-green-500" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-green-500" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-green-500" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-green-500" />
      </div>
    </section>
  );
}

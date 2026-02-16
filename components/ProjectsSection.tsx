"use client";

import React from "react";
import HexViewer from "./HexViewer";

const projects = [
  {
    title: "PROTOCOL_V1",
    description: "Decentralized consensus mechanism implemented in Rust. Features custom p2p networking layer and sharding support.",
    link: "https://github.com/example/protocol"
  },
  {
    title: "KERNEL_MODULE_X",
    description: "Linux kernel module for high-frequency trading optimization. Bypasses standard network stack for ultra-low latency.",
    link: "https://github.com/example/kernel"
  },
  {
    title: "MEMORY_ALLOCATOR",
    description: "Custom slab allocator for embedded systems. Reduces fragmentation by 40% compared to standard malloc.",
    link: "https://github.com/example/allocator"
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen py-24 p-8 md:p-24 max-w-6xl mx-auto">
      <h2 className="text-3xl text-green-500 mb-12 border-b border-green-500/30 pb-4 inline-block">
        ./PROJECTS_DIRECTORY
      </h2>
      <div className="space-y-12">
        {projects.map((project, index) => (
          <div key={index} className="space-y-4">
            <h3 className="text-xl text-white">
              <span className="text-gray-500">[{index.toString().padStart(2, '0')}]</span> {project.title}
            </h3>
            <HexViewer data={project.description} title={project.title} />
            <div className="flex justify-end">
              <a href={project.link} className="text-sm text-green-500 hover:underline">
                [VIEW_SOURCE]
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

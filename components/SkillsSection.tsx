"use client";

import React from "react";
import MemoryStack from "./MemoryStack";

const skills = [
  { label: "LANG", value: "RUST/C++/GO" },
  { label: "SYS", value: "LINUX/KERNEL" },
  { label: "NET", value: "TCP/IP/P2P" },
  { label: "CHAIN", value: "EVM/SVM/WASM" },
  { label: "ARCH", value: "x86/ARM64" }
];

const tools = [
  { label: "EDIT", value: "NEOVIM/VIM" },
  { label: "VCS", value: "GIT/MERCURIAL" },
  { label: "DEBUG", value: "GDB/LLDB" },
  { label: "CONT", value: "DOCKER/K8S" }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen py-24 p-8 md:p-24 max-w-6xl mx-auto">
      <h2 className="text-3xl text-green-500 mb-12 border-b border-green-500/30 pb-4 inline-block">
        ./MEMORY_MAP
      </h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl text-white mb-6">&gt; ACTIVE_STACK</h3>
          <MemoryStack items={skills} title="CORE_COMPETENCIES" />
        </div>
        <div>
          <h3 className="text-xl text-white mb-6">&gt; HEAP_ALLOCATION</h3>
          <MemoryStack items={tools} title="TOOLING_BUFFER" />
        </div>
      </div>
    </section>
  );
}

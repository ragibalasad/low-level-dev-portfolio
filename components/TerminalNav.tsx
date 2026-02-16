"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function TerminalNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "./home" },
    { href: "/projects", label: "./projects" },
    { href: "/skills", label: "./skills" },
    { href: "/about", label: "./about" },
    { href: "/contact", label: "./contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-black/80 backdrop-blur-sm border-b border-green-500/30 p-2 font-mono text-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex space-x-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="relative group">
              <span
                className={`${
                  pathname === link.href ? "text-green-400" : "text-gray-500"
                } hover:text-green-300 transition-colors duration-200`}
              >
                {link.label}
              </span>
              {pathname === link.href && (
                <motion.span
                  layoutId="cursor"
                  className="absolute -bottom-1 left-0 w-full h-[2px] bg-green-500"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>
        <div className="text-gray-500 hidden sm:block">
          STATUS: <span className="text-green-500">ONLINE</span>
        </div>
      </div>
    </nav>
  );
}

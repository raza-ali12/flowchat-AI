"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Menu } from "lucide-react";
import { Button, buttonVariants } from "./ui/button";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none"
    >
      <div className="glass px-6 py-3 rounded-full flex items-center justify-between w-full max-w-5xl pointer-events-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-full">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <span className="font-bold text-lg tracking-tight">FlowChat AI</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium hover:text-foreground transition-colors hidden sm:block">
            Sign In
          </Link>
          <Link href="/dashboard" className={buttonVariants({ className: "rounded-full bg-primary/90 hover:bg-primary text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-300" })}>
            Get Started
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

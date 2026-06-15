"use client";

import { motion } from "framer-motion";
import { Button, buttonVariants } from "./ui/button";
import { ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function LandingHero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[128px] opacity-50 mix-blend-screen animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] opacity-50 mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Introducing FlowChat AI 2.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
        >
          Automate your sales with <br className="hidden md:block" />
          <span className="text-gradient">Intelligent AI Agents</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          The next-generation CRM and sales platform powered by advanced AI. 
          Engage leads, close deals, and scale your business effortlessly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "rounded-full h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(168,85,247,0.5)] group" })}>
            Start Free Trial
            <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="#demo" className={buttonVariants({ size: "lg", variant: "outline", className: "rounded-full h-12 px-8 glass hover:bg-white/10" })}>
            Watch Demo
          </Link>
        </motion.div>
      </div>

      {/* Mockup Preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-10 max-w-5xl mx-auto mt-20 px-6"
      >
        <div className="glass-card rounded-2xl p-2 md:p-4 border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="bg-background rounded-xl overflow-hidden border border-white/5 aspect-video flex items-center justify-center relative">
            {/* Dashboard Mock UI */}
            <div className="absolute inset-0 flex">
              <div className="w-64 border-r border-white/5 p-4 hidden md:block">
                <div className="w-32 h-4 bg-white/10 rounded mb-8" />
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-full h-8 bg-white/5 rounded" />
                  ))}
                </div>
              </div>
              <div className="flex-1 p-8">
                <div className="flex gap-4 mb-8">
                  <div className="flex-1 h-32 bg-white/5 rounded-xl border border-white/5" />
                  <div className="flex-1 h-32 bg-white/5 rounded-xl border border-white/5" />
                  <div className="flex-1 h-32 bg-white/5 rounded-xl border border-white/5" />
                </div>
                <div className="w-full h-64 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden">
                   <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

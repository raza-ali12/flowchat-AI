"use client";

import { motion } from "framer-motion";
import { MessageSquare, Zap, BarChart3, Users, Bot, Lock } from "lucide-react";

const features = [
  {
    title: "AI-Powered Inbox",
    description: "Automatically categorize and draft responses to customer inquiries.",
    icon: MessageSquare,
  },
  {
    title: "Real-time Analytics",
    description: "Track your sales pipeline and agent performance in real-time.",
    icon: BarChart3,
  },
  {
    title: "Autonomous Agents",
    description: "Deploy AI agents to handle lead qualification and scheduling 24/7.",
    icon: Bot,
  },
  {
    title: "Lightning Fast",
    description: "Built on the edge for sub-millisecond interactions.",
    icon: Zap,
  },
  {
    title: "Team Collaboration",
    description: "Work together seamlessly with shared inboxes and internal notes.",
    icon: Users,
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption and SOC2 compliance built-in.",
    icon: Lock,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to scale</h2>
          <p className="text-muted-foreground text-lg">
            FlowChat AI combines traditional CRM features with cutting-edge artificial intelligence to supercharge your team.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={item}
              className="glass-card p-6 rounded-2xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

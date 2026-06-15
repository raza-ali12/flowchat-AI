"use client";

import { Check, CreditCard, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BillingPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Subscription & Billing</h2>
        <p className="text-muted-foreground text-lg">You are currently on the <span className="text-primary font-medium">Pro Plan</span>. Your next billing date is Nov 1, 2024.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="glass-card rounded-2xl p-8 border border-white/10 relative">
          <h3 className="text-xl font-semibold mb-2">Starter</h3>
          <div className="text-4xl font-bold mb-6">$49<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> 2 AI Agents</li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> 1,000 Interactions/mo</li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> Basic Analytics</li>
          </ul>
          <Button variant="outline" className="w-full glass hover:bg-white/10">Downgrade</Button>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-primary/50 relative transform scale-105 shadow-[0_0_30px_rgba(168,85,247,0.2)] bg-primary/5">
          <div className="absolute top-0 right-8 transform -translate-y-1/2">
            <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Current Plan
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Pro</h3>
          <div className="text-4xl font-bold mb-6">$149<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> 10 AI Agents</li>
            <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> 10,000 Interactions/mo</li>
            <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Advanced Analytics</li>
            <li className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-primary" /> Custom AI Training</li>
          </ul>
          <Button className="w-full bg-primary hover:bg-primary/90">Manage Subscription</Button>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-white/10 relative">
          <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
          <div className="text-4xl font-bold mb-6">Custom</div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> Unlimited AI Agents</li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> Unlimited Interactions</li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> Dedicated Success Manager</li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary" /> SLA & Premium Support</li>
          </ul>
          <Button variant="outline" className="w-full glass hover:bg-white/10">Contact Sales</Button>
        </div>
      </div>

      <div className="mt-12 glass-card rounded-2xl p-6 border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-muted-foreground" />
          </div>
          <div>
            <h4 className="font-medium">Payment Method</h4>
            <p className="text-sm text-muted-foreground">Visa ending in 4242</p>
          </div>
        </div>
        <Button variant="outline" className="glass hover:bg-white/10">Update</Button>
      </div>
    </div>
  );
}

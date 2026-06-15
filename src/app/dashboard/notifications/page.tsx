"use client";

import { Bell, Check, Sparkles, MessageSquare, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

const notifications = [
  { id: 1, title: "New high-value lead", description: "Acme Corp ($25k) just signed up.", time: "10 minutes ago", icon: Sparkles, color: "primary", read: false },
  { id: 2, title: "AI Agent Alpha closed a deal", description: "Successfully scheduled a meeting with TechNova.", time: "1 hour ago", icon: Check, color: "emerald", read: false },
  { id: 3, title: "New message from John", description: "Can we review the Q3 pipeline?", time: "3 hours ago", icon: MessageSquare, color: "blue", read: true },
  { id: 4, title: "Team member joined", description: "Sarah Smith accepted your invitation.", time: "Yesterday", icon: UserPlus, color: "purple", read: true },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground">Stay updated on your pipeline and agent activities.</p>
        </div>
        <Button variant="outline" className="glass hover:bg-white/10">
          <Check className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl divide-y divide-white/5">
        {notifications.map((notification) => (
          <div key={notification.id} className={`p-4 flex gap-4 transition-colors hover:bg-white/5 ${notification.read ? 'opacity-70' : 'bg-white/5'}`}>
            <div className={`w-10 h-10 rounded-full bg-${notification.color}-500/20 text-${notification.color}-400 flex items-center justify-center shrink-0`}>
              <notification.icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className={`font-medium ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>{notification.title}</h4>
                <span className="text-xs text-muted-foreground">{notification.time}</span>
              </div>
              <p className="text-sm text-muted-foreground">{notification.description}</p>
            </div>
            {!notification.read && (
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

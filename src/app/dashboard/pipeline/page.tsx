"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Plus, MoreHorizontal, Calendar, DollarSign, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { fetchApi } from "@/lib/api";

interface Deal {
  id: string;
  title: string;
  company: string;
  value: string;
  date: string;
  assignee: string;
  priority: string;
}

interface PipelineColumn {
  id: string;
  title: string;
  cards: Deal[];
}

const fallbackColumns: PipelineColumn[] = [
  {
    id: "new",
    title: "New Leads",
    cards: [
      { id: "c1", title: "TechNova Integration", company: "TechNova", value: "$5,000", date: "Oct 12", assignee: "AI", priority: "High" },
      { id: "c2", title: "Global Corp Upgrade", company: "Global Corp", value: "$12,000", date: "Oct 14", assignee: "JD", priority: "Medium" },
    ]
  },
  {
    id: "contacted",
    title: "Contacted",
    cards: [
      { id: "c3", title: "Acme Enterprise Deal", company: "Acme Corp", value: "$25,000", date: "Oct 10", assignee: "AI", priority: "High" },
      { id: "c4", title: "Startup Basics", company: "NextGen AI", value: "$2,500", date: "Oct 15", assignee: "JD", priority: "Low" },
    ]
  },
  {
    id: "qualified",
    title: "Qualified",
    cards: [
      { id: "c5", title: "SaaS Licensing", company: "CloudNet", value: "$8,500", date: "Oct 18", assignee: "JD", priority: "Medium" },
    ]
  },
  {
    id: "proposal",
    title: "Proposal Sent",
    cards: [
      { id: "c6", title: "Enterprise Expansion", company: "BigData Inc", value: "$45,000", date: "Oct 20", assignee: "AI", priority: "High" },
    ]
  },
  {
    id: "closed",
    title: "Closed Won",
    cards: [
      { id: "c7", title: "Initial Pilot", company: "FinTech Pro", value: "$10,000", date: "Oct 01", assignee: "JD", priority: "Medium" },
    ]
  }
];

export default function PipelinePage() {
  const [columns, setColumns] = useState<PipelineColumn[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadPipeline();
  }, []);

  const loadPipeline = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<PipelineColumn[]>('pipeline');
      setColumns(Array.isArray(data) && data.length > 0 ? data : fallbackColumns);
    } catch (error) {
      console.error("Failed to load pipeline, using fallback data", error);
      setColumns(fallbackColumns);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDeal = async () => {
    try {
      setActionLoading('add');
      const newDeal = {
        title: "New Opportunity",
        company: "New Corp",
        value: "$1,000",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        assignee: "JD",
        priority: "Medium"
      };

      const created = await fetchApi<Deal>('deals', {
        method: 'POST',
        data: newDeal
      });

      const dealToAdd = created?.id ? created : { ...newDeal, id: `new-${Date.now()}` };
      
      setColumns(cols => cols.map(col => {
        if (col.id === 'new') {
          return { ...col, cards: [dealToAdd, ...col.cards] };
        }
        return col;
      }));
    } catch (error) {
      console.error("Failed to add deal", error);
      setColumns(cols => cols.map(col => {
        if (col.id === 'new') {
          return { ...col, cards: [{
            id: `new-${Date.now()}`,
            title: "New Opportunity (Local)",
            company: "New Corp",
            value: "$1,000",
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            assignee: "JD",
            priority: "Medium"
          }, ...col.cards] };
        }
        return col;
      }));
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Lead Pipeline</h2>
          <p className="text-muted-foreground">Manage your sales opportunities and track progress.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search deals..."
              className="pl-8 bg-white/5 border-white/10"
            />
          </div>
          <Button 
            onClick={handleAddDeal}
            disabled={actionLoading === 'add'}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          >
            {actionLoading === 'add' ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
            Add Deal
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4 custom-scrollbar">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="flex gap-6 h-full min-w-max">
            {columns.map((col, idx) => (
              <div key={col.id} className="w-80 flex flex-col h-full shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm">{col.title}</h3>
                    <Badge variant="secondary" className="bg-white/10 text-xs">
                      {col.cards.length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-white/10">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                  {col.cards.map((card, cardIdx) => (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (idx * 0.1) + (cardIdx * 0.05) }}
                      className="glass-card p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="flex justify-between items-start mb-3 relative z-10">
                        <div className="flex gap-2">
                          {card.priority === "High" && <Badge className="bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border-none text-[10px] px-1.5 py-0">High</Badge>}
                          {card.priority === "Medium" && <Badge className="bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border-none text-[10px] px-1.5 py-0">Medium</Badge>}
                          {card.priority === "Low" && <Badge className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border-none text-[10px] px-1.5 py-0">Low</Badge>}
                        </div>
                        <Avatar className="w-6 h-6 border border-white/10">
                          <AvatarFallback className="text-[10px] bg-primary/20 text-primary">
                            {card.assignee}
                          </AvatarFallback>
                        </Avatar>
                      </div>

                      <h4 className="font-medium text-sm mb-1 relative z-10">{card.title}</h4>
                      <p className="text-xs text-muted-foreground mb-4 relative z-10">{card.company}</p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground relative z-10 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-1 font-medium text-foreground">
                          <DollarSign className="w-3 h-3 text-emerald-500" />
                          {card.value}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {card.date}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Empty Drop Zone Style */}
                  <div className="h-24 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-white/5 cursor-pointer">
                    <span className="text-sm text-muted-foreground">Drop here</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

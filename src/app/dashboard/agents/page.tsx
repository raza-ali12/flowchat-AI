"use client";

import { useState, useEffect } from "react";
import { Bot, Plus, Settings, Play, Square, MoreHorizontal, MessageSquare, Zap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { fetchApi } from "@/lib/api";

interface Agent {
  id: number | string;
  name: string;
  type: string;
  status: string;
  leadsHandled: number;
  conversion: string;
  color: string;
}

const fallbackAgents: Agent[] = [
  { id: 1, name: "Sales Qualifier Alpha", type: "Lead Qualification", status: "Active", leadsHandled: 1250, conversion: "18%", color: "emerald" },
  { id: 2, name: "Support Bot v2", type: "Customer Support", status: "Active", leadsHandled: 3420, conversion: "95%", color: "blue" },
  { id: 3, name: "Outbound SDR", type: "Outbound Email", status: "Paused", leadsHandled: 450, conversion: "2%", color: "amber" },
  { id: 4, name: "Meeting Scheduler", type: "Scheduling", status: "Active", leadsHandled: 890, conversion: "45%", color: "purple" },
];

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<Agent[]>('agents');
      setAgents(Array.isArray(data) && data.length > 0 ? data : fallbackAgents);
    } catch (error) {
      console.error("Failed to load agents, using fallback data", error);
      setAgents(fallbackAgents);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAgent = async () => {
    try {
      setActionLoading('create');
      const newAgent = {
        name: "New Custom Agent",
        type: "General AI",
        status: "Paused",
        leadsHandled: 0,
        conversion: "0%",
        color: "zinc"
      };
      
      const created = await fetchApi<Agent>('agents', {
        method: 'POST',
        data: newAgent
      });
      
      // If backend fails or returns something we don't expect, we might need a fallback update
      if (created && created.id) {
        setAgents([...agents, created]);
      } else {
        // Fallback optimistic UI
        setAgents([...agents, { ...newAgent, id: Date.now() }]);
      }
    } catch (error) {
      console.error("Failed to create agent", error);
      // Fallback optimistic UI
      setAgents([...agents, { 
        id: Date.now(),
        name: "New Custom Agent (Local)",
        type: "General AI",
        status: "Paused",
        leadsHandled: 0,
        conversion: "0%",
        color: "zinc"
      }]);
    } finally {
      setActionLoading(null);
    }
  };

  const toggleStatus = async (id: number | string, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    try {
      setActionLoading(`status-${id}`);
      await fetchApi(`agents/${id}/status`, {
        method: 'PUT',
        data: { status: newStatus }
      });
      setAgents(agents.map(a => a.id === id ? { ...a, status: newStatus } : a));
    } catch (error) {
      console.error("Failed to toggle status", error);
      // Fallback optimistic update
      setAgents(agents.map(a => a.id === id ? { ...a, status: newStatus } : a));
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI Agents</h2>
          <p className="text-muted-foreground">Manage and monitor your autonomous workforce.</p>
        </div>
        <Button 
          onClick={handleCreateAgent}
          disabled={actionLoading === 'create'}
          className="bg-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
        >
          {actionLoading === 'create' ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
          Create Agent
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <Card key={agent.id} className="glass-card flex flex-col group overflow-hidden relative">
              <div className={`absolute top-0 left-0 w-1 h-full bg-${agent.color}-500/50 group-hover:bg-${agent.color}-500 transition-colors`} />
              <CardHeader className="pb-4 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                     <Bot className={`w-6 h-6 text-${agent.color}-400`} />
                  </div>
                  <Badge variant="outline" className={`
                    ${agent.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}
                  `}>
                    {agent.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{agent.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{agent.type}</p>
              </CardHeader>
              <CardContent className="flex-1 pb-4 relative z-10">
                <div className="grid grid-cols-2 gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" /> Interactions
                    </div>
                    <div className="font-semibold">{agent.leadsHandled.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Success Rate
                    </div>
                    <div className="font-semibold">{agent.conversion}</div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t border-white/10 flex justify-between relative z-10 bg-background/20">
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    disabled={actionLoading === `status-${agent.id}`}
                    onClick={() => toggleStatus(agent.id, agent.status)}
                    className={`h-8 w-8 glass hover:bg-white/10 ${agent.status === 'Active' ? 'text-rose-400' : 'text-emerald-400'}`}
                  >
                    {actionLoading === `status-${agent.id}` ? (
                       <Loader2 className="w-4 h-4 animate-spin" />
                    ) : agent.status === 'Active' ? (
                      <Square className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" />
                    )}
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8 glass hover:bg-white/10">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  View Logs
                </Button>
              </CardFooter>
            </Card>
          ))}
          
          {/* Create New Card */}
          <Card 
            onClick={handleCreateAgent}
            className={`glass-card flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all cursor-pointer group ${actionLoading === 'create' ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              {actionLoading === 'create' ? (
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              ) : (
                <Plus className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
            <h3 className="font-semibold text-lg text-muted-foreground group-hover:text-foreground transition-colors">
              {actionLoading === 'create' ? 'Creating...' : 'Create New Agent'}
            </h3>
            <p className="text-sm text-muted-foreground text-center max-w-[200px] mt-2">
              Deploy a new autonomous agent to your workflow.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}

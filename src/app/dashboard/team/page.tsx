"use client";

import { useState, useEffect } from "react";
import { Users, UserPlus, MoreHorizontal, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { fetchApi } from "@/lib/api";

interface TeamMember {
  id: number | string;
  name: string;
  email: string;
  role: string;
  status: string;
}

const fallbackTeamMembers: TeamMember[] = [
  { id: 1, name: "John Doe", email: "john@flowchat.ai", role: "Admin", status: "Active" },
  { id: 2, name: "Sarah Smith", email: "sarah@flowchat.ai", role: "Sales Manager", status: "Active" },
  { id: 3, name: "Mike Johnson", email: "mike@flowchat.ai", role: "SDR", status: "Offline" },
  { id: 4, name: "Emily Chen", email: "emily@flowchat.ai", role: "SDR", status: "Active" },
];

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<TeamMember[]>('team');
      setTeamMembers(Array.isArray(data) && data.length > 0 ? data : fallbackTeamMembers);
    } catch (error) {
      console.error("Failed to load team, using fallback data", error);
      setTeamMembers(fallbackTeamMembers);
    } finally {
      setLoading(false);
    }
  };

  const handleInviteMember = async () => {
    try {
      setActionLoading('invite');
      const newMember = {
        name: "New Member",
        email: "new@flowchat.ai",
        role: "SDR",
        status: "Offline"
      };

      const created = await fetchApi<TeamMember>('team', {
        method: 'POST',
        data: newMember
      });

      if (created && created.id) {
        setTeamMembers([...teamMembers, created]);
      } else {
        setTeamMembers([...teamMembers, { ...newMember, id: Date.now() }]);
      }
    } catch (error) {
      console.error("Failed to invite member", error);
      setTeamMembers([...teamMembers, { 
        id: Date.now(),
        name: "New Member (Local)",
        email: "new@flowchat.ai",
        role: "SDR",
        status: "Offline"
      }]);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Team Management</h2>
          <p className="text-muted-foreground">Manage your team members and their access levels.</p>
        </div>
        <Button 
          onClick={handleInviteMember}
          disabled={actionLoading === 'invite'}
          className="bg-primary hover:bg-primary/90"
        >
          {actionLoading === 'invite' ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <UserPlus className="w-4 h-4 mr-2" />}
          Invite Member
        </Button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Member</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-background/30">
                {teamMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 border border-white/10">
                          <AvatarFallback className="bg-primary/10 text-primary">{member.name.substring(0,2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-foreground">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {member.role === 'Admin' && <Shield className="w-3 h-3 text-emerald-500" />}
                        {member.role}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-muted-foreground'}`} />
                        {member.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

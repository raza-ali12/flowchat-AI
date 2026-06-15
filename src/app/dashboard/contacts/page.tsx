"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Download, MoreHorizontal, UserPlus, Mail, Phone, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { fetchApi } from "@/lib/api";

interface Contact {
  id: number | string;
  name: string;
  company: string;
  role: string;
  status: string;
  lastContact: string;
  aiScore: number;
}

const fallbackContacts: Contact[] = [
  { id: 1, name: "Alice Freeman", company: "Acme Corp", role: "CEO", status: "Active", lastContact: "2 hours ago", aiScore: 98 },
  { id: 2, name: "Bob Smith", company: "Global Industries", role: "VP Sales", status: "Nurturing", lastContact: "1 day ago", aiScore: 75 },
  { id: 3, name: "Charlie Davis", company: "TechNova", role: "CTO", status: "New", lastContact: "Just now", aiScore: 88 },
  { id: 4, name: "Diana Prince", company: "Amazon", role: "Director", status: "Active", lastContact: "3 days ago", aiScore: 92 },
  { id: 5, name: "Evan Wright", company: "Startup Inc", role: "Founder", status: "Lost", lastContact: "1 month ago", aiScore: 45 },
];

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<Contact[]>('contacts');
      setContacts(Array.isArray(data) && data.length > 0 ? data : fallbackContacts);
    } catch (error) {
      console.error("Failed to load contacts, using fallback data", error);
      setContacts(fallbackContacts);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async () => {
    try {
      setActionLoading('add');
      const newContact = {
        name: "New Lead",
        company: "Unknown Corp",
        role: "Prospect",
        status: "New",
        lastContact: "Just now",
        aiScore: 50
      };

      const created = await fetchApi<Contact>('contacts', {
        method: 'POST',
        data: newContact
      });

      if (created && created.id) {
        setContacts([created, ...contacts]);
      } else {
        setContacts([{ ...newContact, id: Date.now() }, ...contacts]);
      }
    } catch (error) {
      console.error("Failed to add contact", error);
      setContacts([{ 
        id: Date.now(),
        name: "New Lead (Local)",
        company: "Unknown Corp",
        role: "Prospect",
        status: "New",
        lastContact: "Just now",
        aiScore: 50
      }, ...contacts]);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Contacts CRM</h2>
          <p className="text-muted-foreground">Manage your relationships and AI interactions.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="glass hover:bg-white/10">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
          <Button 
            onClick={handleAddContact}
            disabled={actionLoading === 'add'}
            className="bg-primary hover:bg-primary/90"
          >
            {actionLoading === 'add' ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <UserPlus className="w-4 h-4 mr-2" />}
            Add Contact
          </Button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-background/50 backdrop-blur-md">
          <div className="flex items-center gap-2 max-w-sm w-full">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search contacts..." className="pl-8 bg-white/5 border-white/10 focus-visible:ring-primary" />
            </div>
            <Button variant="outline" size="icon" className="shrink-0 glass hover:bg-white/10">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Contact</th>
                  <th className="px-6 py-4 font-medium">Company & Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">AI Match Score</th>
                  <th className="px-6 py-4 font-medium">Last Contact</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-background/30">
                {contacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 border border-white/10">
                          <AvatarFallback className="bg-primary/10 text-primary">{contact.name.substring(0,2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="font-medium text-foreground">{contact.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-foreground">{contact.company}</div>
                      <div className="text-xs text-muted-foreground">{contact.role}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={`
                        ${contact.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : ''}
                        ${contact.status === 'Nurturing' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : ''}
                        ${contact.status === 'New' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : ''}
                        ${contact.status === 'Lost' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : ''}
                      `}>
                        {contact.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-white/10 rounded-full h-1.5 max-w-[80px]">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${contact.aiScore}%` }}></div>
                        </div>
                        <span className="text-xs font-medium">{contact.aiScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {contact.lastContact}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-muted-foreground hover:text-primary">
                          <Mail className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-muted-foreground hover:text-primary">
                          <Phone className="w-4 h-4" />
                        </Button>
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

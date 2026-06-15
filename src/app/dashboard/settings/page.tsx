"use client";

import { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchApi } from "@/lib/api";

interface Settings {
  name: string;
  email: string;
  company: string;
  website: string;
  autoAssignLeads: boolean;
  humanFallback: boolean;
}

const defaultSettings: Settings = {
  name: "John Doe",
  email: "john@flowchat.ai",
  company: "Acme Corp",
  website: "https://acme.com",
  autoAssignLeads: true,
  humanFallback: true,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<Settings>('settings');
      if (data && Object.keys(data).length > 0) {
        setSettings(data);
      }
    } catch (error) {
      console.error("Failed to load settings, using defaults", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await fetchApi('settings', {
        method: 'PUT',
        data: settings
      });
      // In a real app, maybe show a toast success notification here
    } catch (error) {
      console.error("Failed to save settings", error);
      // Even if backend fails, optimistic update is already in state
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof Settings, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground">Manage your account and preferences.</p>
        </div>
        <Button 
          onClick={handleSave}
          disabled={saving}
          className="bg-primary hover:bg-primary/90"
        >
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="glass-card rounded-2xl border border-white/10 shadow-2xl p-6 space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-4">Profile Information</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={settings.name} 
                onChange={(e) => handleChange('name', e.target.value)}
                className="bg-white/5 border-white/10" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                value={settings.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="bg-white/5 border-white/10" 
              />
            </div>
          </div>
        </div>
        
        <div className="pt-6 border-t border-white/10">
          <h3 className="text-lg font-medium mb-4">Company Details</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input 
                id="company" 
                value={settings.company}
                onChange={(e) => handleChange('company', e.target.value)}
                className="bg-white/5 border-white/10" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input 
                id="website" 
                value={settings.website}
                onChange={(e) => handleChange('website', e.target.value)}
                className="bg-white/5 border-white/10" 
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h3 className="text-lg font-medium mb-4">AI Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div>
                <div className="font-medium">Auto-assign Leads</div>
                <div className="text-sm text-muted-foreground">Automatically assign new leads to available AI agents.</div>
              </div>
              <div 
                onClick={() => handleChange('autoAssignLeads', !settings.autoAssignLeads)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${settings.autoAssignLeads ? 'bg-primary' : 'bg-muted'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${settings.autoAssignLeads ? 'translate-x-6' : 'translate-x-1'}`} />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div>
                <div className="font-medium">Human Fallback</div>
                <div className="text-sm text-muted-foreground">Route conversations to humans when AI confidence is low.</div>
              </div>
              <div 
                onClick={() => handleChange('humanFallback', !settings.humanFallback)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${settings.humanFallback ? 'bg-primary' : 'bg-muted'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${settings.humanFallback ? 'translate-x-6' : 'translate-x-1'}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

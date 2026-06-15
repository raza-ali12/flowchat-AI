"use client";

import { useState, useEffect } from "react";
import { Search, MoreVertical, Send, Sparkles, Check, Phone, Video, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { fetchApi } from "@/lib/api";

interface Conversation {
  id: number | string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  agentAssigned: boolean;
}

interface Message {
  id: number | string;
  text: string;
  sender: string;
  time: string;
  isAI?: boolean;
}

const fallbackConversations: Conversation[] = [
  { id: 1, name: "Acme Corp Lead", lastMessage: "Yes, we are interested in the enterprise tier.", time: "10:42 AM", unread: 2, agentAssigned: true },
  { id: 2, name: "John Smith", lastMessage: "Can we schedule a demo for next week?", time: "Yesterday", unread: 0, agentAssigned: false },
  { id: 3, name: "TechNova Solutions", lastMessage: "The AI agent answered all my questions, thanks!", time: "Mon", unread: 0, agentAssigned: true },
  { id: 4, name: "Sarah Connor", lastMessage: "What are your integration options?", time: "Sun", unread: 1, agentAssigned: true },
  { id: 5, name: "Global Industries", lastMessage: "We need 50 seats for our team.", time: "Last week", unread: 0, agentAssigned: false },
];

const fallbackMessages: Message[] = [
  { id: 1, text: "Hi, I'm looking to upgrade our team's CRM. Can FlowChat AI handle 500+ users?", sender: "user", time: "10:30 AM" },
  { id: 2, text: "Absolutely! FlowChat AI Enterprise is designed for scale and can easily accommodate 500+ users with role-based access control and dedicated support.", sender: "agent", time: "10:31 AM", isAI: true },
  { id: 3, text: "That sounds great. What about pricing?", sender: "user", time: "10:35 AM" },
  { id: 4, text: "For teams over 100, we offer custom volume pricing. I can prepare a quote for you. Would you like to schedule a quick 10-minute call to discuss your specific needs?", sender: "agent", time: "10:35 AM", isAI: true },
  { id: 5, text: "Yes, we are interested in the enterprise tier. Let's talk tomorrow at 2 PM PST.", sender: "user", time: "10:42 AM" },
];

export default function AIInboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeChat, setActiveChat] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const data = await fetchApi<Conversation[]>('inbox');
      const loadedData = Array.isArray(data) && data.length > 0 ? data : fallbackConversations;
      setConversations(loadedData);
      setActiveChat(loadedData[0]);
      
      // Load initial messages for first chat
      loadMessages(loadedData[0].id);
    } catch (error) {
      console.error("Failed to load inbox", error);
      setConversations(fallbackConversations);
      setActiveChat(fallbackConversations[0]);
      loadMessages(fallbackConversations[0].id);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (chatId: string | number) => {
    try {
      const data = await fetchApi<Message[]>(`inbox/${chatId}/messages`);
      setMessages(Array.isArray(data) && data.length > 0 ? data : fallbackMessages);
    } catch (error) {
      setMessages(fallbackMessages);
    }
  };

  const handleChatSelect = (conv: Conversation) => {
    setActiveChat(conv);
    loadMessages(conv.id);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !activeChat) return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setSending(true);

    try {
      await fetchApi(`inbox/${activeChat.id}/messages`, {
        method: 'POST',
        data: newMessage
      });

      // Simulate AI response after successful send
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: "I've updated the CRM record with that information. I'll take it from here.",
          sender: "agent",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isAI: true
        }]);
      }, 1500);
    } catch (error) {
      console.error("Failed to send message", error);
      // Simulate response anyway for demo
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: "(Fallback) Message sent locally but backend failed.",
          sender: "agent",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isAI: true
        }]);
      }, 1000);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] glass-card rounded-2xl flex overflow-hidden border border-white/10 shadow-2xl">
      {/* Sidebar List */}
      <div className="w-80 border-r border-white/10 flex flex-col bg-background/50">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-semibold mb-4">AI Inbox</h2>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search conversations..."
              className="pl-8 bg-white/5 border-white/10 focus-visible:ring-primary"
            />
          </div>
        </div>
        <ScrollArea className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => handleChatSelect(conv)}
                  className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex gap-3 ${
                    activeChat?.id === conv.id ? "bg-primary/20 border border-primary/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]" : "hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <div className="relative shrink-0">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {conv.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {conv.unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-semibold text-sm truncate pr-2">{conv.name}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{conv.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {conv.agentAssigned && <Sparkles className="w-3 h-3 text-primary shrink-0" />}
                      <span className="text-xs text-muted-foreground truncate">{conv.lastMessage}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      {activeChat ? (
        <div className="flex-1 flex flex-col bg-background/30 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
          
          {/* Chat Header */}
          <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-background/50 backdrop-blur-md z-10">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                  {activeChat.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{activeChat.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Online {activeChat.agentAssigned && "• Handled by AI Agent"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="hover:bg-white/10 text-muted-foreground">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10 text-muted-foreground">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10 text-muted-foreground">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <ScrollArea className="flex-1 p-6 z-10">
            <div className="space-y-6">
              <AnimatePresence>
                {messages.map((msg) => {
                  const isAgent = msg.sender === "agent";
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
                    >
                      <div className="flex gap-3 max-w-[80%]">
                        {isAgent && (
                          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 mt-auto mb-5">
                             {msg.isAI ? <Sparkles className="w-4 h-4 text-primary" /> : <AvatarFallback>AG</AvatarFallback>}
                          </div>
                        )}
                        <div>
                          <div
                            className={`p-3 rounded-2xl ${
                              isAgent 
                                ? "bg-white/10 border border-white/10 text-foreground rounded-bl-sm" 
                                : "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(168,85,247,0.3)] rounded-br-sm"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                          </div>
                          <div className={`text-[10px] text-muted-foreground mt-1 flex items-center gap-1 ${isAgent ? "justify-start ml-1" : "justify-end mr-1"}`}>
                            {msg.time}
                            {!isAgent && <Check className="w-3 h-3 text-primary" />}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 bg-background/50 backdrop-blur-md border-t border-white/10 z-10">
            <form onSubmit={handleSendMessage} className="flex gap-2 items-end">
              <div className="relative flex-1">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message or let AI take over..."
                  className="pr-10 bg-white/5 border-white/10 focus-visible:ring-primary h-12 rounded-full"
                />
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-1 top-1 text-primary hover:bg-primary/20 rounded-full h-10 w-10"
                >
                  <Sparkles className="w-4 h-4" />
                </Button>
              </div>
              <Button 
                type="submit" 
                size="icon" 
                disabled={sending}
                className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.4)] shrink-0"
              >
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 ml-1" />}
              </Button>
            </form>
            <div className="text-center mt-2">
              <p className="text-[10px] text-muted-foreground">Press the sparkles icon to generate an AI response</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Select a conversation to view</p>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, PenSquare, Reply, Trash2, Archive, Star, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const MOCK_MESSAGES = [
  { id: 1, sender: "Mr. Ifeanyi Okonkwo", role: "Teacher", subject: "Update on Adaeze's Performance", preview: "Good afternoon. I am writing to inform you that Adaeze has shown remarkable improvement in Physics...", time: "10:30 AM", unread: true, date: "Today", fullContent: "Good afternoon.\n\nI am writing to inform you that Adaeze has shown remarkable improvement in Physics this term. She actively participates in class and her last continuous assessment score was excellent.\n\nPlease continue to encourage her at home.\n\nRegards,\nMr. Ifeanyi Okonkwo\nHOD Sciences" },
  { id: 2, sender: "Mrs. Nneka Nwosu", role: "Parent", subject: "Request for Exeat - Emeka Nwosu", preview: "Dear Principal, I would like to request an exeat for Emeka this weekend due to a family engagement...", time: "09:15 AM", unread: true, date: "Today", fullContent: "Dear Principal,\n\nI would like to request an exeat for my son, Emeka Nwosu (Primary 4), this coming weekend. We have an important family function to attend in Enugu.\n\nHe will be picked up on Friday after school and will return on Sunday evening.\n\nThank you for your understanding.\n\nSincerely,\nMrs. Nneka Nwosu" },
  { id: 3, sender: "System Admin", role: "Admin", subject: "Server Maintenance Notice", preview: "Please be informed that the portal will be undergoing scheduled maintenance this Saturday from 12 AM to 4 AM...", time: "Yesterday", unread: false, date: "24 Oct", fullContent: "Please be informed that the EduCore portal will be undergoing scheduled maintenance this Saturday from 12 AM to 4 AM.\n\nDuring this window, you may experience intermittent downtime. We apologize for any inconvenience this may cause.\n\nSystem Admin" },
  { id: 4, sender: "Dr. Emmanuel Nwachukwu", role: "Teacher", subject: "Syllabus Coverage - SSS 3 Further Math", preview: "We have successfully covered the syllabus for the term. Revision classes will commence next week...", time: "Mon", unread: false, date: "23 Oct", fullContent: "Dear Admin,\n\nI am pleased to report that we have successfully covered the Further Mathematics syllabus for SSS 3 this term. Revision classes will commence next week in preparation for the mock exams.\n\nBest,\nDr. Emmanuel Nwachukwu" },
  { id: 5, sender: "Mr. Segun Adewale", role: "Teacher", subject: "Disciplinary Report: JSS 2A", preview: "Attached is the disciplinary report for the incident that occurred during break time yesterday...", time: "20 Oct", unread: false, date: "20 Oct", fullContent: "Attached is the disciplinary report for the incident that occurred during break time yesterday involving two students in my class.\n\nKindly review.\n\nMr. Segun Adewale" },
];

export default function Messages() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"Inbox" | "Sent" | "Compose">("Inbox");
  const [selectedMessage, setSelectedMessage] = useState(MOCK_MESSAGES[0]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Sent", description: "Message sent successfully." });
    setActiveTab("Inbox");
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Messages" 
        description="Internal messaging system for staff, parents, and administration."
        action={
          <button 
            onClick={() => setActiveTab("Compose")}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg"
          >
            <PenSquare className="h-4 w-4" /> New Message
          </button>
        }
      />

      <div className="bg-card border border-border rounded-2xl shadow-sm h-[calc(100vh-220px)] min-h-[500px] flex overflow-hidden">
        
        {/* LEFT PANEL - Message List */}
        <div className="w-1/3 border-r border-border flex flex-col bg-background/50 shrink-0">
          <div className="p-4 border-b border-border bg-card">
            <div className="flex gap-2 bg-muted p-1 rounded-lg mb-4">
              {["Inbox", "Sent"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    "flex-1 py-1.5 text-sm font-medium rounded-md transition-all",
                    activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {activeTab === "Compose" ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                Drafting new message...
              </div>
            ) : (
              <div className="divide-y divide-border">
                {MOCK_MESSAGES.map((msg) => (
                  <div 
                    key={msg.id}
                    onClick={() => { setSelectedMessage(msg); setActiveTab("Inbox"); }}
                    className={cn(
                      "p-4 cursor-pointer transition-colors relative hover:bg-muted/50",
                      selectedMessage?.id === msg.id && activeTab !== "Compose" ? "bg-primary/5 border-l-2 border-l-primary" : ""
                    )}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2 truncate pr-2">
                        {msg.unread && <div className="h-2 w-2 bg-primary rounded-full shrink-0" />}
                        <span className={cn("font-medium truncate", msg.unread ? "text-foreground" : "text-muted-foreground")}>
                          {msg.sender}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{msg.time}</span>
                    </div>
                    <div className="text-sm font-medium text-foreground truncate mb-1 pr-4">{msg.subject}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">{msg.preview}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL - Message View or Compose */}
        <div className="flex-1 flex flex-col bg-card">
          {activeTab === "Compose" ? (
            <div className="flex-1 flex flex-col p-6 animate-in fade-in duration-200">
              <h3 className="text-xl font-bold mb-6">New Message</h3>
              <form onSubmit={handleSend} className="flex-1 flex flex-col gap-4">
                <div className="flex items-center gap-4 border-b border-border pb-2">
                  <label className="text-sm font-medium text-muted-foreground w-12">To:</label>
                  <input type="text" placeholder="Select recipients..." className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm" />
                </div>
                <div className="flex items-center gap-4 border-b border-border pb-2">
                  <label className="text-sm font-medium text-muted-foreground w-12">Subject:</label>
                  <input type="text" placeholder="Message subject" className="flex-1 bg-transparent border-none outline-none focus:ring-0 font-medium" />
                </div>
                <textarea 
                  className="flex-1 w-full mt-4 p-4 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Type your message here..."
                ></textarea>
                <div className="flex justify-end pt-4">
                  <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-medium shadow-md">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          ) : selectedMessage ? (
            <div className="flex-1 flex flex-col h-full animate-in fade-in duration-200">
              {/* Message Header */}
              <div className="p-6 border-b border-border flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">{selectedMessage.subject}</h2>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {selectedMessage.sender.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{selectedMessage.sender}</div>
                      <div className="text-xs text-muted-foreground flex gap-2">
                        <span>{selectedMessage.role}</span>
                        <span>•</span>
                        <span>{selectedMessage.date}, {selectedMessage.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 text-muted-foreground">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors tooltip-trigger" title="Reply"><Reply className="h-4 w-4" /></button>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Archive"><Archive className="h-4 w-4" /></button>
                  <button className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors" title="Delete"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              
              {/* Message Body */}
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                <div className="prose prose-sm max-w-none whitespace-pre-wrap text-foreground/90">
                  {selectedMessage.fullContent}
                </div>
              </div>
              
              {/* Reply Box Placeholder */}
              <div className="p-4 border-t border-border bg-muted/20">
                <div className="bg-background border border-border rounded-xl p-3 text-muted-foreground flex items-center gap-3 cursor-text">
                  <Reply className="h-4 w-4" />
                  <span className="text-sm">Click here to reply...</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground flex-col gap-4">
              <Mail className="h-12 w-12 text-muted" />
              <p>Select a message to read</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

// Quick helper component for the empty state
function Mail(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

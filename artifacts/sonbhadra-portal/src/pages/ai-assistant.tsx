import { useState, useRef, useEffect } from "react";
import { useQueryAiAssistant } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Bot, User, Send, Loader2, Info } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: { name: string; url: string; accessed_date: string }[];
}

export default function AIAssistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Namaskar. I am the Sonbhadra Civic Information Assistant. I can answer questions about district data, public projects, and budgets based on publicly available records.\n\n⚠ Important: My responses are auto-generated and may contain errors. I do not represent the Government of Uttar Pradesh. Always verify from official sources. How can I help you today?"
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const aiMutation = useQueryAiAssistant({
    mutation: {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { 
          role: "assistant", 
          content: data.answer,
          sources: data.sources 
        }]);
      },
      onError: () => {
        setMessages(prev => [...prev, { 
          role: "assistant", 
          content: "I'm sorry, I encountered an error accessing the civic databases. Please try again." 
        }]);
      }
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || aiMutation.isPending) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    
    aiMutation.mutate({ data: { question: userMsg } });
  };

  return (
    <div className="h-[calc(100vh-10rem)] max-h-[800px] flex flex-col space-y-4 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-ai">Civic AI Assistant</h1>
        <p className="text-muted-foreground">Ask questions about Sonbhadra district data, projects, and public information</p>
      </div>

      <Alert className="border-amber-200 bg-amber-50 text-amber-900 py-2">
        <Info className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-xs">
          <strong>AI Disclaimer:</strong> Responses are generated automatically and may contain errors or outdated information. This AI does not represent the Government of Uttar Pradesh. Always verify from official sources: <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="underline">sonbhadra.nic.in</a>. Do not rely on AI responses for legal, financial, or administrative decisions.
        </AlertDescription>
      </Alert>

      <Card className="flex flex-col flex-1 overflow-hidden border-2 shadow-sm">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-6 max-w-3xl mx-auto">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                data-testid={`msg-${msg.role}-${i}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                <div className={`flex flex-col max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`p-3 rounded-lg text-sm ${
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : "bg-muted text-foreground rounded-tl-none"
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {msg.sources.map((source, idx) => (
                        <a 
                          key={idx} 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover:opacity-80 transition-opacity"
                        >
                          <Badge variant="outline" className="text-xs bg-background">
                            Source: {source.name}
                          </Badge>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {aiMutation.isPending && (
              <div className="flex gap-3 flex-row">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="p-4 rounded-lg bg-muted text-foreground rounded-tl-none flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> Querying district databases...
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <CardFooter className="p-4 border-t bg-muted/20">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
            className="flex w-full gap-2 max-w-3xl mx-auto"
          >
            <Input 
              placeholder="e.g. How much budget is allocated for roads in Robertsganj?" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={aiMutation.isPending}
              className="flex-1 bg-background"
              data-testid="input-ai-query"
            />
            <Button 
              type="submit" 
              disabled={!input.trim() || aiMutation.isPending}
              data-testid="button-ai-send"
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import { useQueryAiAssistant } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot, User, Send, Loader2, Info, AlertCircle, ExternalLink } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: { name: string; url: string; accessed_date: string }[];
}

const SUGGESTED_QUESTIONS = [
  "What development projects are active in Robertsganj block?",
  "How many schools are in Chopan block?",
  "What is the total budget for Jal Jeevan Mission in Sonbhadra?",
  "Which hospitals serve the Dudhi area?",
  "What is the status of PMGSY roads in Babhani?",
];

export default function AIAssistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Namaskar. I am the Sonbhadra Civic Information Assistant. I can answer questions about district infrastructure, public projects, schemes, and budgets based on publicly available records.\n\nI can help with questions about projects, schools, hospitals, roads, elected representatives, and more.\n\nHow can I help you today?"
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
          content: "I encountered an error accessing the civic databases. Please try again, or visit sonbhadra.nic.in for official district information." 
        }]);
      }
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || aiMutation.isPending) return;
    
    setMessages(prev => [...prev, { role: "user", content: msg }]);
    setInput("");
    
    aiMutation.mutate({ data: { question: msg } });
  };

  return (
    <div className="h-[calc(100vh-10rem)] max-h-[860px] flex flex-col space-y-4 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-ai">Civic AI Assistant</h1>
        <p className="text-muted-foreground">Ask questions about Sonbhadra district data, projects, infrastructure, and public information</p>
      </div>

      {/* Persistent AI Disclaimer */}
      <Alert className="border-amber-300 bg-amber-50 text-amber-900">
        <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
        <div>
          <AlertTitle className="text-amber-800 font-semibold text-sm">Important AI Disclaimer</AlertTitle>
          <AlertDescription className="text-xs leading-relaxed space-y-1 mt-1">
            <p><strong>Responses are auto-generated and may contain errors, outdated data, or inaccuracies.</strong> This AI does not represent the Government of Uttar Pradesh or any official authority.</p>
            <p>Do not rely on AI responses for legal, financial, administrative, or medical decisions. For governance matters, always verify through official sources:</p>
            <div className="flex flex-wrap gap-2 mt-1">
              <a href="https://sonbhadra.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-semibold underline text-amber-900 hover:text-amber-700">
                <ExternalLink className="h-2.5 w-2.5" /> sonbhadra.nic.in
              </a>
              <a href="https://jansunwai.up.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-semibold underline text-amber-900 hover:text-amber-700">
                <ExternalLink className="h-2.5 w-2.5" /> jansunwai.up.nic.in (Grievances)
              </a>
              <a href="https://up.gov.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-semibold underline text-amber-900 hover:text-amber-700">
                <ExternalLink className="h-2.5 w-2.5" /> up.gov.in
              </a>
            </div>
          </AlertDescription>
        </div>
      </Alert>

      <Card className="flex flex-col flex-1 overflow-hidden border-2 shadow-sm">
        <CardHeader className="p-3 border-b bg-muted/20 flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground self-center">Suggested:</span>
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                disabled={aiMutation.isPending}
                className="text-xs px-2 py-1 rounded border border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {q}
              </button>
            ))}
          </div>
        </CardHeader>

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
                            <ExternalLink className="h-2.5 w-2.5 mr-1" />
                            Source: {source.name}
                          </Badge>
                        </a>
                      ))}
                    </div>
                  )}

                  {msg.role === "assistant" && i > 0 && (
                    <p className="text-xs text-muted-foreground mt-1 italic">
                      AI-generated · Verify from official sources before acting on this information
                    </p>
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
        
        <CardFooter className="p-4 border-t bg-muted/20 flex-col gap-2">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
            className="flex w-full gap-2 max-w-3xl mx-auto"
          >
            <Input 
              placeholder="e.g. How many schools are in Chopan block?" 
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
          <p className="text-xs text-muted-foreground text-center max-w-3xl mx-auto">
            <Info className="h-3 w-3 inline mr-1" />
            AI responses may contain errors. Always verify important decisions through official government sources.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

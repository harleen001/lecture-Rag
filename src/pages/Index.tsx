import { useState, useRef, useEffect } from "react";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { TypingIndicator } from "@/components/TypingIndicator";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import { useChatStorage } from "@/hooks/useChatStorage";
import { useToast } from "@/hooks/use-toast";
import { Trash2 } from "lucide-react";

// Configure your FastAPI backend URL here
const API_URL = "http://127.0.0.1:8000";

const Index = () => {
  const { messages, addMessage, clearMessages, isLoaded } = useChatStorage();
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (question: string) => {
    addMessage({ role: "user", content: question });
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/ask-teacher`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from teacher");
      }

      const data = await response.json();
      addMessage({ role: "assistant", content: data.teacher_response });
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Connection Error",
        description: "Make sure your FastAPI server is running on localhost:8000",
        variant: "destructive",
      });
      addMessage({
        role: "assistant",
        content: "Oops! I'm having trouble connecting. Please make sure the server is running! 🔌",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    clearMessages();
    toast({
      title: "Chat cleared",
      description: "Your conversation has been cleared.",
    });
  };

  const hasMessages = messages.length > 0;

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <BackgroundBlobs />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-10 glass-light border-b border-border">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-sm">
              <span className="text-lg">🎓</span>
            </div>
            <span className="font-semibold tracking-tight text-foreground">AI Teacher</span>
          </div>
          
          <div className="flex items-center gap-4">
            {hasMessages && (
              <button
                onClick={handleClearChat}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Trash2 className="h-4 w-4" />
                <span className="hidden sm:inline">Clear chat</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col pt-16 pb-32">
        {!hasMessages ? (
          <WelcomeScreen onSuggestionClick={sendMessage} />
        ) : (
          <div className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8">
            {messages.map((message, index) => (
              <ChatMessage key={index} role={message.role} content={message.content} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* Fixed Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background to-transparent pb-6 pt-8 px-4">
        <ChatInput onSend={sendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Index;

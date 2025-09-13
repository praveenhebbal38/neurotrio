'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAiChatResponse } from '@/app/actions';
import { demoData } from '@/lib/dummy-data';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatSection() {
  const user = demoData.user;
  const [messages, setMessages] = useState<Message[]>([
    {
        role: 'assistant',
        content: `Hello ${user.name}! I'm your personal finance assistant. How can I help you today? You can ask me things like "How much did I spend on food last month?" or "Summarize my recent transactions."`,
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getAiChatResponse({
        query: input,
        financialData: JSON.stringify(demoData),
      });

      if (response.success && response.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.data.answer,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(response.error || 'Unknown error');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to get a response from the AI. Please try again.',
      });
       const errorMessage: Message = {
        role: 'assistant',
        content: "Sorry, I couldn't process that request. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-6">
            {messages.map((message, index) => (
                <div
                key={index}
                className={`flex items-start gap-3 ${
                    message.role === 'user' ? 'justify-end' : ''
                }`}
                >
                {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8 border-primary border">
                    <AvatarFallback>
                        <Bot className="h-5 w-5 text-primary" />
                    </AvatarFallback>
                    </Avatar>
                )}
                <div
                    className={`max-w-prose rounded-lg p-3 shadow-sm ${
                    message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                >
                    <p className="text-sm">{message.content}</p>
                </div>
                {message.role === 'user' && user && (
                    <Avatar className="h-8 w-8 border border-primary">
                    <AvatarImage src={'https://i.pravatar.cc/150?img=12'} />
                    <AvatarFallback><User className="h-5 w-5 text-primary"/></AvatarFallback>
                    </Avatar>
                )}
                </div>
            ))}
            {isLoading && (
                <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 border border-primary">
                    <AvatarFallback>
                    <Bot className="h-5 w-5 text-primary" />
                    </AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 bg-muted flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
                </div>
            )}
            </div>
      </ScrollArea>
      <div className="border-t border-border bg-card p-4">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your finances..."
            className="flex-1 bg-muted border-border"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

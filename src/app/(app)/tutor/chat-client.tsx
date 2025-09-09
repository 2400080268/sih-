'use client';

import { useState, useRef, useEffect } from 'react';
import { CornerDownLeft, Loader2, Bot } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { AnswerAcademicQuestionOutput } from '@/ai/flows/ai-tutor-answers-academic-questions';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

type ChatClientProps = {
    answerQuestionAction: (question: string) => Promise<AnswerAcademicQuestionOutput>;
}

export function ChatClient({ answerQuestionAction }: ChatClientProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    const userMessage: Message = { id: Date.now(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
        const result = await answerQuestionAction(input);
        const assistantMessage: Message = { id: Date.now() + 1, role: 'assistant', content: result.answer };
        setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
        const errorMessage: Message = { id: Date.now() + 1, role: 'assistant', content: "Sorry, I couldn't process your request. Please try again." };
        setMessages((prev) => [...prev, errorMessage]);
        console.error("Error getting answer:", error);
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);
  
  return (
    <div className="flex h-full flex-grow flex-col rounded-lg border bg-card shadow-sm">
      <ScrollArea className="flex-grow p-4" viewportRef={scrollAreaRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <Bot className="mb-4 h-12 w-12" />
              <p className="text-lg font-medium">Ask me anything!</p>
              <p className="text-sm">For example: "Explain the concept of pointers in C."</p>
            </div>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8 flex-shrink-0">
                   <AvatarFallback><Bot size={20}/></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xl rounded-lg p-3 text-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary'
                )}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
               {message.role === 'user' && (
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarImage src="https://picsum.photos/100" alt="User" data-ai-hint="profile picture" />
                  <AvatarFallback>AS</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3 justify-start">
                <Avatar className="h-8 w-8 flex-shrink-0">
                   <AvatarFallback><Bot size={20}/></AvatarFallback>
                </Avatar>
                <div className="max-w-xl rounded-lg p-3 bg-secondary">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-card p-4">
        <form onSubmit={handleSubmit} className="relative">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Type your question here..."
            className="pr-12"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            disabled={isLoading || !input.trim()}
          >
            <CornerDownLeft className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

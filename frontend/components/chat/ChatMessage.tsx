'use client';

import { Message } from '@/types';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.type === 'user';
  const isStatus = message.type === 'status';
  
  // Fix malformed markdown: Remove bold markers around headings
  const fixMarkdown = (content: string): string => {
    // Fix headings wrapped in bold: **## Heading** -> ## Heading
    return content.replace(/\*\*##\s+([^\n]+?)\*\*/g, '## $1');
  };

  if (isStatus) {
    return (
      <div className="flex justify-center my-4">
        <Badge variant="secondary" className="text-xs py-1.5 px-4 bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30 text-foreground font-medium">
          ✨ {message.content}
        </Badge>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex gap-3 mb-6',
        isUser && 'flex-row-reverse'
      )}
    >
      <Avatar className={cn(
        'h-9 w-9 shrink-0 ring-2',
        isUser ? 'bg-gradient-to-br from-accent to-primary ring-accent/50' : 'bg-gradient-to-br from-primary to-accent ring-primary/50'
      )}>
        <AvatarFallback className={cn(
          isUser ? 'bg-gradient-to-br from-accent to-primary text-primary-foreground' : 'bg-gradient-to-br from-primary to-accent text-primary-foreground'
        )}>
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn(
          'flex flex-col gap-2 max-w-[80%]',
          isUser && 'items-end'
        )}
      >
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm shadow-lg relative',
            isUser
              ? 'bg-gradient-to-br from-primary via-accent to-primary text-primary-foreground'
              : 'bg-white text-foreground border-l-4 border-primary shadow-md'
          )}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap break-words">
              {message.content}
            </div>
          ) : (
            <div className="markdown">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
              >
                {fixMarkdown(String(message.content || ''))}
              </ReactMarkdown>
            </div>
          )}
        </div>

        <time className="text-xs text-gray-500 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </time>
      </div>
    </div>
  );
}


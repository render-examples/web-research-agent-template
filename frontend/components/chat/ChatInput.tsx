'use client';

import { useState, FormEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Send, Loader2, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSubmit: (url: string, maxPages: number) => void;
  onChatQuestion: (question: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
  chatMode?: boolean;
}

export function ChatInput({ 
  onSubmit, 
  onChatQuestion, 
  disabled = false, 
  isLoading = false,
  chatMode = false 
}: ChatInputProps) {
  const [url, setUrl] = useState('');
  const [question, setQuestion] = useState('');
  const [maxPages, setMaxPages] = useState(5);
  const [error, setError] = useState('');

  const validateUrl = (input: string): boolean => {
    try {
      // Add protocol if missing
      let urlToValidate = input.trim();
      if (!urlToValidate.startsWith('http://') && !urlToValidate.startsWith('https://')) {
        urlToValidate = 'https://' + urlToValidate;
      }

      const parsedUrl = new URL(urlToValidate);
      return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (chatMode) {
      // Handle chat question
      if (!question.trim()) {
        setError('Please enter a question');
        return;
      }

      setError('');
      onChatQuestion(question);
      setQuestion('');
    } else {
      // Handle URL submission
      if (!url.trim()) {
        setError('Please enter a URL');
        return;
      }

      if (!validateUrl(url)) {
        setError('Please enter a valid URL (e.g., example.com or https://example.com)');
        return;
      }

      setError('');
      
      // Normalize URL
      let normalizedUrl = url.trim();
      if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://')) {
        normalizedUrl = 'https://' + normalizedUrl;
      }

      onSubmit(normalizedUrl, maxPages);
      setUrl('');
    }
  };

  if (chatMode) {
    // Chat mode - simple question input
    return (
      <div className="space-y-2">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="flex-1">
            <Input
              type="text"
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setError('');
              }}
              placeholder="Ask a question about the website..."
              disabled={disabled || isLoading}
              className={cn(
                'h-12 text-base bg-card/50 backdrop-blur-sm',
                'border-2 border-gray-300',
                'focus:border-purple-500 focus:ring-4 focus:ring-purple-500/30 focus:ring-offset-0 focus:shadow-lg focus:shadow-purple-500/30',
                'transition-all duration-200',
                error && 'border-destructive focus:ring-destructive/30'
              )}
            />
          </div>

          <Button
            type="submit"
            disabled={disabled || isLoading || !question.trim()}
            size="lg"
            className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all font-semibold"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Ask
              </>
            )}
          </Button>
        </form>

        {error && (
          <p className="text-sm text-destructive px-1">{error}</p>
        )}

      <p className="text-xs text-accent/80 px-1 font-medium">
        💬 Ask me anything about the analyzed website
      </p>
      </div>
    );
  }

  // Initial mode - URL input with slider
  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
              }}
              placeholder="Enter website URL (e.g., example.com)"
              disabled={disabled || isLoading}
              className={cn(
                'h-12 text-base bg-card/50 backdrop-blur-sm',
                'border-2 border-gray-300',
                'focus:border-purple-500 focus:ring-4 focus:ring-purple-500/30 focus:ring-offset-0 focus:shadow-lg focus:shadow-purple-500/30',
                'transition-all duration-200',
                error && 'border-destructive focus:ring-destructive/30'
              )}
            />
          </div>

          <Button
            type="submit"
            disabled={disabled || isLoading || !url.trim()}
            size="lg"
            className="h-12 px-6 bg-gradient-to-r from-primary via-accent to-primary hover:from-primary/90 hover:via-accent/90 hover:to-primary/90 shadow-lg glow-purple font-bold"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Analyze
              </>
            )}
          </Button>
        </div>

        {/* Max Pages Slider */}
        <div className="space-y-2 px-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <div className="p-1 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Globe className="h-3 w-3 text-primary-foreground" />
              </div>
              Pages to crawl
            </label>
            <span className="text-sm font-bold bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1.5 rounded-full shadow-lg glow-purple">
              {maxPages} {maxPages === 1 ? 'page' : 'pages'}
            </span>
          </div>
          <Slider
            value={[maxPages]}
            onValueChange={(value) => setMaxPages(value[0])}
            min={1}
            max={10}
            step={1}
            disabled={disabled || isLoading}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-600">
            <span>1 page</span>
            <span>10 pages</span>
          </div>
        </div>
      </form>

      {error && (
        <p className="text-sm text-destructive px-1">{error}</p>
      )}

      <p className="text-xs text-gray-600 px-1">
        ✨ Enter a website URL to analyze. The agent will crawl up to <span className="text-accent font-semibold">{maxPages} page{maxPages !== 1 ? 's' : ''}</span> and provide an AI-powered summary.
      </p>
    </div>
  );
}


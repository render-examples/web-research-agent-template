import { Globe } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-primary/20 bg-card/50 backdrop-blur-xl">
      <div className="flex h-16 items-center px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary to-accent shadow-lg glow-purple">
            <Globe className="h-5 w-5 text-primary-foreground animate-pulse" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">
            Web Research Agent
          </h1>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <a
            href="https://render.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline text-sm text-gray-600 hover:text-primary transition-colors"
          >
            Powered by Render
          </a>
        </div>
      </div>
    </header>
  );
}


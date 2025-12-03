import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Globe, CheckCircle2 } from 'lucide-react';

interface ChatStatusProps {
  message: string;
  progress: number;
  currentPage: string;
}

export function ChatStatus({ message, progress, currentPage }: ChatStatusProps) {
  return (
    <Card className="p-4 mb-4 border-primary/30 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 backdrop-blur-sm shadow-lg glow-purple">
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-1">
          {progress < 100 ? (
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-full blur-md opacity-50"></div>
              <Loader2 className="relative h-5 w-5 text-primary animate-spin" />
            </div>
          ) : (
            <CheckCircle2 className="h-5 w-5 text-accent drop-shadow-glow" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-foreground">{message}</p>
            <Badge variant="outline" className="shrink-0 bg-gradient-to-r from-primary to-accent text-primary-foreground border-0 font-bold">
              {progress}%
            </Badge>
          </div>

          {currentPage && (
            <div className="flex items-center gap-2 text-xs text-accent font-medium">
              <Globe className="h-3 w-3 text-accent" />
              <span className="truncate">{currentPage}</span>
            </div>
          )}

          {/* Progress bar */}
          <div className="w-full bg-secondary/30 rounded-full h-2 overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-primary via-accent to-primary h-full transition-all duration-300 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}


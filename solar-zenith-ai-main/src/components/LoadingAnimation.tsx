import { Loader2, Sparkles, Zap } from "lucide-react";

interface LoadingAnimationProps {
  message?: string;
}

export const LoadingAnimation = ({ message = "Loading..." }: LoadingAnimationProps) => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="relative">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-primary/20 w-24 h-24 animate-spin" style={{ animationDuration: '3s' }} />
        
        {/* Middle rotating ring */}
        <div className="absolute inset-2 rounded-full border-4 border-secondary/30 w-20 h-20 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
        
        {/* Inner pulsing circle */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary to-secondary w-16 h-16 animate-pulse flex items-center justify-center">
          <Zap className="h-8 w-8 text-primary-foreground" />
        </div>
        
        {/* Floating sparkles */}
        <Sparkles className="absolute -top-4 -right-4 h-6 w-6 text-accent animate-bounce" style={{ animationDelay: '0s' }} />
        <Sparkles className="absolute -bottom-4 -left-4 h-6 w-6 text-accent animate-bounce" style={{ animationDelay: '0.5s' }} />
        
        {/* Loading text */}
        <div className="absolute top-full mt-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <p className="text-lg font-medium text-foreground animate-pulse">{message}</p>
        </div>
      </div>
    </div>
  );
};

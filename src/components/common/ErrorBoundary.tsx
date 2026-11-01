import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in CINÉMA runtime:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center glass-cinema rounded-2xl border border-red-500/40 my-8">
          <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />
          <h2 className="font-serif text-xl font-bold text-[#F5EFE6]">
            Auditorium Visual Interruption
          </h2>
          <p className="text-xs text-[#77747A] max-w-md mt-2 mb-6">
            A graphic rendering exception occurred while calibrating the 3D scene.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-[#5B0F1E] hover:bg-[#7a162b] border border-[#D4AF37]/50 text-[#E8D49A] text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Experience</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

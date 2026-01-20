// ErrorBoundary.tsx - Error boundary for chat components
'use client';

import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error }>;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Chatbot Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultFallback;
      return <FallbackComponent error={this.state.error} />;
    }

    return this.props.children;
  }
}

const DefaultFallback: React.FC<{ error?: Error }> = ({ error }) => (
  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
    <h3 className="font-bold mb-2">Chat Assistant Error</h3>
    <p>Something went wrong with the AI assistant.</p>
    {error?.message && (
      <details className="mt-2 text-sm">
        <summary>Error details</summary>
        <p>{error.message}</p>
      </details>
    )}
  </div>
);

export default ErrorBoundary;
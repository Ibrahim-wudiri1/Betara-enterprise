import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application boundary caught error:', error, info);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-[#E4E0D5] rounded-xl p-8 space-y-4">
            <p className="text-xs font-mono text-[#0D5C2E] uppercase tracking-wider">
              Application Recovery
            </p>
            <h1 className="text-2xl font-bold text-[#1E2923]">
              Something interrupted this view
            </h1>
            <p className="text-sm text-[#526058] leading-relaxed">
              A temporary data or network issue occurred. You can reload the view or return to the homepage.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#0D5C2E] text-white text-sm font-medium rounded-lg hover:bg-[#094220] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.hash = '#home';
                  this.setState({ hasError: false, message: '' });
                }}
                className="px-5 py-2.5 bg-[#F3F1EA] text-[#1E2923] text-sm font-medium rounded-lg hover:bg-[#E4E0D5] transition-colors cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

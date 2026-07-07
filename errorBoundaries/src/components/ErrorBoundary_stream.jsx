import React from 'react';

class ErrorBoundary_stream extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary поймал ошибку:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ? (
        this.props.fallback
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d0e12] text-white p-6 text-center select-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_60%)] pointer-events-none" />
          
          <div className="relative z-10 max-w-md bg-[#161822]/80 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-purple-950/20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/10 text-purple-400 mb-6 border border-purple-500/30 animate-pulse">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold tracking-tight mb-2 text-purple-300">
              The stream went down, but we're already fixing it!
            </h1>
            <p className="text-gray-400 text-sm mb-6">
              An unexpected error occurred while loading interface elements. Please try refreshing the page.
            </p>
            
            {/* <div className="flex flex-col gap-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-purple-600/30 cursor-pointer active:scale-98"
              >
                Refresh Page
              </button>
              
              <a 
                href="/"
                className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 text-gray-300 font-medium rounded-xl transition-all border border-white/10 text-center"
              >
                Return to Home
              </a>
            </div> */}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary_stream;
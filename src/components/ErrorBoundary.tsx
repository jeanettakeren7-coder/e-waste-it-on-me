import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Terjadi kesalahan pada aplikasi.' };
  }

  componentDidCatch(error: Error): void {
    console.error('UI ErrorBoundary:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f4f8f4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#dbe7de] rounded-2xl p-6 text-center">
            <h1 className="text-lg font-bold text-[#174c3c] mb-2">Terjadi gangguan sementara</h1>
            <p className="text-sm text-[#5a6c63] mb-4 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-4 py-2 rounded-lg bg-[#174c3c] text-white text-sm font-semibold hover:bg-[#10372b] transition-colors cursor-pointer"
            >
              Muat ulang tampilan
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

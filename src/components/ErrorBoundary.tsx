import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'একটি অপ্রত্যাশিত ত্রুটি ঘটেছে।',
    };
  }

  componentDidCatch(error: Error) {
    console.error('UI ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f5f7f5] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-emerald-900/15 rounded-2xl p-8 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#a80c24]/10 text-[#a80c24] flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-[#122119] mb-2">
              দুঃখিত, পৃষ্ঠাটি লোড করা যায়নি
            </h2>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {this.state.message && !this.state.message.trim().startsWith('{') && this.state.message.length <= 160
                ? this.state.message
                : 'একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে পৃষ্ঠাটি পুনরায় লোড করে চেষ্টা করুন।'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#036635] text-white font-semibold text-sm hover:bg-[#024523] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              পুনরায় চেষ্টা করুন
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

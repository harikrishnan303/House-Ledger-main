import Link from 'next/link';
import { HardHat, Quote } from 'lucide-react';
import SignupForm from '@/components/SignupForm';

const QUOTES = [
  {
    text: "A house is not a home until it's built on trust and transparency.",
    author: "House Ledger"
  },
  {
    text: "Every brick, every dollar, every detail matters. Track them all.",
    author: "House Ledger"
  },
  {
    text: "Teamwork makes the dream home. Perfect accountability makes it happen.",
    author: "House Ledger"
  },
  {
    text: "Building together is easier when everyone knows exactly what's been spent.",
    author: "House Ledger"
  },
  {
    text: "Transparency in expenses builds stronger teams and better homes.",
    author: "House Ledger"
  },
  {
    text: "The foundation of any great project is honest tracking and clear communication.",
    author: "House Ledger"
  }
];

export default function SignupPage() {
  const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Quote */}
          <div className="hidden lg:flex flex-col justify-center">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 border border-orange-200 shadow-lg">
              <Quote className="w-10 h-10 text-orange-600 mb-6" />
              <blockquote className="text-2xl font-semibold text-slate-900 mb-6 leading-relaxed">
                "{randomQuote.text}"
              </blockquote>
              <p className="text-orange-700 font-medium">— {randomQuote.author}</p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-1 w-12 bg-orange-600 rounded"></div>
              <p className="text-slate-600 text-sm">Making expense tracking simple and transparent</p>
            </div>
          </div>

          {/* Right side - Signup Form */}
          <div className="w-full">
            <div className="text-center mb-8 lg:text-left">
              <Link href="/" className="inline-flex items-center gap-2 mb-6">
                <HardHat className="w-6 h-6 text-orange-600" />
                <span className="font-semibold text-xl text-slate-900">House Ledger</span>
              </Link>
              <h1 className="text-3xl font-bold text-slate-900">Create your account</h1>
              <p className="text-slate-600 text-sm mt-2">Join teams building better communication</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <SignupForm />
              <p className="text-sm text-slate-500 text-center mt-6">
                Already have an account?{' '}
                <Link href="/login" className="text-slate-900 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>

            {/* Mobile quote */}
            <div className="lg:hidden mt-8 bg-orange-50 rounded-2xl p-6 border border-orange-200">
              <p className="text-base font-medium text-slate-900 italic">" {randomQuote.text} "</p>
              <p className="text-orange-700 text-sm mt-3 font-medium">— {randomQuote.author}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

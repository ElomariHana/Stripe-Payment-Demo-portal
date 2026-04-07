'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Mail, ArrowRight, Zap, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError(data.message || 'Failed to send reset link');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen mesh-bg flex items-center justify-center p-6">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] bg-brand-600/15 pointer-events-none" />

        <div className="relative w-full max-w-md animate-slide-up" style={{ animationFillMode: 'forwards' }}>
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
              <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-xl text-white">PayFlow</span>
          </Link>

          <div className="card p-8 border-white/[0.08]">
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                <Check className="w-7 h-7 text-green-400" />
              </div>
            </div>

            <h1 className="font-display font-bold text-2xl text-white text-center mb-2">Check your email</h1>
            <p className="text-sm text-white/40 text-center mb-2">
              We've sent a password reset link to
            </p>
            <p className="text-sm text-brand-400 text-center mb-6 font-medium">{email}</p>

            <p className="text-xs text-white/30 text-center mb-6">
              Follow the link in the email to reset your password. The link will expire in 24 hours.
            </p>

            <div className="bg-brand-500/5 border border-brand-500/15 rounded-xl p-4 mb-6">
              <p className="text-xs text-white/50 mb-2">Didn't receive the email?</p>
              <ul className="text-xs text-white/40 space-y-1">
                <li>• Check your spam folder</li>
                <li>• Verify the email address is correct</li>
                <li>• Try resending the link</li>
              </ul>
            </div>

            <Button
              onClick={() => {
                setSubmitted(false);
                setEmail('');
              }}
              className="w-full"
            >
              Send another link
            </Button>
          </div>

          <p className="text-center text-sm text-white/35 mt-6">
            <Link href="/login" className="flex items-center justify-center gap-2 text-brand-400 hover:text-brand-300 font-medium transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-6">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] bg-brand-600/15 pointer-events-none" />

      <div className="relative w-full max-w-md animate-slide-up" style={{ animationFillMode: 'forwards' }}>
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
            <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-xl text-white">PayFlow</span>
        </Link>

        <div className="card p-8 border-white/[0.08]">
          <h1 className="font-display font-bold text-2xl text-white text-center mb-1">Forgot password?</h1>
          <p className="text-sm text-white/40 text-center mb-8">Enter your email and we'll send you a link to reset it</p>

          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
            />

            <Button
              type="submit"
              className="w-full"
              loading={loading}
              icon={!loading ? <ArrowRight className="w-4 h-4" /> : undefined}
            >
              Send reset link
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/[0.06]">
            <p className="text-center text-sm text-white/35">
              Remember your password?{' '}
              <Link href="/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

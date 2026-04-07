'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Lock, ArrowRight, Zap, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { authAPI } from '@/lib/api';

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const email = searchParams.get('email') || '';

  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== passwordConfirmation) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    try {
      await authAPI.resetPassword({
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });

      setSuccess(true);
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen mesh-bg flex items-center justify-center p-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] bg-brand-600/15 pointer-events-none" />

        <div className="relative w-full max-w-md animate-slide-up" style={{ animationFillMode: 'forwards' }}>
          <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
              <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-xl text-white">PayFlow</span>
          </Link>

          <div className="card p-8 border-white/[0.08]">
            <h1 className="font-display font-bold text-2xl text-white text-center mb-2">Password reset successful</h1>
            <p className="text-sm text-white/40 text-center mb-6">Your password has been reset. Redirecting to login...</p>

            <div className="flex justify-center">
              <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-brand-500 animate-spin" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] bg-brand-600/15 pointer-events-none" />

      <div className="relative w-full max-w-md animate-slide-up" style={{ animationFillMode: 'forwards' }}>
        <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
            <Zap className="w-4.5 h-4.5 text-white" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-xl text-white">PayFlow</span>
        </Link>

        <div className="card p-8 border-white/[0.08]">
          <h1 className="font-display font-bold text-2xl text-white text-center mb-1">Reset your password</h1>
          <p className="text-sm text-white/40 text-center mb-8">Enter your new password below</p>

          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <label className="block text-sm font-medium text-white mb-2">New password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 pl-10 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-brand-500/50 focus:bg-white/10 transition-all"
                />
                <Lock className="w-4 h-4 text-white/30 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-white mb-2">Confirm password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 pl-10 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-brand-500/50 focus:bg-white/10 transition-all"
                />
                <Lock className="w-4 h-4 text-white/30 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            <div className="bg-brand-500/5 border border-brand-500/15 rounded-lg p-3">
              <p className="text-xs text-white/50">Password requirements:</p>
              <ul className="text-xs text-white/40 space-y-1 mt-2">
                <li>✓ At least 8 characters</li>
                <li>✓ Mix of uppercase and lowercase letters</li>
                <li>✓ At least one number or special character</li>
              </ul>
            </div>

            <Button
              type="submit"
              className="w-full"
              loading={loading}
              icon={!loading ? <ArrowRight className="w-4 h-4" /> : undefined}
            >
              Reset password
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

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/app/_providers/auth-provider';
import { AuthCard } from '../_components/auth-card';
import { Loader2, Building2, User } from 'lucide-react';
import { UserRole } from '@/app/_lib/types';
import { cn } from '@/app/_lib/utils';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    role: (searchParams.get('role') as UserRole) || ('brand' as UserRole),
  });

  // If role is in URL, skip to details
  useEffect(() => {
    if (searchParams.get('role')) {
      setStep('details');
    }
  }, [searchParams]);

  const handleRoleSelect = (role: UserRole) => {
    setFormData({ ...formData, role });
    setStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      await register(formData.email, formData.name, formData.password, formData.role);

      // Redirect to appropriate onboarding/dashboard
      const redirectPath = formData.role === 'brand' ? '/brand/dashboard' : '/creator/dashboard';
      router.push(redirectPath);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to register');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title={step === 'role' ? 'Join CreatorConnect' : 'Create your account'}
      description={step === 'role' ? 'Choose how you want to use the platform' : 'Fill in your details to get started'}
      footer={
        <>
          Already have an account?{' '}
          <Link href="/auth/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {step === 'role' ? (
        <div className="space-y-4">
          {/* Brand Option */}
          <button
            onClick={() => handleRoleSelect('brand')}
            className={cn(
              'w-full p-6 rounded-lg border-2 transition-all text-left',
              'hover:border-primary hover:bg-muted/50',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
            )}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">I'm a Brand</h3>
                <p className="text-sm text-muted-foreground">
                  Launch campaigns, find creators, and grow your brand's reach
                </p>
              </div>
            </div>
          </button>

          {/* Creator Option */}
          <button
            onClick={() => handleRoleSelect('creator')}
            className={cn(
              'w-full p-6 rounded-lg border-2 transition-all text-left',
              'hover:border-primary hover:bg-muted/50',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
            )}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">I'm a Creator</h3>
                <p className="text-sm text-muted-foreground">
                  Find paid campaigns, showcase your work, and monetize your influence
                </p>
              </div>
            </div>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Selected Role Indicator */}
          <div className="p-3 rounded-lg bg-muted text-sm flex items-center justify-between">
            <span>
              Signing up as a <strong>{formData.role === 'brand' ? 'Brand' : 'Creator'}</strong>
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setStep('role')}
              disabled={isLoading}
            >
              Change
            </Button>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              {formData.role === 'brand' ? 'Business Name' : 'Full Name'}
            </Label>
            <Input
              id="name"
              type="text"
              placeholder={formData.role === 'brand' ? 'Acme Inc.' : 'John Doe'}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              disabled={isLoading}
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              disabled={isLoading}
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              disabled={isLoading}
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
              disabled={isLoading}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg">
              {error}
            </div>
          )}

          {/* Terms */}
          <p className="text-xs text-muted-foreground">
            By signing up, you agree to our{' '}
            <Link href="#" className="underline hover:text-foreground">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
          </p>

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Creating account...
              </>
            ) : (
              'Create account'
            )}
          </Button>
        </form>
      )}
    </AuthCard>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisterForm />
    </Suspense>
  );
}

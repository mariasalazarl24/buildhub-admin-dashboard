import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const Login = () => {
  const navigate = useNavigate();
  const { login, verifyTwoFactor, error: authError } = useAuthStore();
  const [twoFactorModal, setTwoFactorModal] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [isTwoFactorLoading, setIsTwoFactorLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (error: any) {
      if (error.response?.data?.data?.twoFactorRequired) {
        setTwoFactorModal(true);
      }
    }
  };

  const handleTwoFactor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTwoFactorLoading(true);
    try {
      await verifyTwoFactor(twoFactorCode);
      navigate('/dashboard');
      setTwoFactorModal(false);
    } catch (error) {
      // Error is handled in the store
    } finally {
      setIsTwoFactorLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-buildhub-orange">BuildHub</h1>
          <p className="text-gray-600 mt-2">SuperAdmin Dashboard</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@buildhub.casa"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 rounded cursor-pointer"
              {...register('rememberMe')}
            />
            <label htmlFor="remember" className="ml-2 text-sm text-gray-700 cursor-pointer">
              Remember me
            </label>
          </div>

          {authError && (
            <div className="p-3 bg-red-50 border border-state-error rounded-lg text-state-error text-sm">
              {authError}
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            className="w-full"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <small className="text-gray-600">
            Need help? <a href="#" className="text-buildhub-orange font-medium hover:text-buildhub-red">Contact support</a>
          </small>
        </div>
      </div>

      {/* 2FA Modal */}
      <Modal
        isOpen={twoFactorModal}
        onClose={() => setTwoFactorModal(false)}
        title="Two-Factor Authentication"
        actions={
          <>
            <Button variant="secondary" onClick={() => setTwoFactorModal(false)}>
              Cancel
            </Button>
            <Button isLoading={isTwoFactorLoading} onClick={handleTwoFactor}>
              Verify
            </Button>
          </>
        }
      >
        <p className="text-gray-600 mb-4">
          Enter the code from your authenticator app or check your email.
        </p>
        <Input
          placeholder="000000"
          maxLength={6}
          value={twoFactorCode}
          onChange={(e) => setTwoFactorCode(e.target.value)}
        />
      </Modal>
    </div>
  );
};

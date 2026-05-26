'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2, Bike, Mountain, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast, { Toaster } from 'react-hot-toast';
// import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = (): boolean => {
    if (!email.trim()) {
      setError('El correo electrónico es requerido');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un correo electrónico válido');
      return false;
    }
    if (!password) {
      setError('La contraseña es requerida');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock authentication logic
      if (email === 'admin@pigoperez.com' && password === 'admin123') {
        toast.success('Bienvenido, administrador!');
        router.push('/admin/dashboard');
      } else if (email === 'cliente@pigoperez.com' && password === 'cliente123') {
        toast.success('Inicio de sesión exitoso');
        router.push('/');
      } else {
        setError('Credenciales incorrectas');
        toast.error('Credenciales incorrectas');
      }

      // Real Supabase implementation (uncomment when configured):
      // const supabase = createClient();
      // const { error: authError } = await supabase.auth.signInWithPassword({
      //   email,
      //   password,
      // });
      // if (authError) throw authError;
      // toast.success('Inicio de sesión exitoso');
      // router.push('/');
    } catch {
      toast.error('Función disponible cuando se configure Supabase');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    toast('Función disponible cuando se configure Supabase', {
      icon: '🔧',
    });
  };

  return (
    <div className="min-h-screen flex">
      <Toaster position="top-right" />

      {/* Left Panel - Branding / Visual */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-deep via-dark to-primary-dark" />

        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-primary-light/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-dark/20 blur-3xl" />
        </div>

        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300B4D8' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between w-full p-12 xl:p-16">
          {/* Logo */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Bike className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Pigo P&eacute;rez
              </span>
            </Link>
          </div>

          {/* Center message */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
                Tu pr&oacute;xima<br />
                <span className="text-gradient-primary">aventura</span><br />
                comienza aqu&iacute;
              </h1>
              <p className="mt-6 text-lg text-neutral-300 max-w-md leading-relaxed">
                Descubr&iacute; el equipo perfecto para conquistar cada kil&oacute;metro.
                Desde rutas urbanas hasta senderos de monta&ntilde;a.
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="space-y-4"
            >
              {[
                'Env&iacute;o gratis en pedidos mayores a ₡25,000',
                'Garant&iacute;a extendida en todas las bicicletas',
                'Asesor&iacute;a personalizada de expertos',
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span
                    className="text-neutral-300 text-sm"
                    dangerouslySetInnerHTML={{ __html: feature }}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom */}
          <div className="flex items-center gap-3 text-neutral-400 text-sm">
            <Mountain className="w-4 h-4" />
            <span>Costa Rica &bull; Ciclismo &bull; Pasi&oacute;n</span>
          </div>
        </div>
      </motion.div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-white dark:bg-dark-deep">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile brand header */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Bike className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-deep dark:text-white tracking-tight">
                Pigo P&eacute;rez
              </span>
            </Link>
          </div>

          {/* Form header */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark-deep dark:text-white">
              Bienvenido de vuelta
            </h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              Inici&aacute; sesi&oacute;n para continuar comprando
            </p>
          </div>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
            >
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
              >
                Correo electr&oacute;nico
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="tu@correo.com"
                  className={cn(
                    'w-full pl-12 pr-4 py-3.5 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    error && !email
                      ? 'border-red-300 dark:border-red-700'
                      : 'border-neutral-200 dark:border-dark-lightest/30'
                  )}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
              >
                Contrase&ntilde;a
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Tu contrase&ntilde;a"
                  className={cn(
                    'w-full pl-12 pr-12 py-3.5 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    error && !password
                      ? 'border-red-300 dark:border-red-700'
                      : 'border-neutral-200 dark:border-dark-lightest/30'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary/50 dark:border-dark-lightest"
                />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Recordarme</span>
              </label>
              <Link
                href="/recuperar-password"
                className="text-sm text-primary hover:text-primary-dark transition-colors font-medium"
              >
                Olvid&eacute; mi contrase&ntilde;a
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                'w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200',
                'bg-primary hover:bg-primary-dark active:scale-[0.98]',
                'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2',
                'dark:focus:ring-offset-dark-deep',
                'disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100',
                'flex items-center justify-center gap-2'
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Iniciando sesi&oacute;n...
                </>
              ) : (
                <>
                  Iniciar sesi&oacute;n
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-neutral-200 dark:bg-dark-lightest/30" />
            <span className="text-sm text-neutral-400">o contin&uacute;a con</span>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-dark-lightest/30" />
          </div>

          {/* Social login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className={cn(
              'w-full py-3.5 rounded-xl font-medium transition-all duration-200',
              'border border-neutral-200 dark:border-dark-lightest/30',
              'bg-white dark:bg-dark-light hover:bg-neutral-50 dark:hover:bg-dark',
              'text-dark-deep dark:text-white',
              'flex items-center justify-center gap-3',
              'active:scale-[0.98]'
            )}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continuar con Google
          </button>

          {/* Register link */}
          <p className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
            &iquest;No tienes cuenta?{' '}
            <Link
              href="/registro"
              className="text-primary hover:text-primary-dark font-semibold transition-colors"
            >
              Reg&iacute;strate
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

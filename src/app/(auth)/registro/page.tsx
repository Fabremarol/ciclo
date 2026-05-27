'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  Bike,
  User,
  Phone,
  MapPin,
  CheckCircle2,
  Mountain,
  ChevronRight,
} from 'lucide-react';
import { cn, PROVINCES_CR } from '@/lib/utils';
import toast, { Toaster } from 'react-hot-toast';
// import { createClient } from '@/lib/supabase/client';

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  provincia: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  nombre?: string;
  email?: string;
  telefono?: string;
  provincia?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

export default function RegistroPage() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    provincia: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ingresa un correo válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    }

    if (!formData.provincia) {
      newErrors.provincia = 'Selecciona una provincia';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Mínimo 8 caracteres';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (!acceptTerms) {
      newErrors.terms = 'Debes aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Real Supabase implementation (uncomment when configured):
      // const supabase = createClient();
      // const { error: authError } = await supabase.auth.signUp({
      //   email: formData.email,
      //   password: formData.password,
      //   options: {
      //     data: {
      //       full_name: formData.nombre,
      //       phone: formData.telefono,
      //       province: formData.provincia,
      //     },
      //   },
      // });
      // if (authError) throw authError;

      setIsSuccess(true);
      toast.success('Cuenta creada exitosamente!');
    } catch {
      toast.error('Función disponible cuando se configure Supabase');
    } finally {
      setIsLoading(false);
    }
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-white dark:bg-dark-deep">
        <Toaster position="top-right" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-accent-green" />
          </div>
          <h2 className="text-2xl font-bold text-dark-deep dark:text-white mb-3">
            Cuenta creada exitosamente
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 mb-8">
            Tu cuenta ha sido creada. Ya puedes iniciar sesi&oacute;n y comenzar a explorar
            nuestro cat&aacute;logo de productos.
          </p>
          <Link
            href="/login"
            className={cn(
              'inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white',
              'bg-primary hover:bg-primary-dark transition-all duration-200',
              'active:scale-[0.98]'
            )}
          >
            Iniciar sesi&oacute;n
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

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
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-dark to-dark-deep" />

        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute -bottom-20 right-1/4 w-96 h-96 rounded-full bg-primary-light/10 blur-3xl" />
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary-dark/20 blur-3xl" />
        </div>

        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2300B4D8' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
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
                &Uacute;nete a la<br />
                <span className="text-gradient-primary">comunidad</span><br />
                ciclista
              </h1>
              <p className="mt-6 text-lg text-neutral-300 max-w-md leading-relaxed">
                Cre&aacute; tu cuenta y acced&eacute; a ofertas exclusivas, seguimiento de
                pedidos y recomendaciones personalizadas.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-3 gap-6"
            >
              {[
                { value: '2,500+', label: 'Productos' },
                { value: '15K+', label: 'Clientes' },
                { value: '7', label: 'Provincias' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-primary-light">{stat.value}</div>
                  <div className="text-sm text-neutral-400 mt-1">{stat.label}</div>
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
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-white dark:bg-dark-deep overflow-y-auto">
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
              Crea tu cuenta
            </h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              Complet&aacute; tus datos para comenzar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre completo */}
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
              >
                Nombre completo
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="nombre"
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => updateField('nombre', e.target.value)}
                  placeholder="Juan P&eacute;rez"
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    errors.nombre
                      ? 'border-red-300 dark:border-red-700'
                      : 'border-neutral-200 dark:border-dark-lightest/30'
                  )}
                />
              </div>
              {errors.nombre && (
                <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
              >
                Correo electr&oacute;nico
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="tu@correo.com"
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    errors.email
                      ? 'border-red-300 dark:border-red-700'
                      : 'border-neutral-200 dark:border-dark-lightest/30'
                  )}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Telefono & Provincia row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Telefono */}
              <div>
                <label
                  htmlFor="telefono"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Tel&eacute;fono
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    id="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => updateField('telefono', e.target.value)}
                    placeholder="8888-8888"
                    className={cn(
                      'w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                      'text-dark-deep dark:text-white placeholder:text-neutral-400',
                      'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                      'transition-all duration-200',
                      errors.telefono
                        ? 'border-red-300 dark:border-red-700'
                        : 'border-neutral-200 dark:border-dark-lightest/30'
                    )}
                  />
                </div>
                {errors.telefono && (
                  <p className="mt-1 text-xs text-red-500">{errors.telefono}</p>
                )}
              </div>

              {/* Provincia */}
              <div>
                <label
                  htmlFor="provincia"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Provincia
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <select
                    id="provincia"
                    value={formData.provincia}
                    onChange={(e) => updateField('provincia', e.target.value)}
                    className={cn(
                      'w-full pl-12 pr-4 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                      'text-dark-deep dark:text-white appearance-none',
                      'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                      'transition-all duration-200',
                      !formData.provincia && 'text-neutral-400',
                      errors.provincia
                        ? 'border-red-300 dark:border-red-700'
                        : 'border-neutral-200 dark:border-dark-lightest/30'
                    )}
                  >
                    <option value="">Seleccionar</option>
                    {PROVINCES_CR.map((province) => (
                      <option key={province} value={province}>
                        {province}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.provincia && (
                  <p className="mt-1 text-xs text-red-500">{errors.provincia}</p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
              >
                Contrase&ntilde;a
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="M&iacute;nimo 8 caracteres"
                  className={cn(
                    'w-full pl-12 pr-12 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    errors.password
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
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
              >
                Confirmar contrase&ntilde;a
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Repite tu contrase&ntilde;a"
                  className={cn(
                    'w-full pl-12 pr-12 py-3 rounded-xl border bg-neutral-50 dark:bg-dark-light',
                    'text-dark-deep dark:text-white placeholder:text-neutral-400',
                    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                    'transition-all duration-200',
                    errors.confirmPassword
                      ? 'border-red-300 dark:border-red-700'
                      : 'border-neutral-200 dark:border-dark-lightest/30'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => {
                    setAcceptTerms(e.target.checked);
                    if (errors.terms) {
                      setErrors((prev) => ({ ...prev, terms: undefined }));
                    }
                  }}
                  className="w-4 h-4 mt-0.5 rounded border-neutral-300 text-primary focus:ring-primary/50 dark:border-dark-lightest"
                />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  Acepto los{' '}
                  <Link href="/terminos" className="text-primary hover:text-primary-dark font-medium">
                    t&eacute;rminos y condiciones
                  </Link>{' '}
                  y la{' '}
                  <Link href="/privacidad" className="text-primary hover:text-primary-dark font-medium">
                    pol&iacute;tica de privacidad
                  </Link>
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1 text-xs text-red-500 ml-7">{errors.terms}</p>
              )}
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
                'flex items-center justify-center gap-2 mt-6'
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creando cuenta...
                </>
              ) : (
                <>
                  Crear cuenta
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
            &iquest;Ya tienes cuenta?{' '}
            <Link
              href="/login"
              className="text-primary hover:text-primary-dark font-semibold transition-colors"
            >
              Inicia sesi&oacute;n
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

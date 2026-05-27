'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle, Bike } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 4000);
    }
  };

  return (
    <section className="py-16 lg:py-20 bg-neutral-50 dark:bg-dark-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-dark-deep via-dark to-dark-light px-6 py-14 sm:px-12 lg:px-20 lg:py-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-sm font-medium text-primary-light mb-4">
                <Bike className="h-4 w-4" />
                Newsletter
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Únete a la Comunidad{' '}
                <span className="text-gradient-primary">Pigo Pérez</span>
              </h2>
              <p className="text-neutral-400 max-w-md mx-auto lg:mx-0 leading-relaxed">
                Recibe ofertas exclusivas, novedades de productos, consejos de ciclismo
                y un 10% de descuento en tu primera compra.
              </p>
            </div>

            {/* Right - form */}
            <div className="w-full max-w-md">
              {isSubmitted ? (
                <motion.div
                  className="flex flex-col items-center gap-3 text-center py-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-green/20">
                    <CheckCircle className="h-7 w-7 text-accent-green" />
                  </div>
                  <p className="text-white font-semibold text-lg">
                    ¡Gracias por suscribirte!
                  </p>
                  <p className="text-neutral-400 text-sm">
                    Revisa tu correo para confirmar la suscripción.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        required
                        className="w-full rounded-xl bg-white/10 border border-white/20 pl-12 pr-4 py-3.5 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-dark text-white px-6 py-3.5 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 active:scale-[0.98] whitespace-nowrap"
                    >
                      Suscribirme
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-neutral-500 text-center sm:text-left">
                    Sin spam. Puedes cancelar en cualquier momento.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

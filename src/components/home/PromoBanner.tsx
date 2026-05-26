'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Gift, ArrowRight, Zap, Clock, Tag } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-16 lg:py-20 bg-neutral-50 dark:bg-dark-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-deep via-dark to-primary-dark" />

          {/* Animated accents */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
          </div>

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 px-8 py-12 lg:px-16 lg:py-14">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 border border-primary/30 px-3 py-1 text-sm font-medium text-primary-light mb-4">
                <Zap className="h-4 w-4" />
                Oferta Especial
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                Envío{' '}
                <span className="text-gradient-primary">GRATIS</span>
              </h2>
              <p className="text-lg text-neutral-300 mb-6 max-w-lg mx-auto lg:mx-0">
                En pedidos mayores a ₡50,000 a cualquier parte de Costa Rica
              </p>

              <Link
                href="/productos"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-dark text-white px-8 py-3.5 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 active:scale-[0.98]"
              >
                Comprar Ahora
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right - countdown-style boxes */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                  <Gift className="h-8 w-8 text-primary-light" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">Envío Gratis</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                  <Clock className="h-8 w-8 text-primary-light" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">24-48 Horas</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                  <Tag className="h-8 w-8 text-primary-light" />
                </div>
                <span className="text-xs text-neutral-400 font-medium">Mejor Precio</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

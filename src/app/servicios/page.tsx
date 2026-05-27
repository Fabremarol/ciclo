'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Wrench,
  Clock,
  ChevronRight,
  Home,
  Phone,
  Calendar,
  Star,
  Shield,
  Award,
} from 'lucide-react';
import { services } from '@/data/mock-data';
import { formatPrice } from '@/lib/utils';

const categoryLabels: Record<string, string> = {
  mantenimiento: 'Mantenimiento',
  reparacion: 'Reparación',
  especializado: 'Especializado',
};

const categoryColors: Record<string, string> = {
  mantenimiento: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  reparacion: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  especializado: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
};

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-dark-deep">
      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-dark border-b border-neutral-200 dark:border-dark-lightest/20">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Home size={14} />
              Inicio
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-800 dark:text-white font-medium">Servicios</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark-deep via-dark to-dark-lightest text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=600&fit=crop"
            alt="Taller de ciclismo"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-deep/90 to-dark-deep/60" />
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
              <Wrench size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary-light">Taller Certificado</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight">
              Servicio Técnico{' '}
              <span className="text-primary">Profesional</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-300 mb-8 leading-relaxed">
              Más de 15 años de experiencia en mantenimiento y reparación de bicicletas.
              Nuestro equipo de mecánicos certificados cuida tu bici como si fuera propia.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Shield size={20} className="text-accent-green" />
                <span className="text-sm">Garantía en servicios</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} className="text-accent-green" />
                <span className="text-sm">Mecánicos certificados</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={20} className="text-accent-green" />
                <span className="text-sm">+2000 bicis atendidas</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 dark:text-white mb-3">
            Nuestros Servicios
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Desde mantenimiento básico hasta servicios especializados, tenemos todo lo que tu bicicleta necesita para rendir al máximo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.filter(s => s.is_active).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              className="group bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop'}
                  alt={service.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[service.category]}`}>
                    {categoryLabels[service.category]}
                  </span>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-800 dark:text-white mb-2 group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
                    <Clock size={16} className="text-primary" />
                    <span>{service.estimated_time}</span>
                  </div>
                  <p className="text-xl font-bold text-primary">
                    {formatPrice(service.price)}
                  </p>
                </div>

                <button className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white font-semibold py-3 rounded-xl transition-all duration-300">
                  <Calendar size={18} />
                  Agendar Cita
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark">
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              ¿Necesitas un servicio especial?
            </h2>
            <p className="text-primary-lightest/80 text-lg mb-8 max-w-2xl mx-auto">
              Si tu bicicleta necesita una atención particular que no encuentras en nuestra lista,
              no dudes en contactarnos. Estamos para ayudarte.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-neutral-100 transition-all shadow-lg"
              >
                <Phone size={20} />
                Contáctanos
              </Link>
              <a
                href="tel:+50622345678"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all"
              >
                +506 2234-5678
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

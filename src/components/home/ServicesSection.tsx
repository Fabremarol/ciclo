'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Wrench, Clock, ArrowRight, Settings, Gauge, Scissors } from 'lucide-react';
import { services } from '@/data/mock-data';
import { formatPrice } from '@/lib/utils';

const serviceIcons: Record<string, React.ElementType> = {
  'srv-1': Wrench,
  'srv-2': Settings,
  'srv-3': Gauge,
  'srv-4': Scissors,
  'srv-5': Wrench,
  'srv-6': Settings,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  return (
    <section className="py-16 lg:py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-3">
            Servicio Técnico Profesional
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-lg mx-auto">
            Más de 10 años de experiencia cuidando tu bicicleta
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service) => {
            const Icon = serviceIcons[service.id] || Wrench;
            return (
              <motion.div
                key={service.id}
                variants={item}
                className="group relative flex flex-col rounded-2xl bg-neutral-50 dark:bg-dark-deep border border-neutral-200 dark:border-dark-light p-6 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed flex-1">
                  {service.short_description}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-dark-light">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-neutral-900 dark:text-white">
                      {formatPrice(service.price)}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-neutral-400">
                      <Clock className="h-3 w-3" />
                      {service.estimated_time}
                    </div>
                  </div>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors group/link"
                  >
                    Agendar Cita
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Bike, Wrench, Shield, Shirt, Cog, Apple } from 'lucide-react';
import { categories } from '@/data/mock-data';

const categoryIcons: Record<string, React.ElementType> = {
  'cat-1': Bike,
  'cat-2': Wrench,
  'cat-3': Shield,
  'cat-4': Shirt,
  'cat-5': Cog,
  'cat-6': Apple,
};

const categoryGradients: Record<string, string> = {
  'cat-1': 'from-primary/20 to-primary-dark/20',
  'cat-2': 'from-amber-500/20 to-orange-500/20',
  'cat-3': 'from-emerald-500/20 to-teal-500/20',
  'cat-4': 'from-purple-500/20 to-pink-500/20',
  'cat-5': 'from-slate-500/20 to-zinc-500/20',
  'cat-6': 'from-lime-500/20 to-green-500/20',
};

const categoryIconColors: Record<string, string> = {
  'cat-1': 'text-primary',
  'cat-2': 'text-amber-500',
  'cat-3': 'text-emerald-500',
  'cat-4': 'text-purple-500',
  'cat-5': 'text-slate-500',
  'cat-6': 'text-lime-600',
};

const productCounts: Record<string, number> = {
  'cat-1': 48,
  'cat-2': 124,
  'cat-3': 89,
  'cat-4': 56,
  'cat-5': 72,
  'cat-6': 34,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function CategoriesSection() {
  return (
    <section className="py-16 lg:py-20 bg-neutral-50 dark:bg-dark-deep">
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
            Explora Nuestras Categorías
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-lg mx-auto">
            Todo lo que necesitas para tu bicicleta en un solo lugar
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {categories.map((category) => {
            const Icon = categoryIcons[category.id] || Bike;
            const gradient = categoryGradients[category.id] || 'from-primary/20 to-primary-dark/20';
            const iconColor = categoryIconColors[category.id] || 'text-primary';
            const count = productCounts[category.id] || 0;

            return (
              <motion.div key={category.id} variants={item}>
                <Link
                  href={`/productos?categoria=${category.slug}`}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-dark border border-neutral-200 dark:border-dark-light hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-7 w-7 ${iconColor}`} />
                  </div>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <span className="text-xs text-neutral-400 dark:text-neutral-500">
                    {count} productos
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

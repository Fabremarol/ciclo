'use client';

import { Truck, ShieldCheck, Award, Headphones } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Envío a Todo CR',
    description: 'Entrega segura a todas las provincias',
  },
  {
    icon: ShieldCheck,
    title: 'Pago Seguro',
    description: 'Transacciones 100% protegidas',
  },
  {
    icon: Award,
    title: 'Garantía',
    description: 'Productos con garantía oficial',
  },
  {
    icon: Headphones,
    title: 'Soporte 24/7',
    description: 'Atención siempre disponible',
  },
];

export default function TrustBar() {
  return (
    <section className="relative z-10 -mt-1 bg-white dark:bg-dark border-b border-neutral-200 dark:border-dark-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-8 lg:py-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-dark-light transition-colors duration-200"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 hidden sm:block">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

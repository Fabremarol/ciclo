'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Home,
  Heart,
  Target,
  Eye,
  Star,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  Award,
  Bike,
  Wrench,
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Diego Pérez',
    role: 'Fundador & Director',
    description: 'Ciclista de ruta con más de 20 años de experiencia en la industria.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Laura Solano',
    role: 'Gerente de Tienda',
    description: 'Apasionada del ciclismo urbano y experta en atención al cliente.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Carlos Mora',
    role: 'Mecánico Jefe',
    description: 'Certificado por Shimano y SRAM. Especialista en bicicletas de ruta.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Andrea Vindas',
    role: 'Bike Fitter',
    description: 'Especialista en biomecánica y ajuste profesional de bicicletas.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Pasión',
    description: 'Amamos el ciclismo y esa pasión se refleja en cada producto y servicio que ofrecemos.',
  },
  {
    icon: Award,
    title: 'Calidad',
    description: 'Solo trabajamos con las mejores marcas y ofrecemos productos de calidad comprobada.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Creemos en construir una comunidad ciclista fuerte y unida en Costa Rica.',
  },
  {
    icon: Wrench,
    title: 'Servicio',
    description: 'Brindamos un servicio técnico de excelencia con mecánicos certificados.',
  },
];

const stats = [
  { value: '15+', label: 'Años de experiencia' },
  { value: '2,000+', label: 'Bicicletas atendidas' },
  { value: '500+', label: 'Clientes felices' },
  { value: '8', label: 'Marcas premium' },
];

export default function NosotrosPage() {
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
            <span className="text-neutral-800 dark:text-white font-medium">Nosotros</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark-deep via-dark to-dark-lightest text-white">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1920&h=700&fit=crop"
            alt="Ciclismo en Costa Rica"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-deep/80 to-dark-deep/90" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
              <Bike size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary-light">Desde 2009</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
              Sobre <span className="text-primary">Pigo Pérez</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
              Somos la tienda de ciclismo más apasionada de Costa Rica. Desde 2009 equipamos
              a ciclistas con los mejores productos y servicios para cada aventura sobre dos ruedas.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <p className="text-3xl lg:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="container mx-auto px-4 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 dark:text-white mb-6">
              Nuestra Historia
            </h2>
            <div className="space-y-4 text-neutral-600 dark:text-neutral-300 leading-relaxed">
              <p>
                Pigo Pérez nació en 2009 como un pequeño taller de bicicletas en San José, fundado por
                Diego Pérez, un ciclista apasionado que soñaba con crear un espacio donde los ciclistas
                costarricenses pudieran encontrar productos de calidad y servicio experto.
              </p>
              <p>
                Lo que comenzó como un taller de 20 metros cuadrados ha crecido hasta convertirse en
                una de las tiendas de ciclismo más reconocidas del país. Hoy contamos con un showroom
                completo, taller certificado y un equipo de profesionales dedicados al ciclismo.
              </p>
              <p>
                Nuestra filosofía es simple: tratar cada bicicleta como si fuera nuestra y cada cliente
                como parte de nuestra familia ciclista. Eso nos ha permitido construir una comunidad
                leal que confía en nosotros para sus aventuras sobre dos ruedas.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&h=600&fit=crop"
                alt="Tienda Pigo Pérez"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-xl">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm text-primary-lightest">Años de pasión</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-white dark:bg-dark border-y border-neutral-200 dark:border-dark-lightest/20">
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 dark:text-white mb-3">
              Nuestros Valores
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
              Los principios que guían todo lo que hacemos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-neutral-50 dark:bg-dark-light border border-neutral-100 dark:border-dark-lightest/10"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 border border-primary/20 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Target size={20} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-neutral-800 dark:text-white">Misión</h3>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Proveer a los ciclistas de Costa Rica con productos de la más alta calidad,
                servicio técnico experto y una experiencia de compra excepcional que inspire
                a más personas a descubrir la libertad del ciclismo.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-accent-green/5 to-accent-green/10 dark:from-accent-green/10 dark:to-accent-green/5 border border-accent-green/20 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent-green/20 flex items-center justify-center">
                  <Eye size={20} className="text-accent-green" />
                </div>
                <h3 className="text-xl font-bold text-neutral-800 dark:text-white">Visión</h3>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Ser la tienda de ciclismo de referencia en Centroamérica, reconocida por
                nuestra excelencia en servicio, innovación y compromiso con la comunidad ciclista
                y el desarrollo del deporte en la región.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 dark:text-white mb-3">
            Nuestro Equipo
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Personas apasionadas que hacen posible la experiencia Pigo Pérez
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-6 text-center hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-1">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-primary mb-3">{member.role}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location & Contact */}
      <section className="bg-white dark:bg-dark border-t border-neutral-200 dark:border-dark-lightest/20">
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-80 lg:h-full min-h-[350px] rounded-2xl overflow-hidden bg-neutral-100 dark:bg-dark-light"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-primary mx-auto mb-3" />
                  <p className="text-neutral-500 dark:text-neutral-400 font-medium">
                    San José, Costa Rica
                  </p>
                  <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-1">
                    Barrio Escalante, 200m norte de la iglesia
                  </p>
                </div>
              </div>
              {/* Decorative grid pattern */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #00B4D8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-neutral-800 dark:text-white mb-6">
                Visítanos
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed">
                Te invitamos a conocer nuestra tienda y taller. Nuestro equipo estará encantado de
                ayudarte a encontrar la bicicleta o el servicio perfecto para ti.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white mb-1">Dirección</h4>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      Barrio Escalante, San José<br />
                      200 metros norte de la Iglesia Santa Teresita<br />
                      San José, Costa Rica
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white mb-1">Teléfono</h4>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      +506 2234-5678<br />
                      +506 8765-4321 (WhatsApp)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white mb-1">Correo</h4>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      info@pigoperez.cr<br />
                      ventas@pigoperez.cr
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-800 dark:text-white mb-1">Horario</h4>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      Lunes a Viernes: 9:00 AM - 6:00 PM<br />
                      Sábados: 9:00 AM - 4:00 PM<br />
                      Domingos: Cerrado
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

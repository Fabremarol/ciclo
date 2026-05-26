'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Bike,
  Mail,
  Phone,
  MapPin,
  Send,
  CreditCard,
  Shield,
  Truck,
  Globe,
  Camera,
  MessageCircle,
  Play,
} from 'lucide-react';

const quickLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Productos', href: '/productos' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Nosotros', href: '/nosotros' },
  { name: 'Blog', href: '/blog' },
];

const customerServiceLinks = [
  { name: 'Centro de Ayuda', href: '/ayuda' },
  { name: 'Política de Devoluciones', href: '/devoluciones' },
  { name: 'Envíos', href: '/envios' },
  { name: 'Términos y Condiciones', href: '/terminos' },
  { name: 'Política de Privacidad', href: '/privacidad' },
  { name: 'Garantías', href: '/garantias' },
];

const socialLinks = [
  { name: 'Facebook', icon: Globe, href: '#' },
  { name: 'Instagram', icon: Camera, href: '#' },
  { name: 'Twitter', icon: MessageCircle, href: '#' },
  { name: 'Youtube', icon: Play, href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-deep text-white">
      {/* Trust badges bar */}
      <div className="border-b border-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Envío a Todo CR</p>
                <p className="text-xs text-neutral-400">
                  Gratis en compras +₡50,000
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Compra Segura</p>
                <p className="text-xs text-neutral-400">
                  Pago encriptado SSL
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-end">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Múltiples Pagos</p>
                <p className="text-xs text-neutral-400">
                  Tarjetas, SINPE, transferencia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: About */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white shadow-md shadow-primary/25 group-hover:shadow-lg group-hover:shadow-primary/35 transition-all duration-300">
                <Bike className="w-5 h-5" />
              </div>
              <div className="flex flex-col -space-y-0.5">
                <span className="text-lg font-bold tracking-tight text-white">
                  Pigo Pérez
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  Cycling Store
                </span>
              </div>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Tu tienda especializada en ciclismo en Costa Rica. Ofrecemos las
              mejores bicicletas, accesorios y servicios técnicos con
              pasión y experiencia desde 2015.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-dark-light text-neutral-400 hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-primary transition-colors duration-200 hover:pl-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Atención al Cliente
            </h3>
            <ul className="space-y-3">
              {customerServiceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-primary transition-colors duration-200 hover:pl-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Newsletter */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Contacto
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-neutral-400">
                  San José, Costa Rica
                  <br />
                  Barrio Escalante, Calle 33
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="tel:+50622345678"
                  className="text-sm text-neutral-400 hover:text-primary transition-colors"
                >
                  +506 2234-5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:info@pigoperez.cr"
                  className="text-sm text-neutral-400 hover:text-primary transition-colors"
                >
                  info@pigoperez.cr
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <h4 className="text-sm font-semibold text-white mb-3">
              Newsletter
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              Recíbí ofertas exclusivas y novedades.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="flex-1 min-w-0 px-3 py-2.5 text-sm bg-dark-light border border-dark-lightest/30 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                required
              />
              <button
                type="submit"
                className="flex items-center justify-center px-3.5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 shrink-0"
                aria-label="Suscribirse"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-accent-green mt-2 animate-fadeIn">
                ¡Gracias por suscribirte!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Payment methods + Copyright */}
      <div className="border-t border-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-neutral-500 text-center sm:text-left">
              &copy; {currentYear} Pigo Pérez. Todos los derechos
              reservados. Hecho con pasión en Costa Rica.
            </p>

            {/* Payment methods placeholder */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-500 mr-1">Pagos:</span>
              {['Visa', 'MC', 'AMEX', 'SINPE'].map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-dark-light text-neutral-400 rounded border border-dark-lightest/20"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

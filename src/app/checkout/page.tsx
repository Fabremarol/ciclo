'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  MapPin,
  CreditCard,
  CheckCircle,
  ChevronRight,
  Home,
  Lock,
  Truck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice, PROVINCES_CR, generateOrderNumber } from '@/lib/utils';

const steps = [
  { id: 1, label: 'Información', icon: User },
  { id: 2, label: 'Envío', icon: Truck },
  { id: 3, label: 'Pago', icon: CreditCard },
  { id: 4, label: 'Confirmación', icon: CheckCircle },
];

export default function CheckoutPage() {
  const { items, getSubtotal, getTax, clearCart } = useCartStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    province: '',
    canton: '',
    district: '',
    address: '',
    postalCode: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  });

  const subtotal = getSubtotal();
  const tax = getTax();
  const shippingCost = subtotal >= 50000 ? 0 : 3500;
  const total = subtotal + tax + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderNumber = generateOrderNumber();
    setOrderNumber(newOrderNumber);
    setShowSuccess(true);
    clearCart();
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-dark-deep flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-800 dark:text-white mb-2">
            Tu carrito está vacío
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 mb-6">
            Agrega productos antes de proceder al checkout.
          </p>
          <Link
            href="/productos"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            Ver Productos
          </Link>
        </motion.div>
      </div>
    );
  }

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
            <Link href="/carrito" className="hover:text-primary transition-colors">
              Carrito
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-800 dark:text-white font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="bg-white dark:bg-dark border-b border-neutral-200 dark:border-dark-lightest/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-2 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              return (
                <div key={step.id} className="flex items-center gap-2 lg:gap-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-primary text-white shadow-lg shadow-primary/30'
                          : isCompleted
                          ? 'bg-accent-green text-white'
                          : 'bg-neutral-100 dark:bg-dark-light text-neutral-400'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle size={18} />
                      ) : (
                        <Icon size={18} />
                      )}
                    </div>
                    <span
                      className={`hidden sm:inline text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-primary'
                          : isCompleted
                          ? 'text-accent-green'
                          : 'text-neutral-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 lg:w-16 h-0.5 rounded ${
                        isCompleted ? 'bg-accent-green' : 'bg-neutral-200 dark:bg-dark-lightest/30'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Customer Information */}
              <div className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User size={20} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-neutral-800 dark:text-white">
                      Información Personal
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      Datos de contacto para tu pedido
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Juan Pérez García"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="juan@ejemplo.com"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+506 8888-8888"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-neutral-800 dark:text-white">
                      Dirección de Envío
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      Dirección donde recibirás tu pedido
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Provincia *
                    </label>
                    <select
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    >
                      <option value="">Seleccionar provincia</option>
                      {PROVINCES_CR.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Cantón *
                    </label>
                    <input
                      type="text"
                      name="canton"
                      value={formData.canton}
                      onChange={handleInputChange}
                      required
                      placeholder="Central"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Distrito *
                    </label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      required
                      placeholder="Catedral"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Código Postal
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      placeholder="10101"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Dirección exacta *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="100m norte del parque central, casa blanca portón negro"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <CreditCard size={20} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-neutral-800 dark:text-white">
                      Método de Pago
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      Información de tu tarjeta
                    </p>
                  </div>
                </div>

                {/* Card Visual */}
                <div className="relative w-full max-w-sm mx-auto mb-6 aspect-[1.6/1] rounded-2xl bg-gradient-to-br from-dark-deep via-dark to-dark-lightest p-6 text-white shadow-xl">
                  <div className="absolute top-6 right-6">
                    <div className="flex gap-1">
                      <div className="w-8 h-8 rounded-full bg-red-500/80" />
                      <div className="w-8 h-8 rounded-full bg-yellow-500/80 -ml-3" />
                    </div>
                  </div>
                  <div className="absolute bottom-16 left-6 right-6">
                    <p className="text-lg tracking-[0.25em] font-mono">
                      {formData.cardNumber || '•••• •••• •••• ••••'}
                    </p>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between">
                    <div>
                      <p className="text-[10px] uppercase text-neutral-400">Titular</p>
                      <p className="text-sm font-medium">{formData.cardName || 'NOMBRE COMPLETO'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-neutral-400">Vence</p>
                      <p className="text-sm font-medium">{formData.cardExpiry || 'MM/AA'}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Nombre en la tarjeta *
                    </label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                      placeholder="JUAN PEREZ"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Número de tarjeta *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      Fecha de vencimiento *
                    </label>
                    <input
                      type="text"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      required
                      placeholder="MM/AA"
                      maxLength={5}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      CVC *
                    </label>
                    <input
                      type="text"
                      name="cardCVC"
                      value={formData.cardCVC}
                      onChange={handleInputChange}
                      required
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 text-sm text-neutral-500 dark:text-neutral-400">
                  <Lock size={14} />
                  <span>Tu información de pago está protegida con encriptación SSL</span>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25 text-lg"
              >
                <Lock size={20} />
                Confirmar Pedido - {formatPrice(total)}
              </button>
            </form>
          </motion.div>

          {/* Order Summary Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-neutral-800 dark:text-white mb-4">
                Tu Pedido ({items.length} {items.length === 1 ? 'producto' : 'productos'})
              </h2>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-neutral-100 dark:bg-dark-light shrink-0">
                      <Image
                        src={item.product.thumbnail}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-800 dark:text-white truncate">
                        {item.product.name}
                      </p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-dark-lightest/10 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Subtotal</span>
                  <span className="text-neutral-800 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">IVA (13%)</span>
                  <span className="text-neutral-800 dark:text-white">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Envío</span>
                  <span className={shippingCost === 0 ? 'text-accent-green font-medium' : 'text-neutral-800 dark:text-white'}>
                    {shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-100 dark:border-dark-lightest/10">
                  <span className="font-bold text-neutral-800 dark:text-white">Total</span>
                  <span className="font-bold text-lg text-primary">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-dark rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
            >
              <button
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600"
              >
                <X size={20} />
              </button>
              <div className="w-20 h-20 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={44} className="text-accent-green" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-2">
                Pedido Confirmado
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 mb-4">
                Gracias por tu compra. Tu pedido ha sido procesado exitosamente.
              </p>
              <div className="bg-neutral-50 dark:bg-dark-light rounded-xl p-4 mb-6">
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Número de orden</p>
                <p className="text-xl font-bold text-primary font-mono">{orderNumber}</p>
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
                Recibirás un correo de confirmación con los detalles de tu pedido y la información de seguimiento.
              </p>
              <div className="space-y-3">
                <Link
                  href="/"
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl transition-all"
                >
                  Volver al Inicio
                </Link>
                <Link
                  href="/productos"
                  className="w-full flex items-center justify-center gap-2 border border-neutral-200 dark:border-dark-lightest/30 text-neutral-700 dark:text-neutral-300 font-medium py-3 rounded-xl transition-all hover:bg-neutral-50 dark:hover:bg-dark-light"
                >
                  Seguir Comprando
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

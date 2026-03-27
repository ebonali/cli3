'use client'

import { Truck, Home, Package, Sofa, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from './scroll-reveal'

export default function Services() {
  const services = [
    {
      icon: <Truck className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Local Moving',
      description: 'Fast moves in your local area with care.',
      color: 'bg-accent-blue/15 text-accent-blue',
    },
    {
      icon: <Home className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Residential Moving',
      description: 'Safe, reliable, and stress-free moves.',
      color: 'bg-primary/15 text-primary',
    },
    {
      icon: <Package className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Packing & Unpacking',
      description: 'Careful packing and unpacking services.',
      color: 'bg-green-500/15 text-green-600',
    },
    {
      icon: <Sofa className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Furniture Moving',
      description: 'We move all types of furniture safely.',
      color: 'bg-purple-500/15 text-purple-600',
    },
    {
      icon: <Clock className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Last-Minute Moves',
      description: 'Same-day moving when you need it.',
      color: 'bg-orange-500/15 text-orange-600',
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} direction="up" delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group h-full bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className={`inline-flex items-center justify-center p-4 rounded-2xl mb-6 transition-transform duration-500 group-hover:scale-110 ${service.color}`}>
                  {service.icon}
                </div>

                <h3 className="text-[15px] md:text-lg font-black text-gray-900 mb-2 group-hover:text-primary transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-[12px] md:text-sm text-gray-500 font-medium leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

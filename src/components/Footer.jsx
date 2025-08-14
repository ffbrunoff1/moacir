import React from 'react'
import { motion } from 'framer-motion'
import { Heart, MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const footerLinks = {
    navegacao: [
      { label: 'Início', section: 'hero' },
      { label: 'Sobre Nós', section: 'about' },
      { label: 'Serviços', section: 'services' },
      { label: 'Contato', section: 'contact' }
    ],
    servicos: [
      'Cardiologia',
      'Neurologia', 
      'Oftalmologia',
      'Ortopedia',
      'Pediatria',
      'Clínica Geral'
    ],
    convenios: [
      'Unimed',
      'Bradesco Saúde',
      'SulAmérica',
      'Amil',
      'Prevent Senior',
      'Particular'
    ]
  }

  const contactInfo = [
    { icon: MapPin, text: 'Av. Principal, 123 - Centro, São Paulo, SP' },
    { icon: Phone, text: '(11) 3333-4444' },
    { icon: Mail, text: 'contato@clinicamoacir.com.br' },
    { icon: Clock, text: 'Seg-Sex: 7h às 19h | Sáb: 8h às 14h' }
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ]

  return (
    <footer className="bg-gradient-to-br from-secondary-800 to-secondary-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-display text-white">
                  Clínica
                </span>
                <span className="text-xl font-bold font-display gradient-text bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                  Moacir
                </span>
              </div>
            </div>

            <p className="text-secondary-300 mb-6 leading-relaxed">
              Há mais de 15 anos cuidando da sua saúde com excelência, humanização e tecnologia de ponta. 
              Sua família merece o melhor cuidado médico.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-secondary-700 hover:bg-gradient-to-r hover:from-primary-500 hover:to-accent-500 rounded-lg flex items-center justify-center transition-all duration-300"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white">Navegação</h4>
            <ul className="space-y-3">
              {footerLinks.navegacao.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.section)}
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white">Especialidades</h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((service, index) => (
                <li key={index}>
                  <span className="text-secondary-300 hover:text-primary-400 transition-colors duration-300 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white">Contato</h4>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 mt-1 text-primary-400 flex-shrink-0">
                      <IconComponent className="w-full h-full" />
                    </div>
                    <span className="text-secondary-300 text-sm leading-relaxed">
                      {info.text}
                    </span>
                  </li>
                )
              })}
            </ul>

            {/* Emergency Contact */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-6 bg-gradient-to-r from-red-600 to-red-700 rounded-lg p-4"
            >
              <h5 className="font-bold text-white mb-2">Emergência 24h</h5>
              <p className="text-red-100 font-semibold">(11) 99999-9999</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Convenios Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-secondary-700"
        >
          <h4 className="text-xl font-bold mb-6 text-white text-center">Convênios Aceitos</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {footerLinks.convenios.map((convenio, index) => (
              <div
                key={index}
                className="bg-secondary-700 rounded-lg p-3 text-center hover:bg-secondary-600 transition-colors duration-300"
              >
                <span className="text-secondary-200 text-sm font-medium">{convenio}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-700 bg-secondary-900">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-secondary-400 text-sm text-center md:text-left">
              <p>© {new Date().getFullYear()} Clínica Moacir. Todos os direitos reservados.</p>
              <p className="mt-1">
                Criado com{' '}
                <motion.a
                  href="https://papum.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="text-primary-400 hover:text-primary-300 font-medium underline"
                >
                  Papum
                </motion.a>
              </p>
            </div>

            <div className="flex items-center space-x-6">
              {/* Back to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
                aria-label="Voltar ao topo"
              >
                <ArrowUp className="w-5 h-5 text-white group-hover:animate-bounce" />
              </motion.button>

              {/* Additional Links */}
              <div className="hidden md:flex items-center space-x-4 text-sm text-secondary-400">
                <a href="#" className="hover:text-primary-400 transition-colors duration-300">
                  Política de Privacidade
                </a>
                <span>•</span>
                <a href="#" className="hover:text-primary-400 transition-colors duration-300">
                  Termos de Uso
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
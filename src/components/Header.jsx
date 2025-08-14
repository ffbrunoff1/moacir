import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Heart, Phone, MapPin } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const menuItems = [
    { label: 'Início', section: 'hero' },
    { label: 'Sobre', section: 'about' },
    { label: 'Serviços', section: 'services' },
    { label: 'Contato', section: 'contact' }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-effect shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className={`p-2 rounded-xl ${isScrolled ? 'bg-primary-600' : 'bg-white shadow-lg'} transition-all duration-300`}>
              <Heart className={`w-8 h-8 ${isScrolled ? 'text-white' : 'text-primary-600'}`} />
            </div>
            <div className="flex flex-col">
              <span className={`text-2xl font-bold font-display ${isScrolled ? 'text-secondary-800' : 'text-white text-shadow-lg'}`}>
                Clínica
              </span>
              <span className={`text-xl font-bold font-display gradient-text ${!isScrolled && 'text-white text-shadow-lg'}`}>
                Moacir
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <motion.button
                key={item.section}
                whileHover={{ scale: 1.05 }}
                onClick={() => scrollToSection(item.section)}
                className={`font-medium transition-colors duration-300 ${
                  isScrolled 
                    ? 'text-secondary-700 hover:text-primary-600' 
                    : 'text-white hover:text-primary-200 text-shadow'
                }`}
              >
                {item.label}
              </motion.button>
            ))}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="btn-primary"
            >
              Agendar Consulta
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled 
                ? 'text-secondary-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/20'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="py-4 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() => scrollToSection(item.section)}
                  className="block w-full text-left px-4 py-3 text-secondary-700 hover:bg-gray-50 hover:text-primary-600 font-medium transition-colors duration-300"
                >
                  {item.label}
                </button>
              ))}
              <div className="px-4 pt-2">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full btn-primary"
                >
                  Agendar Consulta
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Top Info Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isScrolled ? 0 : 1, y: isScrolled ? -20 : 0 }}
        className="bg-primary-600 text-white py-2 px-4"
      >
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between text-sm space-y-1 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>Emergência 24h: (11) 99999-9999</span>
              </div>
              <div className="hidden sm:flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Av. Principal, 123 - São Paulo</span>
              </div>
            </div>
            <div className="text-primary-100">
              Cuidando da sua saúde com excelência
            </div>
          </div>
        </div>
      </motion.div>
    </motion.header>
  )
}
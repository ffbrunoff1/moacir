import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Brain, Eye, Bone, Baby, Activity, Stethoscope, Clock, CheckCircle, ArrowRight, Phone, Calendar } from 'lucide-react'

export default function Services() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: Heart,
      title: 'Cardiologia',
      description: 'Cuidados especializados para o coração e sistema cardiovascular',
      details: 'Exames completos, diagnósticos precisos e tratamentos modernos para doenças cardíacas.',
      features: ['Eletrocardiograma', 'Ecocardiograma', 'Teste Ergométrico', 'Holter 24h'],
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Brain,
      title: 'Neurologia',
      description: 'Diagnóstico e tratamento de distúrbios do sistema nervoso',
      details: 'Especialistas em doenças neurológicas com tecnologia avançada de diagnóstico.',
      features: ['Eletroencefalograma', 'Ressonância Magnética', 'Doppler Transcraniano', 'Avaliação Neurológica'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Eye,
      title: 'Oftalmologia',
      description: 'Cuidados completos para a saúde dos seus olhos',
      details: 'Exames preventivos e tratamentos especializados para preservar sua visão.',
      features: ['Exame de Vista', 'Cirurgia de Catarata', 'Tratamento de Glaucoma', 'Retinografia'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Bone,
      title: 'Ortopedia',
      description: 'Tratamento especializado para ossos, músculos e articulações',
      details: 'Reabilitação e cirurgias ortopédicas com técnicas minimamente invasivas.',
      features: ['Raio-X Digital', 'Artroscopia', 'Fisioterapia', 'Cirurgia Ortopédica'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Baby,
      title: 'Pediatria',
      description: 'Cuidados especializados para bebês, crianças e adolescentes',
      details: 'Acompanhamento médico completo desde o nascimento até a adolescência.',
      features: ['Puericultura', 'Vacinação', 'Emergência Pediátrica', 'Orientação Nutricional'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Activity,
      title: 'Clínica Geral',
      description: 'Atendimento médico abrangente para toda a família',
      details: 'Consultas preventivas, diagnósticos e acompanhamento de saúde geral.',
      features: ['Check-up Completo', 'Exames Laboratoriais', 'Medicina Preventiva', 'Orientação de Saúde'],
      color: 'from-teal-500 to-blue-500'
    }
  ]

  const convenios = [
    'Unimed', 'Bradesco Saúde', 'SulAmérica', 'Amil', 'Golden Cross', 
    'Prevent Senior', 'NotreDame Intermédica', 'Particular'
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-primary-100 text-primary-600 rounded-full px-6 py-2 mb-6">
            <Stethoscope className="w-4 h-4 mr-2" />
            <span className="font-medium">Nossos Serviços</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-secondary-800 mb-6">
            Especialidades médicas
            <br />
            <span className="gradient-text">para toda família</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Oferecemos uma ampla gama de especialidades médicas com profissionais altamente qualificados 
            e equipamentos de última geração para cuidar da sua saúde.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setActiveService(index)}
                className={`card p-8 cursor-pointer transition-all duration-300 ${
                  activeService === index ? 'ring-2 ring-primary-500 shadow-2xl' : ''
                }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-800 mb-4">{service.title}</h3>
                <p className="text-secondary-600 mb-6">{service.description}</p>
                
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-accent-600" />
                      <span className="text-sm text-secondary-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToContact}
                  className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
                >
                  Agendar Consulta
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            )
          })}
        </div>

        {/* Active Service Detail */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12 mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                {React.createElement(services[activeService].icon, {
                  className: "w-12 h-12 text-primary-600 mr-4"
                })}
                <h3 className="text-3xl font-bold text-secondary-800">
                  {services[activeService].title}
                </h3>
              </div>
              <p className="text-lg text-secondary-700 mb-6">
                {services[activeService].details}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {services[activeService].features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent-600" />
                    <span className="text-secondary-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className={`w-40 h-40 bg-gradient-to-r ${services[activeService].color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl`}>
                {React.createElement(services[activeService].icon, {
                  className: "w-20 h-20 text-white"
                })}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="btn-primary"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agendar {services[activeService].title}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Emergency Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 md:p-12 text-white mb-20"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Clock className="w-8 h-8 mr-3" />
                <h3 className="text-3xl font-bold">Emergência 24 Horas</h3>
              </div>
              <p className="text-xl text-red-100 mb-6">
                Estamos sempre prontos para atender suas emergências médicas. 
                Nossa equipe especializada está disponível 24 horas por dia, 7 dias por semana.
              </p>
              <ul className="space-y-2 text-red-100">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Pronto-atendimento médico</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Ambulância disponível</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Equipe médica especializada</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-4">24h</div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-red-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center mx-auto"
              >
                <Phone className="w-5 h-5 mr-2" />
                Ligar Emergência
              </motion.button>
              <p className="mt-4 text-red-200">(11) 99999-9999</p>
            </div>
          </div>
        </motion.div>

        {/* Convenios Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-secondary-800 mb-8">
            Convênios Aceitos
          </h3>
          <p className="text-lg text-secondary-600 mb-12 max-w-2xl mx-auto">
            Trabalhamos com os principais convênios médicos do mercado e também atendemos particular 
            com condições especiais de pagamento.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {convenios.map((convenio, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-lg font-semibold text-secondary-800">{convenio}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-12"
          >
            <p className="text-secondary-600 mb-6">
              Não encontrou seu convênio? Entre em contato conosco!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="btn-secondary"
            >
              Consultar Convênio
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
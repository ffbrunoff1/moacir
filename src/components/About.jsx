import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Award, Users, Clock, Shield, Target, CheckCircle, Stethoscope } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Humanização',
      description: 'Tratamos cada paciente com carinho, respeito e dedicação personalizada.'
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Comprometidos com a mais alta qualidade em todos os nossos serviços médicos.'
    },
    {
      icon: Shield,
      title: 'Confiança',
      description: 'Construímos relacionamentos duradouros baseados na transparência e credibilidade.'
    },
    {
      icon: Target,
      title: 'Precisão',
      description: 'Diagnósticos precisos com tecnologia de ponta e experiência profissional.'
    }
  ]

  const achievements = [
    { number: '15+', label: 'Anos de Experiência' },
    { number: '10.000+', label: 'Pacientes Atendidos' },
    { number: '95%', label: 'Taxa de Satisfação' },
    { number: '24h', label: 'Emergência Disponível' }
  ]

  const differentials = [
    'Equipe médica altamente qualificada e especializada',
    'Tecnologia de última geração em equipamentos médicos',
    'Atendimento personalizado e humanizado',
    'Ampla rede de convênios e facilidades de pagamento',
    'Localização privilegiada com fácil acesso',
    'Protocolos rigorosos de segurança e higiene'
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            <span className="font-medium">Sobre a Clínica Moacir</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-secondary-800 mb-6">
            Cuidando da sua saúde
            <br />
            <span className="gradient-text">há mais de 15 anos</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Na Clínica Moacir, combinamos experiência médica, tecnologia avançada e atendimento humanizado 
            para oferecer o melhor cuidado à sua saúde e de sua família.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-secondary-800 mb-4">
                Nossa Missão e Compromisso
              </h3>
              <p className="text-lg text-secondary-600 mb-6">
                Fundada com o propósito de democratizar o acesso à medicina de qualidade, 
                a Clínica Moacir se estabeleceu como referência em cuidado médico humanizado 
                e tecnologia de ponta.
              </p>
              <p className="text-lg text-secondary-600 mb-8">
                Nossa equipe multidisciplinar trabalha de forma integrada para oferecer 
                diagnósticos precisos, tratamentos eficazes e acompanhamento contínuo, 
                sempre priorizando o bem-estar e a dignidade de cada paciente.
              </p>
            </div>

            {/* Differentials */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-secondary-800 mb-4">Nossos Diferenciais:</h4>
              {differentials.map((differential, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent-600 mt-1 flex-shrink-0" />
                  <span className="text-secondary-700">{differential}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Stats Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full transform translate-x-16 -translate-y-16 opacity-10"></div>
              
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-secondary-800 mb-2">Números que Falam</h4>
                  <p className="text-secondary-600">Resultados que comprovam nossa excelência</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="text-center p-4 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl"
                    >
                      <div className="text-3xl font-bold gradient-text mb-2">{achievement.number}</div>
                      <div className="text-sm text-secondary-600 font-medium">{achievement.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-accent-500 text-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8" />
                <div>
                  <div className="font-bold">Certificação</div>
                  <div className="text-sm opacity-90">Qualidade Premium</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
            Nossos Valores e Princípios
          </h3>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Os pilares que norteiam nossa atuação e garantem a excelência no atendimento
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="card p-8 text-center group hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-secondary-800 mb-4">{value.title}</h4>
                <p className="text-secondary-600">{value.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto para cuidar da sua saúde?
            </h3>
            <p className="text-xl mb-8 text-primary-100">
              Agende sua consulta e experimente o cuidado médico de excelência que você merece.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-white text-primary-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Agendar Consulta Agora
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
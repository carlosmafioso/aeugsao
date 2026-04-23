'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  HelpCircle,
  ArrowRight,
  Globe
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const contactInfo = [
  {
    title: 'Email Geral',
    value: 'apoio@portalacademico.pt',
    desc: 'Para questões gerais e suporte técnico.',
    icon: Mail,
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Telefone',
    value: '+351 210 000 000',
    desc: 'Disponível de Segunda a Sexta, 09:00 - 18:00.',
    icon: Phone,
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'Localização',
    value: 'Campus Universitário, Edifício Central',
    desc: 'Visita-nos pessoalmente no nosso balcão de atendimento.',
    icon: MapPin,
    color: 'bg-amber-50 text-amber-600'
  }
];

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 via-white to-white opacity-70"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-jakarta font-extrabold text-slate-900 leading-tight mb-4 sm:mb-6">
                Estamos aqui para <span className="text-brand-primary">ouvir</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600">
                Tens alguma dúvida, sugestão ou precisas de ajuda? A nossa equipa está pronta para te apoiar em qualquer momento.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
            {contactInfo.map((info, idx) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 md:p-8 rounded-[2rem] sm:rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${info.color}`}>
                  <info.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{info.title}</h3>
                <p className="text-brand-primary font-bold mb-4">{info.value}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{info.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 sm:p-10 lg:p-16 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100"
            >
              <h2 className="text-3xl font-jakarta font-bold text-slate-900 mb-8">Envia uma Mensagem</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Nome Completo</label>
                    <input
                      type="text"
                      placeholder="Ex: João Silva"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Académico</label>
                    <input
                      type="email"
                      placeholder="Ex: joao@universidade.pt"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Assunto</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all appearance-none">
                    <option>Suporte Técnico</option>
                    <option>Questões Académicas</option>
                    <option>Sugestões</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Mensagem</label>
                  <textarea
                    rows={5}
                    placeholder="Como podemos ajudar?"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white px-8 py-5 rounded-2xl font-bold hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center space-x-2">
                  <span>Enviar Mensagem</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>

            {/* Map & FAQ */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative aspect-square sm:aspect-video rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100"
              >
                {/* Placeholder for Map */}
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-brand-primary mx-auto mb-4" />
                    <p className="font-bold text-slate-600">Mapa Interativo do Campus</p>
                    <p className="text-sm text-slate-500 mt-2">Av. da Liberdade, Campus Central</p>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-8">
                <h3 className="text-2xl font-jakarta font-bold text-slate-900">Perguntas Frequentes</h3>
                <div className="space-y-4">
                  {[
                    { q: 'Como posso recuperar a minha palavra-passe?', a: 'Podes recuperar a tua palavra-passe através do link &quot;Esqueci-me da senha&quot; na página de login.' },
                    { q: 'Onde posso encontrar o meu horário?', a: 'O teu horário está disponível na secção &quot;Académico&quot; do teu perfil pessoal.' },
                    { q: 'A Lucy AI é gratuita?', a: 'Sim, a Lucy AI é um serviço gratuito incluído em todas as contas do Portal Académico.' }
                  ].map((faq, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all">
                      <h4 className="font-bold text-slate-900 mb-2 flex items-center space-x-2">
                        <HelpCircle className="w-5 h-5 text-brand-primary" />
                        <span>{faq.q}</span>
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
                <button className="flex items-center space-x-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors">
                  <span>Ver Todas as FAQs</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

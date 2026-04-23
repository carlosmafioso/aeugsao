'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  MessageSquare, 
  Clock, 
  Calendar, 
  HelpCircle, 
  ArrowRight,
  Send,
  User,
  Bot
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const features = [
  {
    title: 'Orientação Académica',
    description: 'Dúvidas sobre cursos, cadeiras ou pré-requisitos? A Lucy tem as respostas.',
    icon: MessageSquare,
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Disponibilidade 24/7',
    description: 'Não importa a hora, a Lucy está sempre pronta para te ajudar com qualquer questão.',
    icon: Clock,
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'Eventos e Campus',
    description: 'Queres saber o que está a acontecer no campus? Pergunta à Lucy sobre os próximos eventos.',
    icon: Calendar,
    color: 'bg-amber-50 text-amber-600'
  },
  {
    title: 'Ajuda Administrativa',
    description: 'Processos burocráticos simplificados. Sabe como tratar de documentos num instante.',
    icon: HelpCircle,
    color: 'bg-emerald-50 text-emerald-600'
  }
];

const testimonials = [
  {
    name: 'Ana Silva',
    role: 'Estudante de Engenharia',
    text: 'A Lucy ajudou-me a perceber todo o processo de inscrição em apenas 2 minutos. Incrível!',
    avatar: 'https://picsum.photos/seed/ana/100/100'
  },
  {
    name: 'João Pereira',
    role: 'Estudante de Gestão',
    text: 'Ter uma assistente que conhece todos os cantos do campus facilita imenso a vida.',
    avatar: 'https://picsum.photos/seed/joao/100/100'
  }
];

export default function LucyPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-28 overflow-hidden min-h-[100dvh] md:min-h-[85vh] flex items-center bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="max-w-xl lg:max-w-2xl text-left -translate-y-3 lg:-translate-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <span className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-brand-primary/10 text-brand-primary text-xs md:text-sm font-bold mb-6 shadow-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>Conheça a Lucy</span>
                </span>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jakarta font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-4 sm:mb-6 drop-shadow-md">
                  A Tua Nova <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-blue-600 drop-shadow-sm">Assistente</span> <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF9D2E] to-[#E8780C] drop-shadow-sm">Inteligente</span> Académica
                </h1>
                
                <p className="text-sm sm:text-base md:text-lg text-slate-800 font-medium leading-relaxed mb-8 sm:mb-10 max-w-lg drop-shadow-md">
                  A Lucy é a inteligência artificial do Portal Académico, desenhada para tornar a tua jornada universitária mais simples, rápida e eficiente.
                </p>
                
                <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <button className="w-full sm:w-auto bg-brand-primary text-white px-6 py-3 rounded-xl text-base font-bold hover:bg-brand-secondary hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-brand-primary/25 flex items-center justify-center space-x-2">
                    <span>Começar Conversa</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <div className="flex items-center space-x-2 text-slate-500 font-medium px-4 py-3">
                    <Clock className="w-5 h-5" />
                    <span>Resposta em segundos</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative w-fit ml-auto rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-[#E18D1C]"
            >
              <img 
                src="/lucy-fixed.png" 
                alt="Lucy Assistant" 
                className="w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[450px] h-auto block"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 md:p-8 rounded-[2rem] sm:rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to talk to Lucy */}
      <section className="py-16 md:py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-secondary rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-jakarta font-bold mb-6 sm:mb-8 leading-tight">Como falar com a Lucy?</h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Acede ao Portal', desc: 'Entra na tua conta do Portal Académico através de qualquer dispositivo.' },
                  { step: '02', title: 'Clica no Ícone', desc: 'Encontra o ícone da Lucy no canto inferior direito de qualquer página.' },
                  { step: '03', title: 'Pergunta Livremente', desc: 'Escreve a tua dúvida como se estivesses a falar com um colega.' }
                ].map((item) => (
                  <div key={item.step} className="flex items-start space-x-6">
                    <div className="text-4xl font-jakarta font-black text-white/20 leading-none">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-6 font-mono text-sm md:text-base">
                  <div className="flex space-x-3">
                    <span className="text-brand-secondary">Estudante:</span>
                    <span className="text-slate-300">&quot;Lucy, onde fica a sala 2.4 do Edifício B?&quot;</span>
                  </div>
                  <div className="flex space-x-3">
                    <span className="text-brand-accent">Lucy:</span>
                    <span className="text-slate-300">&quot;A sala 2.4 fica no 2º andar do Edifício B. Ao entrares, sobe as escadas à direita e segue o corredor até ao fim. Queres que te mostre o mapa?&quot;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      
      {/* Criador Section */}
      <section className="py-24 md:py-40 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Slot on the Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-fit mr-auto rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-[#E18D1C] order-2 lg:order-1"
            >
              <img 
                src="/criador.png" 
                alt="Criador da Lucy" 
                className="w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[450px] h-auto block"
              />
            </motion.div>

            {/* Text on the Right */}
            <div className="text-left order-1 lg:order-2">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm mb-6">
                A Equipa
              </span>
              <h2 className="text-3xl md:text-5xl font-jakarta font-bold mb-6 text-slate-900">Criador</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A Lucy foi concebida por estudantes para estudantes. O nosso objetivo foi criar uma ponte entre a complexidade do portal académico e a simplicidade de uma conversa natural, garantindo que nenhum aluno se sinta perdido no campus.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-3 bg-white rounded-xl shadow-sm border border-slate-100 font-bold text-slate-700">
                  Inovação Digital
                </div>
                <div className="px-6 py-3 bg-white rounded-xl shadow-sm border border-slate-100 font-bold text-slate-700">
                  Foco no Aluno
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-brand-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-jakarta font-bold mb-6 sm:mb-8">Experimenta a Lucy hoje mesmo</h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-10 sm:mb-12">
            Descobre como a inteligência artificial pode transformar a tua rotina académica.
          </p>
          <button className="w-full sm:w-auto bg-white text-brand-primary px-10 py-4 rounded-2xl text-lg font-bold hover:bg-blue-50 transition-all shadow-xl">
            Abrir Chat Agora
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

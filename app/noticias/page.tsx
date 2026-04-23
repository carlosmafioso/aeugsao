'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Tag, 
  ChevronRight, 
  Search,
  Filter,
  Mail,
  ArrowRight
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const featuredEvent = {
  title: 'Gala Estudantil 2024: Uma Noite de Estrelas',
  date: '15 de Maio, 2024',
  location: 'Auditório Principal',
  time: '20:00 - 02:00',
  image: 'https://picsum.photos/seed/gala/1200/600',
  desc: 'A maior festa académica do ano está de volta. Uma noite dedicada a celebrar o talento, a amizade e as conquistas de todos os estudantes.'
};

const news = [
  {
    id: 1,
    title: 'Novas Bolsas de Mérito para Investigação Científica',
    category: 'Académico',
    date: '28 Março, 2024',
    image: 'https://picsum.photos/seed/scholarship/600/400',
    desc: 'O conselho diretivo anunciou hoje a abertura de 50 novas bolsas de mérito para projetos de investigação.'
  },
  {
    id: 2,
    title: 'Semana da Carreira: Conecta-te com o Mercado de Trabalho',
    category: 'Eventos',
    date: '26 Março, 2024',
    image: 'https://picsum.photos/seed/career/600/400',
    desc: 'Mais de 30 empresas estarão presentes no campus para recrutar novos talentos e oferecer estágios.'
  },
  {
    id: 3,
    title: 'Campeonato Universitário de Futsal: Inscrições Abertas',
    category: 'Desporto',
    date: '25 Março, 2024',
    image: 'https://picsum.photos/seed/futsal/600/400',
    desc: 'Prepara a tua equipa e participa no maior torneio desportivo do campus. Prémios incríveis para os vencedores.'
  },
  {
    id: 4,
    title: 'Renovação da Biblioteca Central: Mais Espaço para Estudo',
    category: 'Campus',
    date: '24 Março, 2024',
    image: 'https://picsum.photos/seed/library/600/400',
    desc: 'A biblioteca central passará por obras de melhoria para oferecer mais 200 lugares de estudo e novas tecnologias.'
  }
];

export default function NewsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[65vh] bg-[#f89823]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-jakarta font-extrabold mb-6 sm:mb-8 text-blue-950 drop-shadow-sm">
                Notícias
              </h1>
              <p className="text-lg sm:text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-sm">
                Fica a par de todos os eventos, notícias e atividades que tornam a nossa vida académica vibrante.
              </p>
            </motion.div>
          </div>

          {/* Featured Event Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-white rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden bg-slate-200/50">
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 rounded-full bg-brand-primary text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                    Destaque
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-8 lg:p-16 flex flex-col justify-center">
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center space-x-2 text-slate-500 font-medium">
                    <Calendar className="w-5 h-5 text-brand-primary" />
                    <span>{featuredEvent.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500 font-medium">
                    <MapPin className="w-5 h-5 text-brand-primary" />
                    <span>{featuredEvent.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500 font-medium">
                    <Clock className="w-5 h-5 text-brand-primary" />
                    <span>{featuredEvent.time}</span>
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-jakarta font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">
                  {featuredEvent.title}
                </h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                  {featuredEvent.desc}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="w-full sm:w-auto bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20">
                    Reservar Bilhete
                  </button>
                  <button className="w-full sm:w-auto bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-all">
                    Saber Mais
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-6 md:space-y-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-jakarta font-bold text-slate-900">Últimas Notícias</h2>
            <div className="flex items-center space-x-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Pesquisar notícias..."
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:bg-white transition-all"
                />
              </div>
              <button className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-100 transition-all">
                <Filter className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {news.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col sm:flex-row gap-8 items-center"
              >
                <div className="relative w-full sm:w-48 md:w-64 aspect-video sm:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-500 shrink-0 bg-slate-200/50">
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brand-primary text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-slate-400 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand-primary transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6 line-clamp-2">
                    {item.desc}
                  </p>
                  <button className="flex items-center space-x-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors">
                    <span>Ler Mais</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-10 py-4 rounded-2xl border-2 border-slate-100 text-slate-900 font-bold hover:bg-slate-50 transition-all">
              Carregar Mais Notícias
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-brand-primary via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 lg:p-20 text-center">
            <div className="w-20 h-20 rounded-3xl bg-brand-primary flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-brand-primary/30">
              <Mail className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-jakarta font-bold text-white mb-6 sm:mb-8">Fica por dentro de tudo</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Subscreve a nossa newsletter e recebe semanalmente os destaques do campus, eventos exclusivos e dicas da Lucy AI.
            </p>
            <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="O teu email académico"
                className="flex-1 px-8 py-5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:bg-white/20 transition-all"
              />
              <button className="bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center space-x-2">
                <span>Subscrever</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            <p className="text-slate-500 text-sm mt-8">
              Podes cancelar a subscrição a qualquer momento. Respeitamos a tua privacidade.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

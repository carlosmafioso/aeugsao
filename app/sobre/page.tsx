'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  History, 
  TrendingUp, 
  CheckCircle2,
  ChevronRight,
  Linkedin,
  Twitter,
  Cpu,
  Users2,
  Music,
  Trophy,
  Wallet,
  Network,
  Leaf,
  Microscope,
  Camera,
  Scale,
  GraduationCap,
  HeartHandshake
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const presidents = [
  { name: 'Pedro Nascimento', period: '2015 - 2018', image: '/presidentes/pedro.png' },
  { name: 'Suzana dos Santos', period: '2018 - 2021', image: '/presidentes/suzana.png' },
  { name: 'Arcanjo da Costa', period: '2021 - 2024', image: '/presidentes/arcanjo.png' },
  { name: 'Lucena Eduardo', period: '2024 - 2026', image: '/presidentes/lucena.png' }
];

const coreValues = [
  { title: 'Inovação', desc: 'Sempre na vanguarda da tecnologia académica.', icon: TrendingUp },
  { title: 'Excelência', desc: 'Comprometidos com os mais altos padrões.', icon: Award },
  { title: 'Comunidade', desc: 'O estudante está no centro de tudo o que fazemos.', icon: Users },
  { title: 'Transparência', desc: 'Processos claros e comunicação aberta.', icon: CheckCircle2 }
];

const timeline = [
  { year: '2015', event: 'Fundação e início da gestão de Pedro Nascimento.' },
  { year: '2018', event: 'Expansão de serviços e início da gestão de Suzana dos Santos.' },
  { year: '2021', event: 'Desportivismo universitário e início da gestão de Arcanjo da Costa.' },
  { year: '2024', event: 'Revolução e inovação tecnológica, e início da gestão de Lucena Eduardo.' },
  { year: '2026', event: 'Novas metas de inovação e expansão para o futuro.' }
];

const directors = [
  { name: 'Lucena Eduardo', role: 'Presidente da Associação (P.A)', image: '/presidentes/lucena-perfil.jpg' },
  { name: 'Lino Tomás', role: 'Secretário Geral (SÉC.Geral)', image: '/presidentes/lino-v2.jpg' }
];

const departments = [
  { name: 'TECNOLOGIA E INOVAÇÃO', icon: Cpu },
  { name: 'PROTOCOLO E GÊNERO', icon: Users2 },
  { name: 'RECREAÇÃO E CULTURA', icon: Music },
  { name: 'DESPORTO', icon: Trophy },
  { name: 'ADMINISTRAÇÃO E FINANÇAS', icon: Wallet },
  { name: 'COOPERAÇÃO E ORGANIZAÇÃO', icon: Network },
  { name: 'AMBIENTE E ACÇÃO SOCIAL', icon: Leaf },
  { name: 'ASSUNTOS CIENTÍFICOS E PÓS-GRADUAÇÃO', icon: Microscope },
  { name: 'COMUNICAÇÃO E IMAGEM', icon: Camera },
  { name: 'ASSUNTOS JURÍDICOS', icon: Scale },
  { name: 'ASSUNTOS ACADÊMICOS', icon: GraduationCap },
  { name: 'COMISSÃO DE APOIO', icon: HeartHandshake }
];

export default function AboutPage() {
  const [currentPresIndex, setCurrentPresIndex] = useState(0);

  useEffect(() => {
    const delay = currentPresIndex === presidents.length - 1 ? 5000 : 3000;
    const timer = setTimeout(() => {
      setCurrentPresIndex((prev) => (prev + 1) % presidents.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [currentPresIndex]);

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[65vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/sobre-hero-bg.jpg" 
            alt="Campus Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-blue-950/80 mix-blend-multiply"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-jakarta font-extrabold mb-6 sm:mb-8 text-white drop-shadow-sm">
              Nossa Missão é o <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-400">Teu Sucesso</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-sm">
              Desde 2020, trabalhamos para criar a melhor experiência digital para estudantes universitários, unindo tecnologia de ponta e apoio humano.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side: Image Slot */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative h-[250px] sm:h-[350px] md:h-[500px] lg:h-[600px] w-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border-4 border-white bg-slate-200/50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/missao-visao.jpg" 
                alt="Nosso Espaço" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Right side: Stacked floating cards */}
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="p-6 sm:p-8 rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 border border-slate-100/60 group w-full max-w-lg mx-auto lg:ml-auto lg:mr-0"
              >
                <div className="flex items-center gap-4 sm:gap-6 mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shrink-0">
                    <Target className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-jakarta font-bold text-blue-950">Nossa Missão</h2>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Simplificar a vida académica através de uma plataforma integrada que oferece todas as ferramentas necessárias para o sucesso do estudante, desde o primeiro dia até à graduação.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
                className="p-6 sm:p-8 rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 border border-slate-100/60 group w-full max-w-lg mx-auto lg:ml-auto lg:mr-0"
              >
                <div className="flex items-center gap-4 sm:gap-6 mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#f89823]/10 text-[#f89823] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#f89823] group-hover:text-white transition-all duration-500 shrink-0">
                    <Eye className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-jakarta font-bold text-blue-950">Nossa Visão</h2>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Ser a plataforma de referência mundial para a gestão da vida académica, reconhecida pela inovação constante e pelo impacto positivo na comunidade estudantil.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-jakarta font-bold mb-4 sm:mb-6">
              <span className="text-blue-900">Valores</span>{' '}
              <span className="text-blue-900">Fundamentais</span>
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">Os princípios que guiam cada decisão que tomamos e cada funcionalidade que desenvolvemos.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6 sm:p-8 rounded-[2rem] sm:rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center mx-auto mb-8 text-blue-950 group-hover:text-[#f89823] transition-colors duration-300">
                  <value.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 md:py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-jakarta font-bold mb-6 sm:mb-8">
                <span className="text-blue-900">História</span>{' '}
                <span className="text-blue-950">e</span>{' '}
                <span className="text-blue-900">Evolução</span>
              </h2>
              <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                O que começou como um projeto universitário transformou-se na maior plataforma académica do país. Cada ano marca um novo capítulo na nossa jornada de inovação.
              </p>
              <div className="space-y-10 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-200 before:to-transparent">
                {timeline.map((item, idx) => (
                  <div key={item.year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-slate-50 bg-blue-100 text-blue-600 group-hover:bg-[#f89823] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <History className="w-5 h-5" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-white shadow-sm border border-slate-100 group-hover:shadow-md transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-jakarta font-black text-2xl text-blue-950">{item.year}</span>
                      </div>
                      <p className="text-slate-600">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative mt-12 lg:mt-0 max-w-md mx-auto lg:max-w-none">
              <div className="aspect-[1131/1600] rounded-[2.5rem] overflow-hidden shadow-2xl relative bg-white border-4 border-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPresIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={presidents[currentPresIndex].image}
                      alt={presidents[currentPresIndex].name}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conselho Directivo */}
      <section className="py-16 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-jakarta font-bold mb-4 sm:mb-6">
              <span className="text-blue-900">Conselho</span>{' '}
              <span className="text-blue-900">Directivo</span>
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">A liderança que guia a nossa missão e representa os interesses de todos os estudantes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {directors.map((director, idx) => (
              <motion.div
                key={director.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-full aspect-[4/5] max-w-md rounded-[2rem] overflow-hidden mb-8 shadow-lg group-hover:shadow-2xl transition-all duration-500 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={director.image} alt={director.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-10 gap-6">
                    <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#f89823] hover:scale-110 transition-all duration-300">
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#f89823] hover:scale-110 transition-all duration-300">
                      <Twitter className="w-6 h-6" />
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">{director.name}</h3>
                  <p className="text-xl text-[#f89823] font-semibold">{director.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossos Departamentos */}
      <section className="py-16 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-jakarta font-bold mb-4 sm:mb-6">
              <span className="text-blue-900">Nossos</span>{' '}
              <span className="text-blue-900">Departamentos</span>
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">A equipa apaixonada que executa a visão e garante o funcionamento diário da nossa associação.</p>
          </div>
          <div className="relative overflow-hidden py-10 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
            
            <motion.div 
              className="flex gap-8 px-4"
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                duration: 50, // Ligeiramente mais lento para elegância
                ease: "linear",
                repeat: Infinity
              }}
              style={{ 
                width: "fit-content",
                /* Utilizando CSS para pausa real sem saltos de estado */
                animationPlayState: "running" 
              }}
              whileHover={{ animationPlayState: "paused" } as any}
            >
              {[...departments, ...departments].map((dept, idx) => (
                <div
                  key={`${dept.name}-${idx}`}
                  className="group w-[280px] sm:w-[320px] p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center flex-shrink-0"
                >
                  <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-[#f89823] group-hover:text-white transition-colors duration-300 mb-6 shadow-inner">
                    <dept.icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-bold text-blue-950 leading-snug group-hover:text-[#f89823] transition-colors">
                    {dept.name}
                  </h3>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-32 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jakarta font-bold text-white mb-6 sm:mb-8 drop-shadow-lg">Faz parte da nossa história</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 font-medium max-w-3xl mx-auto leading-relaxed">
            Estamos sempre à procura de novos talentos e parceiros para continuar a revolucionar a educação.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="/oportunidades" className="bg-[#f89823] text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-[#e0891f] hover:scale-105 transition-all duration-300 shadow-xl shadow-[#f89823]/30 w-full sm:w-auto inline-block text-center">
              Ver Oportunidades
            </Link>
            <Link href="/contactos" className="bg-transparent text-white border-2 border-white/30 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-white/10 hover:border-white transition-all duration-300 w-full sm:w-auto inline-block text-center">
              Contactar Equipa
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

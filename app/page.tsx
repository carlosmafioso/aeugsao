'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Calendar, 
  ChevronRight, 
  Sparkles
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Reinicia o vídeo sempre que o componente for montado (ex: ao voltar para a aba Início)
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-28 overflow-hidden min-h-[100dvh] md:min-h-[85vh] flex items-center">
        {/* Video Background (Hidden on mobile) */}
        <div className="hidden md:block absolute top-12 lg:top-16 inset-x-0 bottom-0 -z-20 bg-white">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            suppressHydrationWarning
            className="w-full h-full object-contain md:object-center lg:object-[75%_35%] scale-110 lg:scale-[1.15]"
            // Usando o vídeo alojado no Supabase
            src="https://wqmyqftzqpnhwagiiesg.supabase.co/storage/v1/object/sign/video%20site%20aeugs/hero-video.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV84ZjliNWI0MC1hNjNhLTRkYWQtOGFjOC00NWMyMzcyMzFiZTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlbyBzaXRlIGFldWdzL2hlcm8tdmlkZW8ubXA0IiwiaWF0IjoxNzc1NDIwMDE3LCJleHAiOjY0ODQ3NDIwMDE3fQ.47jBX4onGEbIfnezgqg-R9303i3oj0E1uGsS_Qwas94"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="max-w-xl lg:max-w-2xl text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-brand-primary/10 text-brand-primary text-xs md:text-sm font-bold mb-6 shadow-sm">
                <Sparkles className="w-4 h-4" />
                <span>O Futuro da Educação Estudantil</span>
              </span>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jakarta font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-4 sm:mb-6 drop-shadow-md">
                Unidos pela <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-blue-600 drop-shadow-sm">Educação</span> <br className="hidden md:block" />
                Construindo um Futuro <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#f89823] to-[#e0861e] drop-shadow-sm">Melhor</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-slate-800 font-medium leading-relaxed mb-8 sm:mb-10 max-w-lg drop-shadow-md">
                UMA VEZ GREGORIANO <br />
                GREGORIANO PARA SEMPRE!
              </p>
              
              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  href="/lucy"
                  className="w-full sm:w-auto bg-brand-primary text-white px-6 py-3 rounded-xl text-base font-bold hover:bg-brand-secondary hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-brand-primary/25 flex items-center justify-center space-x-2"
                >
                  <span>Explorar Lucy AI</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/sobre"
                  className="w-full sm:w-auto bg-[#f89823] text-white px-6 py-3 rounded-xl text-base font-bold hover:bg-[#e0861e] hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#f89823]/25 flex items-center justify-center space-x-2"
                >
                  <span>Associa-te</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Construção de História e Legado Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Side: Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-jakarta font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">
                Construção de <span className="text-blue-900">História</span> e <span className="text-blue-900">Legado</span>
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Desde a nossa fundação, temos o compromisso de moldar mentes brilhantes e construir um legado de excelência. A nossa história é escrita todos os dias pelos nossos estudantes, professores e colaboradores.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Junta-te a nós e faz parte desta jornada contínua de inovação, tradição e impacto positivo na sociedade. O teu futuro começa aqui, enraizado nos valores que nos definem.
              </p>
              <Link
                href="/historia"
                className="inline-flex items-center space-x-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors text-lg"
              >
                <span>Descobrir a Nossa História</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Right Side: Image Slot */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative h-[250px] sm:h-[350px] md:h-[500px] lg:h-[600px] w-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-200/50"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-jakarta font-bold text-slate-900 mb-4 sm:mb-6">Novidades</h2>
            <p className="text-lg text-slate-600">
              Além da excelência, Comunicação vibrante e segurança, também oferecemos soluções inovadoras aos estudantes, fomentando e promovendo o crescimento tecnológico no Campus.
            </p>
          </div>

          {/* Blue Area with Lucy Chat */}
          <div className="w-full min-h-[500px] md:min-h-[600px] bg-brand-primary rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl p-5 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative overflow-hidden">
            
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

            {/* Chat Panel (Left Side) */}
            <div className="w-full md:w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col h-[400px] md:h-[480px] border border-white/20">
              {/* Chat Header */}
              <div className="bg-white p-4 border-b border-slate-100 flex items-center space-x-3 shadow-sm z-10">
                <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold shadow-md">
                  L
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">LUCY</h4>
                  <p className="text-xs text-slate-500 font-medium">Assistente Virtual Inteligente</p>
                </div>
                <div className="ml-auto flex space-x-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 p-5 overflow-y-auto space-y-5 bg-slate-50/50">
                {/* Lucy Message */}
                <div className="flex items-start space-x-2">
                  <div className="w-7 h-7 rounded-full bg-brand-primary flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold mt-1 shadow-sm">L</div>
                  <div className="bg-gradient-to-r from-[#f89823] to-orange-400 p-3.5 rounded-2xl rounded-tl-none shadow-md text-sm text-white leading-relaxed">
                    Olá! Sou a Lucy, a tua assistente académica. Como posso ajudar-te hoje?
                  </div>
                </div>
                
                {/* User Message */}
                <div className="flex items-start space-x-2 justify-end">
                  <div className="bg-gradient-to-r from-brand-primary to-blue-500 p-3.5 rounded-2xl rounded-tr-none shadow-md text-sm text-white leading-relaxed">
                    Quais são as novidades do campus?
                  </div>
                </div>
                
                {/* Lucy Message */}
                <div className="flex items-start space-x-2">
                  <div className="w-7 h-7 rounded-full bg-brand-primary flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold mt-1 shadow-sm">L</div>
                  <div className="bg-gradient-to-r from-[#f89823] to-orange-400 p-3.5 rounded-2xl rounded-tl-none shadow-md text-sm text-white leading-relaxed">
                    Temos um novo laboratório de inovação a abrir na próxima semana e as inscrições para o torneio de e-sports já começaram! Queres saber mais sobre algum destes tópicos?
                  </div>
                </div>
              </div>
              
              {/* Chat Input */}
              <div className="p-4 bg-white border-t border-slate-100">
                <div className="bg-slate-100 hover:bg-slate-200 transition-colors cursor-text rounded-full px-5 py-3 flex items-center justify-between">
                  <span className="text-sm text-slate-400 font-medium">Escreve a tua mensagem...</span>
                  <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center shadow-md">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Image Slot (Right Side) */}
            <div className="w-full md:w-[400px] h-[300px] sm:h-[400px] md:h-[480px] rounded-2xl shadow-2xl overflow-hidden z-10 relative bg-white border border-white/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/lucy-fixed.png" alt="Lucy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Activities Gallery */}
      <section className="py-16 md:py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-6 md:space-y-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-jakarta font-bold text-slate-900">Actividades e projectos</h2>
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm bg-slate-200">
                  </div>
                ))}
              </div>
              <span className="text-sm font-bold text-slate-600">+500 Estudantes Participaram</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] sm:auto-rows-[250px] lg:auto-rows-[300px]">
            {[1, 2, 3, 4, 5].map((i, idx) => {
              const isLarge = i === 1;
              const shadowColor = idx % 2 === 0 ? 'hover:shadow-blue-500/40' : 'hover:shadow-[#f89823]/40';
              
              // Custom seeds for better looking placeholder images
              const seeds = ['mist', 'architecture', 'tree', 'minimal', 'field'];
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                  className={`group relative rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-slate-200/50 bg-slate-200/50 ${shadowColor} ${
                    isLarge ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Hover Overlay Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-2xl">
                      <Sparkles className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-brand-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-secondary/20 skew-x-12 translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-jakarta font-bold text-white mb-6 sm:mb-8">Pronto para elevar a tua vida académica?</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Junta-te a milhares de estudantes que já utilizam o Portal Académico para simplificar o seu dia-a-dia.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="/lucy"
              className="w-full sm:w-auto bg-white text-brand-primary px-10 py-4 rounded-2xl text-lg font-bold hover:bg-blue-50 transition-all shadow-xl"
            >
              Começar Agora
            </Link>
            <Link
              href="/contacto"
              className="w-full sm:w-auto bg-transparent text-white border-2 border-white/30 px-10 py-4 rounded-2xl text-lg font-bold hover:bg-[#f89823] hover:text-white hover:border-[#f89823] transition-all"
            >
              Contactar Equipa
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

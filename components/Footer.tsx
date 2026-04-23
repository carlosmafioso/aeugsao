import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  {
    title: 'Portal',
    links: [
      { name: 'Início', href: '/' },
      { name: 'Lucy AI', href: '/lucy' },
      { name: 'Sobre Nós', href: '/sobre' },
      { name: 'Notícias', href: '/noticias' },
    ],
  },
  {
    title: 'Suporte',
    links: [
      { name: 'Contacto', href: '/contacto' },
      { name: 'FAQ', href: '#' },
      { name: 'Privacidade', href: '#' },
      { name: 'Termos', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-12 md:pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="font-jakarta font-bold text-xl tracking-tight text-white">
                Portal Académico
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              A plataforma oficial da vida académica. Transformando a experiência estudantil através da inovação e tecnologia.
            </p>
            <div className="flex items-center space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-6">
              <h3 className="text-white font-bold text-lg uppercase tracking-wider">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-brand-secondary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg uppercase tracking-wider">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-brand-secondary shrink-0" />
                <span>Av. da Liberdade, Campus Universitário, Edifício Central</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="w-5 h-5 text-brand-secondary shrink-0" />
                <span>+351 210 000 000</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="w-5 h-5 text-brand-secondary shrink-0" />
                <span>apoio@portalacademico.pt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 Portal Académico. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Política de Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Acessibilidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

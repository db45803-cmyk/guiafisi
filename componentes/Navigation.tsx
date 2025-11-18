// src/app/componentes/Navigation.tsx
"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { colores } from '../componentes';
import Image from 'next/image';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/matricula', label: 'Matrícula' },
    { href: '/mapa', label: 'Mapa' },
    { href: '/faqs', label: 'FAQs' },
    { href: '/empleo', label: 'Empleo' },
    { href: '/oportunidades', label: 'Oportunidades' },
  ];

  return (
    <nav className={`${colores.fondo.secundario} border-b ${colores.bordes.primario} sticky top-0 z-50 backdrop-blur-sm`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO + TEXTO */}
        <Link href="/" className="flex items-center gap-3">
          <Image 
            src="/logo-guia-fisi.jpg" 
            alt="Logo Guía FISI"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-blue-400 bg-clip-text text-transparent">
            Guía FISI
          </span>
        </Link>
        
        <div className="flex gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                pathname === link.href
                  ? 'bg-blue-600 text-amber-50 shadow-lg'
                  : 'text-amber-100 hover:bg-blue-500/20 hover:text-blue-400'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
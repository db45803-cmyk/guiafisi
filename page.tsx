// src/app/page.tsx
import Link from 'next/link';
import { estilos, colores } from './componentes';
import Image from 'next/image';

export default function Home() {
  return (
    <div className={`min-h-screen ${colores.fondo.primario} ${colores.texto.primario}`}>
      {/* Hero Section */}
      <section className={`${estilos.hero} bg-gradient-to-br from-black via-zinc-900 to-blue-950`}>
        <div className="max-w-4xl">
          {/* LOGO GRANDE */}
          <div className="flex justify-center mb-6">
            <Image 
              src="/logo-guia-fisi.jpg" 
              alt="Logo Guía FISI"
              width={120}
              height={120}
              className="rounded-2xl shadow-2xl"
            />
          </div>
          
          <h1 className={estilos.titulo}>
            Guía FISI
          </h1>
          <p className={`${estilos.parrafo} mb-8 max-w-2xl mx-auto`}>
            La guía digital definitiva para estudiantes de la Facultad de Ingeniería de Sistemas e Informática. 
            Resolvemos tu desorientación, confusiones de trámites y falta de información.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/matricula" className={estilos.botonPrimario}>
              Comenzar Trámites
            </Link>
            <Link href="/mapa" className={estilos.botonSecundario}>
              Explorar Mapa
            </Link>
          </div>
        </div>
      </section>

      {/* Secciones Rápidas */}
      <section className={estilos.seccion}>
        <h2 className={`${estilos.titulo} text-center`}>Todo lo que necesitas en un solo lugar</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { 
              href: '/matricula', 
              title: '📝 Guías y Trámites', 
              desc: 'Aprende a matricularte y realizar todos los trámites académicos' 
            },
            { 
              href: '/mapa', 
              title: '🗺️ Mapa FISI', 
              desc: 'Ubícate en la facultad y encuentra tus aulas fácilmente' 
            },
            { 
              href: '/faqs', 
              title: '❓ Preguntas Frecuentes', 
              desc: 'Encuentra respuestas rápidas a tus dudas' 
            },
            { 
              href: '/empleo', 
              title: '💼 Bolsa de Trabajo', 
              desc: 'Encuentra prácticas profesionales y empleos' 
            },
            { 
              href: '/oportunidades', 
              title: '🎯 Oportunidades', 
              desc: 'Becas, hackathons, voluntariados y más' 
            },
          ].map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`${estilos.tarjeta} hover:border-blue-400 transition-all duration-300 hover:transform hover:scale-105 group`}
            >
              <h3 className={`${estilos.subtitulo} group-hover:text-blue-400 transition-colors`}>
                {item.title}
              </h3>
              <p className={colores.texto.cremaOscuro}>{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Publicidad placeholder */}
      <section className={`${colores.fondo.secundario} py-8 px-4 text-center`}>
        <div className="max-w-4xl mx-auto">
          <p className={colores.texto.secundario}>
            📢 Espacio para publicidad - Mantenemos la guía gratuita para estudiantes
          </p>
        </div>
      </section>
    </div>
  );
}
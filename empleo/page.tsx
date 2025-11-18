// src/app/empleo/page.tsx
"use client";

import { useState } from 'react';
import { estilos, colores } from '../componentes';

interface Empleo {
  id: number;
  compañia: string;
  titulo: string;
  enlace: string;
  ubicacion: string;
  nivel: string;
  tipo: string;
  remoto: string;
  responsabilidades: string;
  requisitos: string;
  fuente: string;
}

const empleos: Empleo[] = [
  {
    id: 1,
    compañia: "Google",
    titulo: "Software Engineer, Backend, Search",
    enlace: "https://careers.google.com/jobs/results/132453498464674502-software-engineer/",
    ubicacion: "Mountain View / Varios",
    nivel: "Mid / IC2–IC3",
    tipo: "Full-time",
    remoto: "Híbrido/Remoto según equipo",
    responsabilidades: "Diseñar e implementar servicios de búsqueda a gran escala; colaborar con equipos infra y producto; optimizar rendimiento y latencia.",
    requisitos: "Título en CS o experiencia equivalente; experiencia en sistemas distribuidos, APIs, pruebas y revisión de código.",
    fuente: "Google Careers"
  },
  {
    id: 2,
    compañia: "Google",
    titulo: "Software Engineer, Mobile (Android)",
    enlace: "https://careers.google.com/jobs/results/101553648311378630-software-engineer/",
    ubicacion: "Varios (Google teams)",
    nivel: "Mid",
    tipo: "Full-time",
    remoto: "Depende del equipo",
    responsabilidades: "Desarrollar features móviles críticas; trabajar con UI, redes, almacenamiento local; colaborar con PMs y SRE.",
    requisitos: "Experiencia en Android/Java/Kotlin, diseño de sistemas móviles, pruebas e integración con backend.",
    fuente: "Google Careers"
  },
  {
    id: 3,
    compañia: "Amazon",
    titulo: "Software Development Engineer (Prime Video)",
    enlace: "https://www.amazon.jobs/en/jobs/2954508/software-development-engineer-prime-video",
    ubicacion: "Varios (globalmente)",
    nivel: "Jr–Sr (según rol)",
    tipo: "Full-time",
    remoto: "Híbrido / remoto según país",
    responsabilidades: "Diseñar/implementar servicios distribuidos; participar en diseño de features y despliegues; estimar esfuerzo y garantizar escalabilidad.",
    requisitos: "Experiencia en Java/Python/Go; conocimientos en sistemas distribuidos, pruebas y despliegue CI/CD.",
    fuente: "Amazon.jobs"
  },
  {
    id: 4,
    compañia: "Amazon",
    titulo: "Software Development Engineer — Internship",
    enlace: "https://www.amazon.jobs/en/jobs/3116030/software-development-engineer-internship-summer-2026-us",
    ubicacion: "US / Global (programa)",
    nivel: "Intern / Graduate",
    tipo: "Internship (paid)",
    remoto: "Usualmente en sitio/híbrido",
    responsabilidades: "Trabajar en proyectos productivos, resolver problemas a escala, recibir mentorship.",
    requisitos: "Estudiante de CS o afín; conocimientos de programación; disponibilidad para el periodo de la práctica.",
    fuente: "Amazon.jobs"
  },
  {
    id: 5,
    compañia: "Rappi",
    titulo: "Software Engineer Android III",
    enlace: "https://rappi.wd12.myworkdayjobs.com/en-US/Rappi_jobs/job/Software-Engineer-Android-III_JR118358",
    ubicacion: "Bogotá, Colombia",
    nivel: "Senior/III",
    tipo: "Full-time",
    remoto: "Híbrido",
    responsabilidades: "Desarrollo Android en equipos mobile; diseño, testing, deploy y colaboración cross-team.",
    requisitos: "Experiencia sólida en Android, tests, arquitectura móvil y aplicaciones a escala.",
    fuente: "Rappi Jobs"
  },
  {
    id: 6,
    compañia: "Globant",
    titulo: ".NET / Software Engineer",
    enlace: "https://career.globant.com/job/Hanoi-_Net-Software-Engineer-Vietnam-Hano/586379417",
    ubicacion: "Varios (internacional)",
    nivel: "Mid",
    tipo: "Full-time / consulting",
    remoto: "Depende",
    responsabilidades: "Desarrollo de aplicaciones web/servicios en .NET; trabajar en proyectos para clientes; metodologías ágiles.",
    requisitos: ".NET / C# / ASP.NET experiencia, bases de datos (MSSQL), Git, Agile.",
    fuente: "Globant Careers"
  },
  {
    id: 7,
    compañia: "Nubank",
    titulo: "Lead Data Scientist / Data Scientist",
    enlace: "https://international.nubank.com.br/job-opportunity/?id=7243222",
    ubicacion: "São Paulo, México, remoto",
    nivel: "Senior / Lead",
    tipo: "Full-time",
    remoto: "Parcial remoto",
    responsabilidades: "Desarrollar modelos ML, investigación causal, pipelines de datos; colaborar con producto y riesgo.",
    requisitos: "Experiencia en ML, modelado causal, Python, SQL y deploy de modelos (MLOps).",
    fuente: "Nu International"
  },
  {
    id: 8,
    compañia: "Mercado Libre",
    titulo: "Software Engineer (Mobile / Backend / Frontend)",
    enlace: "https://careers-meli.mercadolibre.com/es/technology",
    ubicacion: "LATAM (varias oficinas)",
    nivel: "Jr–Sr",
    tipo: "Full-time",
    remoto: "Híbrido/remoto según rol",
    responsabilidades: "Construir productos de e-commerce: mobile apps, microservicios, APIs y optimización de plataforma.",
    requisitos: "Dependiendo del rol: Java/Node/Groovy/Swift/Kotlin, experiencia con microservicios y bases de datos.",
    fuente: "Mercado Libre Careers"
  },
  {
    id: 9,
    compañia: "Microsoft",
    titulo: "Software Engineer II / Member of Technical Staff (AI)",
    enlace: "https://jobs.careers.microsoft.com/global/en/job/1897631",
    ubicacion: "Varios (Redmond, Bangalore, remotos)",
    nivel: "Mid",
    tipo: "Full-time",
    remoto: "Híbrido/remoto",
    responsabilidades: "Construir capacidades AI (Copilot etc.), diseño de sistemas escalables; trabajo en infra y producto.",
    requisitos: "Título en CS, experiencia en ML/AI o en ingeniería SW, programación avanzada.",
    fuente: "Microsoft Careers"
  },
  {
    id: 10,
    compañia: "AWS (Amazon)",
    titulo: "Senior Software Dev Engineer — AWS Proactive Security",
    enlace: "https://www.amazon.jobs/en/jobs/3128060/senior-software-dev-engineer-aws-proactive-security",
    ubicacion: "AWS locations (global)",
    nivel: "Senior",
    tipo: "Full-time",
    remoto: "Híbrido",
    responsabilidades: "Construir sistemas de seguridad a escala para AWS; automatización de detecciones; escalado de soluciones.",
    requisitos: "Experiencia en seguridad, servicios distribuidos, programación en lenguajes modernos y diseño de sistemas.",
    fuente: "Amazon.jobs"
  }
];

// Colores por compañía
const coloresCompañia: { [key: string]: string } = {
  'Google': 'bg-blue-500/20 text-blue-400 border-blue-500',
  'Amazon': 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
  'AWS (Amazon)': 'bg-orange-500/20 text-orange-400 border-orange-500',
  'Rappi': 'bg-purple-500/20 text-purple-400 border-purple-500',
  'Globant': 'bg-green-500/20 text-green-400 border-green-500',
  'Nubank': 'bg-purple-500/20 text-purple-400 border-purple-500',
  'Mercado Libre': 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
  'Microsoft': 'bg-green-500/20 text-green-400 border-green-500'
};

// Iconos por nivel
const iconosNivel: { [key: string]: string } = {
  'Intern / Graduate': '🎓',
  'Jr–Sr': '💼',
  'Mid': '⚡',
  'Mid / IC2–IC3': '⚡',
  'Senior': '🚀',
  'Senior/III': '🚀',
  'Senior / Lead': '🎯'
};

export default function EmpleoPage() {
  const [empleoSeleccionado, setEmpleoSeleccionado] = useState<Empleo | null>(null);
  const [filtroCompañia, setFiltroCompañia] = useState<string>('todos');
  const [filtroNivel, setFiltroNivel] = useState<string>('todos');

  const compañiasUnicas = ['todos', ...new Set(empleos.map(emp => emp.compañia))];
  const nivelesUnicos = ['todos', ...new Set(empleos.map(emp => emp.nivel))];

  const empleosFiltrados = empleos.filter(emp => {
    const coincideCompañia = filtroCompañia === 'todos' || emp.compañia === filtroCompañia;
    const coincideNivel = filtroNivel === 'todos' || emp.nivel === filtroNivel;
    return coincideCompañia && coincideNivel;
  });

  return (
    <div className={`min-h-screen ${colores.fondo.primario} py-8`}>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className={estilos.titulo}>Bolsa de Trabajo FISI</h1>
        <p className={estilos.parrafo}>
          Encuentra oportunidades laborales en las mejores empresas tecnológicas del mundo.
        </p>

        {/* Filtros */}
        <div className="grid md:grid-cols-2 gap-6 mt-8 mb-8">
          <div>
            <label className={`block ${colores.texto.primario} mb-2 font-semibold`}>
              Filtrar por compañía
            </label>
            <select
              value={filtroCompañia}
              onChange={(e) => setFiltroCompañia(e.target.value)}
              className="w-full p-3 rounded-lg bg-zinc-800 text-amber-50 border border-zinc-600 focus:border-blue-500 focus:outline-none"
            >
              {compañiasUnicas.map(compañia => (
                <option key={compañia} value={compañia}>
                  {compañia === 'todos' ? 'Todas las compañías' : compañia}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`block ${colores.texto.primario} mb-2 font-semibold`}>
              Filtrar por nivel
            </label>
            <select
              value={filtroNivel}
              onChange={(e) => setFiltroNivel(e.target.value)}
              className="w-full p-3 rounded-lg bg-zinc-800 text-amber-50 border border-zinc-600 focus:border-blue-500 focus:outline-none"
            >
              {nivelesUnicos.map(nivel => (
                <option key={nivel} value={nivel}>
                  {nivel === 'todos' ? 'Todos los niveles' : nivel}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid de Empleos */}
        <div className="grid md:grid-cols-2 gap-6">
          {empleosFiltrados.map((empleo) => (
            <div
              key={empleo.id}
              className={`${estilos.tarjeta} cursor-pointer transform transition-all duration-300 hover:scale-105 hover:border-blue-400`}
              onClick={() => setEmpleoSeleccionado(empleo)}
            >
              <div className="flex justify-between items-start mb-3">
                <span className={`px-3 py-1 rounded-full text-sm border ${coloresCompañia[empleo.compañia]}`}>
                  {empleo.compañia}
                </span>
                <span className="text-sm text-amber-300 bg-amber-500/20 px-2 py-1 rounded">
                  {iconosNivel[empleo.nivel]} {empleo.nivel}
                </span>
              </div>

              <h3 className={`${estilos.subtitulo} mb-2 line-clamp-2`}>
                {empleo.titulo}
              </h3>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-400">📍</span>
                  <span className={colores.texto.cremaOscuro}>{empleo.ubicacion}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-400">💼</span>
                  <span className={colores.texto.cremaOscuro}>{empleo.tipo}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-400">🏠</span>
                  <span className={colores.texto.cremaOscuro}>{empleo.remoto}</span>
                </div>
              </div>

              <p className={`${colores.texto.cremaOscuro} text-sm line-clamp-2`}>
                {empleo.responsabilidades}
              </p>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-zinc-700">
                <span className="text-xs text-amber-400">
                  {empleo.fuente}
                </span>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold">
                  Ver detalles →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Detalles */}
        {empleoSeleccionado && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className={`${estilos.tarjeta} max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2 flex-wrap">
                  <span className={`px-3 py-1 rounded-full text-sm border ${coloresCompañia[empleoSeleccionado.compañia]}`}>
                    {empleoSeleccionado.compañia}
                  </span>
                  <span className="text-sm text-amber-300 bg-amber-500/20 px-2 py-1 rounded">
                    {iconosNivel[empleoSeleccionado.nivel]} {empleoSeleccionado.nivel}
                  </span>
                </div>
                <button
                  onClick={() => setEmpleoSeleccionado(null)}
                  className="text-amber-200 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <h2 className={estilos.titulo}>{empleoSeleccionado.titulo}</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <p className={`${colores.texto.cremaOscuro} mb-2`}>
                    <strong>📍 Ubicación:</strong> {empleoSeleccionado.ubicacion}
                  </p>
                  <p className={`${colores.texto.cremaOscuro} mb-2`}>
                    <strong>💼 Tipo:</strong> {empleoSeleccionado.tipo}
                  </p>
                </div>
                <div>
                  <p className={`${colores.texto.cremaOscuro} mb-2`}>
                    <strong>🎯 Nivel:</strong> {empleoSeleccionado.nivel}
                  </p>
                  <p className={`${colores.texto.cremaOscuro} mb-2`}>
                    <strong>🏠 Modalidad:</strong> {empleoSeleccionado.remoto}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className={estilos.subtitulo}>📋 Responsabilidades</h3>
                <p className={colores.texto.cremaOscuro}>{empleoSeleccionado.responsabilidades}</p>
              </div>

              <div className="mb-6">
                <h3 className={estilos.subtitulo}>🎯 Requisitos</h3>
                <p className={colores.texto.cremaOscuro}>{empleoSeleccionado.requisitos}</p>
              </div>

              <div className="flex gap-4 pt-4 border-t border-zinc-700">
                <a
                  href={empleoSeleccionado.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={estilos.botonPrimario}
                >
                  Postular al Empleo
                </a>
                <button
                  onClick={() => setEmpleoSeleccionado(null)}
                  className={estilos.botonSecundario}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-12 text-center">
          <p className={colores.texto.secundario}>
            ¿Eres una empresa y quieres publicar tus ofertas?{' '}
            <a href="mailto:bolsa.trabajo@fisi.edu.pe" className="text-blue-400 hover:underline">
              Contáctanos
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
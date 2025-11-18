// src/app/oportunidades/page.tsx
"use client";

import { useState } from 'react';
import { estilos, colores } from '../componentes';

// Tipos de datos
interface Oportunidad {
  id: number;
  titulo: string;
  tipo: 'beca' | 'hackathon' | 'intercambio' | 'voluntariado' | 'concurso' | 'curso' | 'credito' | 'programa';
  organizacion: string;
  plazo: string;
  descripcion: string;
  beneficios: string[];
  requisitos?: string[];
  url: string;
  destino: string;
  fechaInicio?: string;
  fechaFin?: string;
  contacto?: string;
}

// Datos de las oportunidades
const oportunidades: Oportunidad[] = [
  {
    id: 1,
    titulo: "Beca Permanencia 2025 - PRONABEC",
    tipo: "beca",
    organizacion: "PRONABEC",
    plazo: "Postulación: 3 Oct - 4 Nov 2025",
    descripcion: "Beca de permanencia para estudiantes de universidades públicas con buen rendimiento académico y condición de vulnerabilidad económica.",
    beneficios: [
      "Alimentación completa",
      "Movilidad local", 
      "Útiles de escritorio",
      "8,000 becas disponibles",
      "32 puntos adicionales para estudiantes UNMSM"
    ],
    requisitos: [
      "Nacionalidad peruana",
      "Condición de pobreza o pobreza extrema (SISFOH)",
      "Rendimiento académico medio superior como mínimo",
      "Estudiante de universidad pública entre 2do y último ciclo",
      "Cursar ciclo 2025-II"
    ],
    url: "https://www.pronabec.gob.pe/beca-permanencia/",
    destino: "Perú",
    fechaInicio: "3 Oct 2025",
    fechaFin: "4 Nov 2025"
  },
  {
    id: 2,
    titulo: "Crédito Maestría 2025 - PRONABEC",
    tipo: "credito",
    organizacion: "PRONABEC", 
    plazo: "Convocatoria abierta 2025",
    descripcion: "Crédito educativo para estudios de maestría en el Perú con tasas preferenciales y condiciones flexibles.",
    beneficios: [
      "Tasas de interés preferenciales",
      "Plazos extendidos de pago",
      "Periodo de gracia",
      "Financiamiento hasta el 100%"
    ],
    requisitos: [
      "Título universitario",
      "Admisión a programa de maestría",
      "Capacidad de pago demostrable",
      "Avales según requerimiento"
    ],
    url: "https://www.pronabec.gob.pe/credito-maestria/",
    destino: "Perú"
  },
  {
    id: 3,
    titulo: "Intercambio Universidad de Sao Paulo - Brasil",
    tipo: "intercambio",
    organizacion: "UNMSM - USP",
    plazo: "Cierre: 21 Noviembre 2025",
    descripcion: "Programa de intercambio académico en la Universidad de Sao Paulo para estudiantes de pregrado.",
    beneficios: [
      "Estancia académica Febrero - Julio 2026",
      "Experiencia internacional",
      "Reconocimiento de créditos",
      "Inmersión cultural en Brasil"
    ],
    requisitos: [
      "Estudiante de pregrado UNMSM",
      "Buen rendimiento académico",
      "Nivel de portugués recomendado",
      "Documentación completa"
    ],
    url: "https://goo.su/rQ7HLJ",
    destino: "Brasil",
    fechaInicio: "Feb 2026",
    fechaFin: "Jul 2026"
  },
  {
    id: 4,
    titulo: "Beca de Posgrado Fulbright",
    tipo: "beca",
    organizacion: "Fulbright Perú",
    plazo: "Deadline: 27 Abril 2025",
    descripcion: "Beca de posgrado en universidades de Estados Unidos para profesionales peruanos con excelencia académica.",
    beneficios: [
      "Visa J1",
      "Estipendio por 21 meses",
      "Seguro médico ASPE por 2 años",
      "Orientación pre-partida",
      "Gateway virtual"
    ],
    requisitos: [
      "Excelencia académica comprobada",
      "TOEFL ITP + speaking o TOEFL iBT",
      "Potencial de contribución al desarrollo del Perú",
      "Profesional peruano"
    ],
    url: "https://www.fulbright.pe/becaposgradofulbright",
    destino: "Estados Unidos",
    fechaInicio: "27 Abr 2025"
  },
  {
    id: 5,
    titulo: "Voluntariados PROA",
    tipo: "voluntariado", 
    organizacion: "PROA UNMSM",
    plazo: "Convocatorias periódicas",
    descripcion: "Programas de voluntariado universitario para desarrollo social y comunitario.",
    beneficios: [
      "Certificación de voluntariado",
      "Experiencia en proyectos sociales",
      "Desarrollo de habilidades blandas",
      "Networking universitario"
    ],
    url: "https://www.unmsm.edu.pe/proa",
    destino: "Perú"
  },
  {
    id: 6,
    titulo: "Cursos Gratuitos OTI - CTIC UNI",
    tipo: "curso",
    organizacion: "CTIC UNI",
    plazo: "Inscripciones abiertas",
    descripcion: "Cursos gratuitos de tecnologías de información dirigidos por el Centro de Tecnologías de Información y Comunicaciones de la UNI.",
    beneficios: [
      "Certificación oficial CTIC UNI",
      "Formación en tecnologías actuales",
      "Docentes especializados",
      "Acceso a laboratorios"
    ],
    url: "https://ctic.uni.edu.pe/",
    destino: "Perú"
  },
  {
    id: 7,
    titulo: "Cisco Networking Academy",
    tipo: "curso",
    organizacion: "Cisco",
    plazo: "Inscripciones permanentes", 
    descripcion: "Cursos de networking, ciberseguridad y TI con certificación internacional de Cisco.",
    beneficios: [
      "Certificación Cisco reconocida mundialmente",
      "Formación práctica en TI",
      "Preparación para certificaciones CCNA",
      "Plataforma online disponible"
    ],
    url: "https://www.netacad.com/es/",
    destino: "Global"
  },
  {
    id: 8,
    titulo: "Beca Google Generation",
    tipo: "beca",
    organizacion: "Google",
    plazo: "15 Enero 2025",
    descripcion: "Beca completa para estudiantes de ciencias de la computación en países emergentes.",
    beneficios: [
      "Matrícula completa",
      "Mentoría Google", 
      "Estipendio mensual",
      "Networking global"
    ],
    url: "https://buildyourfuture.withgoogle.com/scholarships",
    destino: "Internacional"
  }
];

// Colores por tipo de oportunidad
const coloresTipo: { [key: string]: string } = {
  beca: 'bg-green-500/20 text-green-400 border-green-500',
  hackathon: 'bg-purple-500/20 text-purple-400 border-purple-500',
  intercambio: 'bg-blue-500/20 text-blue-400 border-blue-500',
  voluntariado: 'bg-orange-500/20 text-orange-400 border-orange-500',
  concurso: 'bg-red-500/20 text-red-400 border-red-500',
  curso: 'bg-indigo-500/20 text-indigo-400 border-indigo-500',
  credito: 'bg-amber-500/20 text-amber-400 border-amber-500',
  programa: 'bg-cyan-500/20 text-cyan-400 border-cyan-500'
};

// Iconos por tipo
const iconosTipo: { [key: string]: string } = {
  beca: '🎓',
  hackathon: '💻',
  intercambio: '🌎',
  voluntariado: '🤝',
  concurso: '🏆',
  curso: '📚',
  credito: '💰',
  programa: '🚀'
};

export default function OportunidadesPage() {
  const [oportunidadSeleccionada, setOportunidadSeleccionada] = useState<Oportunidad | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<string>('todos');

  const tiposUnicos = ['todos', ...new Set(oportunidades.map(op => op.tipo))];
  
  const oportunidadesFiltradas = filtroTipo === 'todos' 
    ? oportunidades 
    : oportunidades.filter(op => op.tipo === filtroTipo);

  return (
    <div className={`min-h-screen ${colores.fondo.primario} py-8`}>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className={estilos.titulo}>Oportunidades FISI</h1>
        <p className={estilos.parrafo}>
          Descubre becas, intercambios, cursos y programas para tu crecimiento académico y profesional.
        </p>

        {/* Filtros */}
        <div className="flex flex-wrap gap-4 mt-8 mb-8">
          {tiposUnicos.map(tipo => (
            <button
              key={tipo}
              onClick={() => setFiltroTipo(tipo)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filtroTipo === tipo
                  ? 'bg-blue-600 text-amber-50'
                  : 'bg-zinc-800 text-amber-200 hover:bg-zinc-700'
              }`}
            >
              {tipo === 'todos' ? 'Todos' : `${iconosTipo[tipo]} ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`}
            </button>
          ))}
        </div>

        {/* Grid de Oportunidades */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {oportunidadesFiltradas.map((oportunidad) => (
            <div
              key={oportunidad.id}
              className={`${estilos.tarjeta} cursor-pointer transform transition-all duration-300 hover:scale-105 hover:border-blue-400`}
              onClick={() => setOportunidadSeleccionada(oportunidad)}
            >
              <div className="flex justify-between items-start mb-3">
                <span className={`px-3 py-1 rounded-full text-sm border ${coloresTipo[oportunidad.tipo]}`}>
                  {iconosTipo[oportunidad.tipo]} {oportunidad.tipo.toUpperCase()}
                </span>
                <span className="text-sm text-amber-300 bg-amber-500/20 px-2 py-1 rounded">
                  {oportunidad.destino}
                </span>
              </div>

              <h3 className={`${estilos.subtitulo} mb-2 line-clamp-2`}>
                {oportunidad.titulo}
              </h3>
              
              <p className={`${colores.texto.cremaOscuro} text-sm mb-3 line-clamp-2`}>
                {oportunidad.descripcion}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-amber-400 font-semibold">
                  {oportunidad.organizacion}
                </span>
                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                  {oportunidad.plazo}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Detalles */}
        {oportunidadSeleccionada && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className={`${estilos.tarjeta} max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm border ${coloresTipo[oportunidadSeleccionada.tipo]}`}>
                    {iconosTipo[oportunidadSeleccionada.tipo]} {oportunidadSeleccionada.tipo.toUpperCase()}
                  </span>
                  <span className="ml-2 text-sm text-amber-300 bg-amber-500/20 px-2 py-1 rounded">
                    {oportunidadSeleccionada.destino}
                  </span>
                </div>
                <button
                  onClick={() => setOportunidadSeleccionada(null)}
                  className="text-amber-200 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <h2 className={estilos.titulo}>{oportunidadSeleccionada.titulo}</h2>
              
              <div className="mb-4">
                <p className={`${colores.texto.cremaOscuro} mb-2`}>
                  <strong>Organización:</strong> {oportunidadSeleccionada.organizacion}
                </p>
                <p className={`${colores.texto.cremaOscuro} mb-2`}>
                  <strong>Plazo:</strong> {oportunidadSeleccionada.plazo}
                </p>
                {oportunidadSeleccionada.fechaInicio && (
                  <p className={`${colores.texto.cremaOscuro} mb-2`}>
                    <strong>Duración:</strong> {oportunidadSeleccionada.fechaInicio} - {oportunidadSeleccionada.fechaFin}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <h3 className={estilos.subtitulo}>Descripción</h3>
                <p className={colores.texto.cremaOscuro}>{oportunidadSeleccionada.descripcion}</p>
              </div>

              <div className="mb-4">
                <h3 className={estilos.subtitulo}>Beneficios</h3>
                <ul className="list-disc list-inside space-y-1">
                  {oportunidadSeleccionada.beneficios.map((beneficio, index) => (
                    <li key={index} className={colores.texto.cremaOscuro}>{beneficio}</li>
                  ))}
                </ul>
              </div>

              {oportunidadSeleccionada.requisitos && (
                <div className="mb-6">
                  <h3 className={estilos.subtitulo}>Requisitos</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {oportunidadSeleccionada.requisitos.map((requisito, index) => (
                      <li key={index} className={colores.texto.cremaOscuro}>{requisito}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex gap-4">
                <a
                  href={oportunidadSeleccionada.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={estilos.botonPrimario}
                >
                  Más Información
                </a>
                <button
                  onClick={() => setOportunidadSeleccionada(null)}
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
            ¿Conoces más oportunidades? <a href="mailto:fisi@unmsm.edu.pe" className="text-blue-400 hover:underline">Contáctanos</a>
          </p>
        </div>
      </div>
    </div>
  );
}
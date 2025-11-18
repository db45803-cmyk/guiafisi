// src/app/faqs/page.tsx
"use client";

import { useState } from 'react';
import { estilos, colores } from '../componentes';

// Reemplaza ESTE LINK con tu Google Form real
const GOOGLE_FORM_URL = "https://forms.gle/J98EcPhRWMr2dDNWA";

interface FAQ {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    pregunta: "¿Cómo me matriculo por primera vez en la FISI?",
    respuesta: "El proceso de matrícula para nuevos estudiantes incluye: 1) Verificar tu vacante en el portal de admisión, 2) Pagar los derechos de matrícula, 3) Presentar documentación requerida en ventanilla, 4) Realizar tu horario en el sistema académico. Te recomendamos revisar el calendario académico en la página oficial.",
    categoria: "matricula"
  },
  {
    id: 2,
    pregunta: "¿Dónde está la oficina de trámites documentarios?",
    respuesta: "La oficina de trámites documentarios se encuentra en el pabellón A, primer piso, al lado de la secretaría académica. Horario de atención: Lunes a viernes de 8:00 am a 4:00 pm.",
    categoria: "ubicacion"
  },
  {
    id: 3,
    pregunta: "¿Qué horarios tiene la biblioteca de la FISI?",
    respuesta: "La biblioteca abre de lunes a viernes de 8:00 am a 8:00 pm, y los sábados de 9:00 am a 1:00 pm. Durante exámenes parciales y finales se extiende el horario hasta las 10:00 pm.",
    categoria: "servicios"
  },
  {
    id: 4,
    pregunta: "¿Cómo solicito una constancia de estudios?",
    respuesta: "Puedes solicitar constancias de estudios a través del portal académico MiSanMarcos, en la sección 'Trámites en Línea'. El documento estará disponible en 48 horas hábiles. Es gratuito para estudiantes regulares.",
    categoria: "tramites"
  },
  {
    id: 5,
    pregunta: "¿La FISI ofrece programas de intercambio?",
    respuesta: "Sí, la FISI tiene convenios con universidades internacionales para programas de intercambio. Puedes postular a través de la Oficina de Relaciones Internacionales de la UNMSM. Requisitos: tener buen rendimiento académico y cumplir con los requisitos del programa seleccionado.",
    categoria: "academico"
  },
  {
    id: 6,
    pregunta: "¿Dónde puedo encontrar los laboratorios de computación?",
    respuesta: "Los laboratorios de computación están ubicados en el pabellón nuevo, pisos 2 y 3. Horario de uso: 7:00 am a 9:00 pm. Debes presentar tu carnet de estudiante para acceder.",
    categoria: "ubicacion"
  }
];

const categorias = [
  { id: 'todos', nombre: 'Todas las categorías' },
  { id: 'matricula', nombre: 'Matrícula' },
  { id: 'tramites', nombre: 'Trámites' },
  { id: 'academico', nombre: 'Académico' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'ubicacion', nombre: 'Ubicación' }
];

export default function FAQsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos');
  const [faqAbierto, setFaqAbierto] = useState<number | null>(null);

  const filteredFAQs = faqs.filter(faq => {
    const coincideBusqueda = 
      faq.pregunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.respuesta.toLowerCase().includes(searchTerm.toLowerCase());
    
    const coincideCategoria = 
      categoriaSeleccionada === 'todos' || faq.categoria === categoriaSeleccionada;
    
    return coincideBusqueda && coincideCategoria;
  });

  const toggleFAQ = (id: number) => {
    setFaqAbierto(faqAbierto === id ? null : id);
  };

  return (
    <div className={`min-h-screen ${colores.fondo.primario} py-8`}>
      <div className="max-w-4xl mx-auto px-4">
        <h1 className={estilos.titulo}>Preguntas Frecuentes</h1>
        <p className={estilos.parrafo}>
          Encuentra respuestas rápidas a las dudas más comunes de la comunidad FISI.
        </p>

        {/* Búsqueda y Filtros */}
        <div className="grid md:grid-cols-2 gap-4 mt-8 mb-8">
          <div>
            <input
              type="text"
              placeholder="🔍 Buscar en FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-4 rounded-lg bg-zinc-800 text-amber-50 border border-zinc-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <select
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
              className="w-full p-4 rounded-lg bg-zinc-800 text-amber-50 border border-zinc-600 focus:border-blue-500 focus:outline-none"
            >
              {categorias.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lista de FAQs */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => (
            <div 
              key={faq.id} 
              className={`${estilos.tarjeta} cursor-pointer transition-all duration-300 ${
                faqAbierto === faq.id ? 'border-blue-400' : ''
              }`}
              onClick={() => toggleFAQ(faq.id)}
            >
              <div className="flex justify-between items-center">
                <h3 className={`${estilos.subtitulo} text-blue-400`}>
                  {faq.pregunta}
                </h3>
                <span className="text-2xl text-amber-200">
                  {faqAbierto === faq.id ? '−' : '+'}
                </span>
              </div>
              
              {faqAbierto === faq.id && (
                <div className="mt-4 pt-4 border-t border-zinc-700">
                  <p className={colores.texto.cremaOscuro}>{faq.respuesta}</p>
                  <span className="inline-block mt-3 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                    {
                      categorias.find(cat => cat.id === faq.categoria)?.nombre
                    }
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <p className={colores.texto.secundario}>
              No se encontraron resultados para "{searchTerm}"
            </p>
          </div>
        )}

        {/* Sección para hacer preguntas */}
        <div className={`${estilos.tarjetaAzul} mt-12 text-center`}>
          <h2 className={estilos.subtitulo}>¿No encontraste tu respuesta?</h2>
          <p className={`${colores.texto.cremaOscuro} mb-6`}>
            Envíanos tu pregunta y la agregaremos a las FAQs para ayudar a más estudiantes.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={estilos.botonPrimario}
          >
            📝 Hacer una Pregunta
          </a>
          <p className={`${colores.texto.secundario} text-sm mt-4`}>
            Revisaremos tu pregunta y la agregaremos a esta sección con su respuesta.
          </p>
        </div>

        {/* Información de contacto */}
        <div className="mt-8 text-center">
          <p className={colores.texto.secundario}>
            ¿Necesitas ayuda inmediata?{' '}
            <a href="mailto:fisi@unmsm.edu.pe" className="text-blue-400 hover:underline">
              Contáctanos directamente
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
// src/app/matricula/page.tsx
"use client";

import { useState } from 'react';
import { estilos, colores } from '../componentes';

interface GuiaTramite {
  id: number;
  titulo: string;
  descripcion: string;
  pasos: string[];
  documentosRequeridos: string[];
  duracionEstimada: string;
  oficinaResponsable: string;
  enlace?: string;
}

export default function MatriculaPage() {
  const [guiaAbierta, setGuiaAbierta] = useState<number | null>(null);

  const guiasTramites: GuiaTramite[] = [
    {
      id: 1,
      titulo: "Matrícula Regular - Primer Ingreso",
      descripcion: "Proceso completo de matrícula para estudiantes que ingresan por primera vez a la FISI.",
      pasos: [
        "Verificar asignación de vacante en el portal de admisión",
        "Realizar pago de derechos de matrícula en el banco especificado",
        "Presentar documentación completa en ventanilla única",
        "Realizar registro de huellas dactilares",
        "Obtener carnet universitario",
        "Realizar horario en el sistema académico"
      ],
      documentosRequeridos: [
        "DNI original y copia",
        "Voucher de pago de matrícula",
        "Certificado de estudios secundarios legalizado",
        "4 fotografías tamaño carnet",
        "Constancia de ingreso (proporcionada por admisión)"
      ],
      duracionEstimada: "2-3 días hábiles",
      oficinaResponsable: "Oficina de Admisión - Pabellón A, 1er piso"
    },
    {
      id: 2,
      titulo: "Matrícula Regular - Alumnos Regulares",
      descripcion: "Proceso de matrícula para estudiantes que continúan sus estudios en ciclos regulares.",
      pasos: [
        "Revisar calendario académico en MiSanMarcos",
        "Verificar estado de deudas en tesorería",
        "Realizar pre-matrícula en el sistema académico",
        "Confirmar matrícula en el periodo establecido",
        "Realizar ajustes de horario si es necesario"
      ],
      documentosRequeridos: [
        "Carnet universitario vigente",
        "Voucher de pago al día",
        "Constancia de no adeudo (opcional)"
      ],
      duracionEstimada: "1 día hábil",
      oficinaResponsable: "Secretaría Académica - Pabellón A, 1er piso"
    },
    {
      id: 3,
      titulo: "Constancia de Estudios",
      descripcion: "Solicitud de constancia que acredita condición de estudiante regular.",
      pasos: [
        "Ingresar a MiSanMarcos con tu usuario y contraseña",
        "Seleccionar 'Trámites en Línea'",
        "Elegir 'Constancia de Estudios'",
        "Verificar datos y confirmar solicitud",
        "Descargar constancia en 48 horas hábiles"
      ],
      documentosRequeridos: [
        "Usuario y contraseña de MiSanMarcos",
        "Carnet universitario (para verificación)"
      ],
      duracionEstimada: "48 horas hábiles",
      oficinaResponsable: "Sistema en línea - MiSanMarcos",
      enlace: "https://misanmarcos.unmsm.edu.pe"
    },
    {
      id: 4,
      titulo: "Solicitud de Silabo",
      descripcion: "Obtención del silabo de cursos para revisión de contenidos.",
      pasos: [
        "Consultar con el profesor del curso",
        "Solicitar en secretaría académica",
        "Recibir silabo físico o digital",
        "Verificar contenidos y evaluación"
      ],
      documentosRequeridos: [
        "Carnet universitario",
        "Lista de cursos matriculados"
      ],
      duracionEstimada: "1-2 días hábiles",
      oficinaResponsable: "Secretaría Académica - Pabellón A, 1er piso"
    },
    {
      id: 5,
      titulo: "Cambio de Horario",
      descripcion: "Procedimiento para realizar cambios en el horario académico.",
      pasos: [
        "Revisar disponibilidad de secciones",
        "Solicitar formato en secretaría académica",
        "Obtener aprobación del jefe de práctica",
        "Presentar formato firmado",
        "Realizar cambio en sistema"
      ],
      documentosRequeridos: [
        "Carnet universitario",
        "Formato de cambio de horario",
        "Justificación por escrito"
      ],
      duracionEstimada: "3-5 días hábiles",
      oficinaResponsable: "Secretaría Académica - Pabellón A, 1er piso"
    },
    {
      id: 6,
      titulo: "Retiro de Curso",
      descripcion: "Proceso para retirarse oficialmente de un curso matriculado.",
      pasos: [
        "Solicitar formato en secretaría académica",
        "Obtener firma del profesor del curso",
        "Obtener firma del coordinador académico",
        "Presentar formato completo",
        "Verificar actualización en récord"
      ],
      documentosRequeridos: [
        "Carnet universitario",
        "Formato de retiro de curso",
        "Justificación académica"
      ],
      duracionEstimada: "5-7 días hábiles",
      oficinaResponsable: "Secretaría Académica - Pabellón A, 1er piso"
    }
  ];

  const toggleGuia = (id: number) => {
    setGuiaAbierta(guiaAbierta === id ? null : id);
  };

  return (
    <div className={`min-h-screen ${colores.fondo.primario} py-8`}>
      <div className="max-w-6xl mx-auto px-4">
        <h1 className={estilos.titulo}>Guías y Trámites Académicos</h1>
        <p className={estilos.parrafo}>
          Encuentra guías paso a paso para todos tus trámites académicos en la FISI. 
          Desde matrícula hasta trámites especiales.
        </p>

        <div className="grid lg:grid-cols-4 gap-8 mt-12">
          {/* Contenido Principal */}
          <div className="lg:col-span-3">
            {/* Sección de Guías Escritas */}
            <div className={estilos.tarjeta}>
              <h2 className={estilos.subtitulo}>📋 Guías de Trámites Detalladas</h2>
              <p className={`${colores.texto.cremaOscuro} mb-6`}>
                Selecciona cualquier trámite para ver la guía completa paso a paso.
              </p>

              <div className="space-y-4">
                {guiasTramites.map((guia) => (
                  <div 
                    key={guia.id}
                    className={`border rounded-lg transition-all duration-300 cursor-pointer ${
                      guiaAbierta === guia.id 
                        ? 'border-blue-400 bg-blue-500/10' 
                        : 'border-zinc-700 hover:border-zinc-500'
                    }`}
                    onClick={() => toggleGuia(guia.id)}
                  >
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-amber-50 text-lg">
                            {guia.titulo}
                          </h3>
                          <p className={`${colores.texto.cremaOscuro} mt-1`}>
                            {guia.descripcion}
                          </p>
                          
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded">
                              ⏱️ {guia.duracionEstimada}
                            </span>
                            <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                              🏢 {guia.oficinaResponsable}
                            </span>
                          </div>
                        </div>
                        <span className="text-2xl text-amber-200 ml-4">
                          {guiaAbierta === guia.id ? '−' : '+'}
                        </span>
                      </div>

                      {guiaAbierta === guia.id && (
                        <div className="mt-4 pt-4 border-t border-zinc-700 space-y-4">
                          {/* Pasos */}
                          <div>
                            <h4 className="font-semibold text-amber-50 mb-2">📝 Pasos a Seguir:</h4>
                            <ol className="list-decimal list-inside space-y-2">
                              {guia.pasos.map((paso, index) => (
                                <li key={index} className={colores.texto.cremaOscuro}>
                                  {paso}
                                </li>
                              ))}
                            </ol>
                          </div>

                          {/* Documentos */}
                          <div>
                            <h4 className="font-semibold text-amber-50 mb-2">📄 Documentos Requeridos:</h4>
                            <ul className="list-disc list-inside space-y-1">
                              {guia.documentosRequeridos.map((doc, index) => (
                                <li key={index} className={colores.texto.cremaOscuro}>
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Enlace si existe */}
                          {guia.enlace && (
                            <div className="pt-2">
                              <a
                                href={guia.enlace}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold"
                              >
                                🌐 Acceder al sistema en línea
                                <span>→</span>
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checklist de Matrícula */}
            <div className={estilos.tarjeta + " mt-8"}>
              <h2 className={estilos.subtitulo}>✅ Checklist de Matrícula</h2>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <h4 className="font-semibold text-amber-50 mb-3">Antes de la Matrícula</h4>
                  <ul className="space-y-2">
                    {[
                      "Verificar calendario académico",
                      "Revisar estado de deudas",
                      "Confirmar cursos disponibles", 
                      "Preparar documentación",
                      "Revisar horarios tentativos"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-4 h-4 border border-amber-400 rounded"></div>
                        <span className={colores.texto.cremaOscuro}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-50 mb-3">Después de la Matrícula</h4>
                  <ul className="space-y-2">
                    {[
                      "Verificar horario en sistema",
                      "Confirmar matrícula en cursos",
                      "Obtener constancia de matrícula",
                      "Revisar silabos de cursos",
                      "Unirse a grupos de clase"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-4 h-4 border border-amber-400 rounded"></div>
                        <span className={colores.texto.cremaOscuro}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Placeholder Videos */}
            <div className={estilos.tarjeta}>
              <h2 className={estilos.subtitulo}>📹 Video Tutoriales</h2>
              <p className={`${colores.texto.cremaOscuro} mb-4`}>
                Próximamente: Tutoriales en video de todos los trámites
              </p>
              <div className="space-y-4">
                <div className="bg-zinc-700 h-32 rounded-lg flex items-center justify-center">
                  <p className={colores.texto.secundario}>🎥 Matrícula Online</p>
                </div>
                <div className="bg-zinc-700 h-32 rounded-lg flex items-center justify-center">
                  <p className={colores.texto.secundario}>🎥 Constancia de Estudios</p>
                </div>
                <div className="bg-zinc-700 h-32 rounded-lg flex items-center justify-center">
                  <p className={colores.texto.secundario}>🎥 Cambio de Horario</p>
                </div>
              </div>
            </div>

            {/* Enlaces Rápidos */}
            <div className={estilos.tarjeta}>
              <h2 className={estilos.subtitulo}>🔗 Enlaces Útiles</h2>
              <div className="space-y-2 mt-3">
                {[
                  { nombre: "MiSanMarcos", url: "https://misanmarcos.unmsm.edu.pe" },
                  { nombre: "Calendario Académico", url: "https://unmsm.edu.pe/calendario" },
                  { nombre: "Reglamento de Estudios", url: "https://unmsm.edu.pe/reglamentos" },
                  { nombre: "Sistema de Bibliotecas", url: "https://sisbib.unmsm.edu.pe" }
                ].map((enlace, index) => (
                  <a
                    key={index}
                    href={enlace.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    → {enlace.nombre}
                  </a>
                ))}
              </div>
            </div>

            {/* Publicidad */}
            <div className={estilos.tarjetaAzul}>
              <p className={colores.texto.secundario + " text-center"}>
                📢 Espacio publicitario
              </p>
            </div>
          </div>
        </div>

        {/* Contacto de Emergencia */}
        <div className={`${estilos.tarjeta} mt-8 text-center`}>
          <h3 className={estilos.subtitulo}>¿Problemas con tu trámite?</h3>
          <p className={colores.texto.cremaOscuro}>
            Contacta a la secretaría académica:{" "}
            <a href="mailto:secretaria.academica@fisi.edu.pe" className="text-blue-400 hover:underline">
              secretaria.academica@fisi.edu.pe
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
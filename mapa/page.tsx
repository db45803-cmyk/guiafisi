// src/app/mapa/page.tsx
"use client";
import { estilos, colores } from '../componentes';
import dynamic from 'next/dynamic';

// Cargar el mapa dinámicamente para evitar problemas de SSR
const MapaFISICompleto = dynamic(() => import('./MapaFISICompleto'), {
  ssr: false,
  loading: () => (
    <div className={`${estilos.tarjeta} h-96 flex items-center justify-center`}>
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className={`${colores.texto.cremaOscuro} mt-4`}>Cargando mapa interactivo...</p>
      </div>
    </div>
  )
});

export default function MapaPage() {
  return (
    <div className={`min-h-screen ${colores.fondo.primario} py-8`}>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className={estilos.titulo}>Mapa Interactivo FISI</h1>
        <p className={estilos.parrafo}>
          Explora toda la facultad con nuestro mapa interactivo. Controla capas, haz zoom y descubre cada espacio.
        </p>

        <div className="grid lg:grid-cols-4 gap-8 mt-12">
          {/* Mapa Principal */}
          <div className="lg:col-span-3">
            <div className={estilos.tarjeta}>
              <h2 className={estilos.subtitulo}>🗺️ Mapa Interactivo Completo</h2>
              <MapaFISICompleto />
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <p className={colores.texto.cremaOscuro}>
                  💡 <strong>Usa el control de capas</strong> (arriba a la derecha) para mostrar/ocultar áreas
                </p>
                <p className={colores.texto.cremaOscuro}>
                  🎯 <strong>Haz clic en cualquier área</strong> para ver información detallada
                </p>
              </div>
            </div>
          </div>

          {/* Panel de Información */}
          <div className="space-y-6">
            <div className={estilos.tarjeta}>
              <h3 className={estilos.subtitulo}>🎮 Controles del Mapa</h3>
              <div className="space-y-3 mt-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-400">📍</span>
                  <div>
                    <p className={colores.texto.cremaOscuro + " font-semibold"}>Control de Capas</p>
                    <p className={colores.texto.secundario + " text-sm"}>Activa/desactiva pisos y áreas</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-400">🔍</span>
                  <div>
                    <p className={colores.texto.cremaOscuro + " font-semibold"}>Zoom</p>
                    <p className={colores.texto.secundario + " text-sm"}>Usa rueda del mouse o botones +/-</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-400">🖱️</span>
                  <div>
                    <p className={colores.texto.cremaOscuro + " font-semibold"}>Navegación</p>
                    <p className={colores.texto.secundario + " text-sm"}>Arrastra para mover el mapa</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={estilos.tarjeta}>
              <h3 className={estilos.subtitulo}>📍 Cómo Llegar</h3>
              <div className="mt-4 space-y-3">
                <p className={colores.texto.cremaOscuro}>
                  <strong>Facultad de Ingeniería de Sistemas e Informática</strong>
                </p>
                <p className={colores.texto.secundario + " text-sm"}>
                  Ciudad Universitaria, Av. Venezuela cdra. 34, Lima
                </p>
                <button 
                  className={`${estilos.botonPrimario} w-full`}
                  onClick={() => window.open('https://maps.google.com/?q=Facultad+de+Ingeniería+de+Sistemas+e+Informática+UNMSM', '_blank')}
                >
                  Abrir en Google Maps
                </button>
              </div>
            </div>

            {/* Publicidad */}
            <div className={estilos.tarjetaAzul}>
              <p className={colores.texto.secundario + " text-center text-sm"}>
                📢 Espacio publicitario
              </p>
            </div>
          </div>
        </div>

        {/* Información Adicional */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className={estilos.tarjeta}>
            <h3 className={estilos.subtitulo}>🏗️ Estructura FISI</h3>
            <ul className={`${colores.texto.cremaOscuro} space-y-2 mt-2`}>
              <li>• <strong>Antiguo Pabellón</strong> - Aulas principales</li>
              <li>• <strong>Nuevo Pabellón</strong> - Laboratorios modernos</li>
              <li>• <strong>Biblioteca</strong> - Sala de estudio e investigación</li>
              <li>• <strong>3 Pisos</strong> de instalaciones académicas</li>
            </ul>
          </div>

          <div className={estilos.tarjeta}>
            <h3 className={estilos.subtitulo}>🎯 Áreas Clave</h3>
            <ul className={`${colores.texto.cremaOscuro} space-y-2 mt-2`}>
              <li>• <strong>Auditorio</strong> - Eventos y conferencias</li>
              <li>• <strong>Cancha Sintética</strong> - Deportes y recreación</li>
              <li>• <strong>Quiosco</strong> - Alimentación y descanso</li>
              <li>• <strong>Áreas Verdes</strong> - Espacios de esparcimiento</li>
            </ul>
          </div>

          <div className={estilos.tarjeta}>
            <h3 className={estilos.subtitulo}>ℹ️ Información Útil</h3>
            <ul className={`${colores.texto.cremaOscuro} space-y-2 mt-2`}>
              <li>• <strong>Horario:</strong> 7:00 am - 9:00 pm</li>
              <li>• <strong>Teléfono:</strong> (01) 619-7000</li>
              <li>• <strong>Email:</strong> fisi@unmsm.edu.pe</li>
              <li>• <strong>Web:</strong> fisi.uni.edu.pe</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
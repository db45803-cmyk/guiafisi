// src/app/componentes.tsx - ARCHIVO CENTRAL CON COLORES AZUL, NEGRO Y CREMA
export const colores = {
  fondo: {
    primario: 'bg-black',
    secundario: 'bg-zinc-900',
    tarjeta: 'bg-zinc-800/80',
    azul: 'bg-blue-900/20'
  },
  texto: {
    primario: 'text-amber-50',
    secundario: 'text-amber-100',
    destacado: 'text-blue-400',
    cremaOscuro: 'text-amber-200'
  },
  bordes: {
    primario: 'border-zinc-700',
    azul: 'border-blue-500',
    crema: 'border-amber-200'
  },
  gradientes: {
    azul: 'from-blue-600 to-blue-800',
    azulHover: 'from-blue-700 to-blue-900',
    cremaAzul: 'from-amber-200 to-blue-400'
  },
  botones: {
    primario: 'bg-blue-600 hover:bg-blue-700 text-amber-50',
    secundario: 'bg-transparent border border-amber-200 text-amber-200 hover:bg-amber-200 hover:text-black'
  }
};

export const estilos = {
  botonPrimario: `${colores.botones.primario} px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`,
  botonSecundario: `${colores.botones.secundario} px-6 py-3 rounded-lg font-semibold transition-all duration-300`,
  tarjeta: `${colores.fondo.tarjeta} ${colores.bordes.primario} border rounded-xl p-6 shadow-lg backdrop-blur-sm`,
  tarjetaAzul: `${colores.fondo.azul} ${colores.bordes.azul} border rounded-xl p-6 shadow-lg`,
  titulo: `${colores.texto.primario} text-4xl font-bold mb-6 bg-gradient-to-r ${colores.gradientes.cremaAzul} bg-clip-text text-transparent`,
  subtitulo: `${colores.texto.primario} text-2xl font-semibold mb-4`,
  parrafo: `${colores.texto.cremaOscuro} text-lg leading-relaxed`,
  seccion: 'py-16 px-4 max-w-6xl mx-auto',
  hero: 'min-h-screen flex items-center justify-center text-center px-4'
};
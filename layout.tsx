// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import Navigation from './componentes/Navigation';

export const metadata: Metadata = {
  title: 'Guía FISI - Facultad de Ingeniería de Sistemas',
  description: 'Guía digital para estudiantes de la FISI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-zinc-950 text-stone-200 min-h-screen">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
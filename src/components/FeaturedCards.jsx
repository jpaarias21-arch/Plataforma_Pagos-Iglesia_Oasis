import React from 'react';
import FeaturedCards from '../../components/FeaturedCards'; // Ajusta la ruta según tu carpeta

export default function HomePage() {
  return (
    <div className="space-y-4">
      {/* Otros componentes o banner */}
      
      {/* Bloque de tarjetas corregido */}
      <FeaturedCards />

      {/* Resto de contenido */}
    </div>
  );
}
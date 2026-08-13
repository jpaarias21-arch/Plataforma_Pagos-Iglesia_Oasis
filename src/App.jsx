import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 flex justify-center items-center md:py-6">
        <div className="w-full max-w-md bg-white min-h-screen md:min-h-[844px] md:max-h-[900px] md:rounded-3xl shadow-2xl overflow-y-auto hide-scrollbar relative">
          
          {/* Rutas principales de la app */}
          <AppRoutes />
          
        </div>
      </div>
    </BrowserRouter>
  );
}
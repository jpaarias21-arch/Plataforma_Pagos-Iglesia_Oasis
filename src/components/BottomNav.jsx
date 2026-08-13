// src/components/BottomNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  const navItems = [
    { label: 'Inicio', icon: 'home', to: '/' },
    { label: 'Retiros', icon: 'event', to: '/withdrawals' },
    { label: 'Registro', icon: 'how_to_reg', to: '/verify' },
    { label: 'Perfil', icon: 'person', to: '/profile' },
  ];

  return (
    <nav className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center text-xs font-medium transition-colors ${
              isActive ? 'text-blue-900 font-bold' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          <span className="material-symbols-outlined text-2xl">{item.icon}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
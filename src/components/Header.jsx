import React from 'react';
import { Menu, X, Waves } from 'lucide-react';

export const Header = ({ currentRoute, onNavigate, isMobileMenuOpen, onToggleMobileMenu }) => {
  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/actividades', label: 'Actividades' },
    { path: '/aprende', label: 'Aprende' },
    { path: '/multimedia', label: 'Multimedia' },
    { path: '/mapa', label: 'Mapa' },
    { path: '/acerca', label: 'Acerca' }
  ];

  return (
    <header className="bg-white shadow-sm border-b border-sky-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('/')}
          >
            <div className="p-2 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-lg group-hover:scale-105 transition-transform">
              <Waves className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Río Cañaveralejo</h1>
              <p className="text-xs text-gray-600 hidden sm:block">Cuidemos nuestro río</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1" role="navigation" aria-label="Navegación principal">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentRoute === item.path
                    ? 'bg-sky-100 text-sky-700'
                    : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50'
                }`}
                aria-current={currentRoute === item.path ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-sky-600 hover:bg-sky-50 transition-colors"
            aria-label="Abrir menú de navegación"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-2" role="navigation" aria-label="Navegación móvil">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    onNavigate(item.path);
                    onToggleMobileMenu();
                  }}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === item.path
                      ? 'bg-sky-100 text-sky-700'
                      : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50'
                  }`}
                  aria-current={currentRoute === item.path ? 'page' : undefined}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
import React from 'react';
import { Heart, Github, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Río Cañaveralejo</h3>
            <p className="text-sm leading-relaxed">
              Plataforma educativa dedicada a promover la conciencia ciudadana y el cuidado 
              del Río Cañaveralejo en Cali, Colombia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#/actividades" className="hover:text-sky-300 transition-colors">Actividades</a></li>
              <li><a href="#/aprende" className="hover:text-sky-300 transition-colors">Aprende</a></li>
              <li><a href="#/multimedia" className="hover:text-sky-300 transition-colors">Multimedia</a></li>
              <li><a href="#/mapa" className="hover:text-sky-300 transition-colors">Mapa Interactivo</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contribuye</h3>
            <p className="text-sm mb-4">
              ¿Tienes información, fotos o historias sobre el río? ¡Compártelas con nosotros!
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
              <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                <Github className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; 2025 Río Cañaveralejo. Proyecto educativo para la comunidad.
          </p>
          <p className="text-sm flex items-center mt-2 sm:mt-0">
            Hecho con <Heart className="w-4 h-4 text-red-400 mx-1" /> para Cali
          </p>
        </div>
      </div>
    </footer>
  );
};
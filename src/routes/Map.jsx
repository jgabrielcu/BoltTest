import React, { useState } from 'react';
import { MapPin, Navigation, Info, ExternalLink } from 'lucide-react';
import { puntosInteres } from '../data/riverPath.js';

export const Map = () => {

  const openInOpenStreetMap = (lat, lng, name) => {
    const url = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=16#map=16/${lat}/${lng}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mapa Interactivo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explora el recorrido completo del Río Cañaveralejo desde su nacimiento hasta su desembocadura.
          </p>
          <div className="mt-4 text-sm text-gray-500">
            <span className="font-medium">12.5 km</span> desde los Farallones hasta el Canal Interceptor Sur
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-sky-600" />
              <span className="text-sm font-medium text-gray-700">Recorrido del Río</span>
              <span className="text-xs text-gray-500">12.5 km desde los Farallones hasta el Canal Interceptor Sur</span>
            </div>
            
            <div>
              <a
                href="https://nominatim.openstreetmap.org/ui/search.html?q=rio+ca%C3%B1averalejo&viewbox=-76.56349%2C3.41871%2C-76.53325%2C3.40633&accept-language=es-419%2Ces"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Ver Recorrido Completo</span>
              </a>
            </div>
          </div>
        </div>

        {/* OpenStreetMap Embed */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-76.5745%2C3.4395%2C-76.5445%2C3.4516&layer=mapnik&marker=3.4455%2C-76.5560"
            width="100%"
            height="500"
            style={{ border: 0 }}
            loading="lazy"
            title="Mapa del Río Cañaveralejo en OpenStreetMap"
            className="w-full"
          />
          
          <div className="p-4 bg-sky-50 border-t border-sky-200">
            <div className="flex items-start space-x-2">
              <Info className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-sky-800">
                <p className="mb-2">
                  <strong>Mapa Interactivo:</strong> Haz clic en "Ver Recorrido Completo" para explorar 
                  el río con herramientas de búsqueda avanzadas y vista satelital.
                </p>
                <p>
                  <strong>Disclaimer:</strong> Este trazado es referencial y se utiliza únicamente con fines educativos. 
                  Las coordenadas pueden no reflejar exactamente el recorrido actual del río.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Puntos de Interés Section - Always Visible */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Puntos de Interés</h2>
            <p className="text-sm text-gray-600">
              Explora los puntos clave a lo largo del recorrido del río
            </p>
          </div>
          
          <div className="space-y-4">
            {Object.entries(puntosInteres).map(([key, punto]) => (
              <div key={key} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                      style={{ backgroundColor: punto.color }}
                    >
                      {punto.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{punto.name}</h3>
                        <span 
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{ 
                            backgroundColor: `${punto.color}20`, 
                            color: punto.color 
                          }}
                        >
                          {punto.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {punto.description}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => openInOpenStreetMap(punto.position.lat, punto.position.lng, punto.name)}
                    className="flex-shrink-0 ml-4 inline-flex items-center space-x-1 px-3 py-2 text-sm border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Ver en Mapa</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attribution and Credits */}
        <div className="bg-gray-100 rounded-xl p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Agradecimientos</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                Los mapas son proporcionados por{' '}
                <a 
                  href="https://www.openstreetmap.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-600 hover:text-sky-700 font-medium"
                >
                  OpenStreetMap
                </a>
                {' '}y sus colaboradores bajo la licencia{' '}
                <a 
                  href="https://www.openstreetmap.org/copyright" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-600 hover:text-sky-700 font-medium"
                >
                  Open Database License (ODbL)
                </a>
              </p>
              <p>
                Datos geográficos del Río Cañaveralejo basados en información del Plan de Ordenamiento Territorial de Cali 
                y estudios ambientales de la Universidad del Valle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Play, Volume2, Image, Filter } from 'lucide-react';
import { MediaCard } from '../components/MediaCard.jsx';
import { mediaLibrary } from '../data/media.js';

export const Multimedia = () => {
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredMedia = mediaLibrary.filter(media => 
    typeFilter === 'all' || media.type === typeFilter
  );

  const getMediaTypeCounts = () => {
    const counts = { all: mediaLibrary.length };
    ['video', 'audio', 'infografia'].forEach(type => {
      counts[type] = mediaLibrary.filter(m => m.type === type).length;
    });
    return counts;
  };

  const counts = getMediaTypeCounts();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Biblioteca Multimedia
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explora videos, audios e infografías educativas sobre el Río Cañaveralejo y su ecosistema.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filtrar por tipo:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'Todo', icon: null, count: counts.all },
              { value: 'video', label: 'Videos', icon: Play, count: counts.video }
            ].map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.value}
                  onClick={() => setTypeFilter(filter.value)}
                  className={`inline-flex items-center space-x-2 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
                    typeFilter === filter.value
                      ? 'bg-sky-100 text-sky-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-pressed={typeFilter === filter.value}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{filter.label}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    typeFilter === filter.value ? 'bg-sky-200' : 'bg-gray-200'
                  }`}>
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Media Grid */}
        {filteredMedia.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedia.map((media) => (
              <MediaCard key={media.id} media={media} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-gray-400 mb-4">
              <Image className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay contenido de este tipo
            </h3>
            <p className="text-gray-600">
              Selecciona otro filtro para ver más contenido multimedia.
            </p>
          </div>
        )}

        {/* Educational Note */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-amber-800 mb-2">📚 Nota Educativa</h3>
          <p className="text-amber-700 leading-relaxed">
            Este contenido multimedia ha sido creado con fines educativos para sensibilizar sobre la importancia 
            del Río Cañaveralejo. Cada recurso busca generar una conexión emocional y un mayor entendimiento 
            sobre la necesidad de proteger este ecosistema urbano.
          </p>
        </div>
      </div>
    </div>
  );
};
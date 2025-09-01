import React from 'react';
import { Play, Volume2, Image, Clock } from 'lucide-react';

export const MediaCard = ({ media }) => {
  const getIcon = () => {
    switch (media.type) {
      case 'video': return <Play className="w-5 h-5" />;
      case 'audio': return <Volume2 className="w-5 h-5" />;
      case 'infografia': return <Image className="w-5 h-5" />;
      default: return null;
    }
  };

  const getTypeColor = () => {
    switch (media.type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'audio': return 'bg-purple-100 text-purple-700';
      case 'infografia': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Media Content */}
      <div className="aspect-video bg-gray-100 relative">
        {media.type === 'video' && !media.isYoutube && (
          <video
            controls
            className="w-full h-full object-cover"
            preload="metadata"
            aria-label={`Video: ${media.title}`}
          >
            <source src={media.src} type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
          </video>
        )}
        
        {media.type === 'video' && media.isYoutube && (
          <iframe
            src={media.src}
            title={media.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        
        {media.type === 'audio' && (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-400 to-purple-600">
            <Volume2 className="w-16 h-16 text-white opacity-80" />
          </div>
        )}
        
        {media.type === 'infografia' && (
          <img
            src={media.src}
            alt={media.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      {/* Card Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor()}`}>
            {getIcon()}
            <span className="capitalize">{media.type}</span>
          </span>
          
          {media.duration && (
            <span className="inline-flex items-center space-x-1 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{media.duration}</span>
            </span>
          )}
        </div>

        <h3 className="font-medium text-gray-900 mb-2 leading-snug">
          {media.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 leading-relaxed">
          {media.description}
        </p>
        
        {/* Credits */}
        {media.credits && (
          <p className="text-xs text-gray-500 mb-3 italic">
            Créditos: {media.credits}
          </p>
        )}

        {/* Audio player for audio type */}
        {media.type === 'audio' && (
          <audio 
            controls 
            className="w-full mb-3"
            preload="metadata"
            aria-label={`Audio: ${media.title}`}
          >
            <source src={media.src} type="audio/mpeg" />
            Tu navegador no soporta la reproducción de audio.
          </audio>
        )}

        {/* Tags */}
        {media.tags && media.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {media.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
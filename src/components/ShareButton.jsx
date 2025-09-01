import React from 'react';
import { Share2, Copy } from 'lucide-react';
import { showToast } from '../utils/toast.js';

export const ShareButton = ({ title, text, url = window.location.href }) => {
  const handleShare = async () => {
    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url
        });
        showToast('Contenido compartido exitosamente', 'success');
      } catch (error) {
        if (error.name !== 'AbortError') {
          fallbackShare();
        }
      }
    } else {
      fallbackShare();
    }
  };

  const fallbackShare = async () => {
    try {
      await navigator.clipboard.writeText(url);
      showToast('Enlace copiado al portapapeles', 'success');
    } catch (error) {
      showToast('No se pudo copiar el enlace', 'error');
    }
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center space-x-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
      aria-label="Compartir contenido"
    >
      {navigator.share ? <Share2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      <span>Compartir</span>
    </button>
  );
};
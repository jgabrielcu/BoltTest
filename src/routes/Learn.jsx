import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { riverInfo } from '../data/info.js';

export const Learn = ({ onNavigate }) => {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionKey) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Conoce el Río Cañaveralejo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre la historia, características y problemáticas de uno de los ecosistemas más importantes de Cali.
          </p>
        </div>

        {/* Info Sections */}
        <div className="space-y-6">
          {Object.entries(riverInfo).map(([key, section]) => {
            const isExpanded = expandedSections[key];
            
            return (
              <div key={key} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleSection(key)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  aria-expanded={isExpanded}
                  aria-controls={`section-${key}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{section.emoji}</span>
                    <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {isExpanded && (
                  <div id={`section-${key}`} className="px-6 pb-6">
                    <div className="space-y-4">
                      {section.content.map((paragraph, index) => (
                        <p key={index} className="text-gray-700 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    
                    {/* Call to Action for relevant activities */}
                    {key === 'consejos' && (
                      <div className="mt-6 p-4 bg-sky-50 rounded-lg border border-sky-200">
                        <p className="text-sky-800 text-sm mb-3">
                          ¿Listo para poner estos consejos en práctica?
                        </p>
                        <button
                          onClick={() => onNavigate('/actividades')}
                          className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors text-sm"
                        >
                          <span>Ver Actividades</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Resources */}
        <div className="mt-12 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">¿Quieres saber más?</h2>
          <p className="text-sky-100 mb-6 max-w-2xl mx-auto">
            Explora nuestra biblioteca multimedia con videos, audios e infografías educativas sobre el río.
          </p>
          <button
            onClick={() => onNavigate('/multimedia')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-sky-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            <span>Explorar Multimedia</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
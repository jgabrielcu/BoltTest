import React from 'react';
import { Heart, Users, BookOpen, Github, Mail } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Acerca del Proyecto
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conoce más sobre esta iniciativa educativa y cómo puedes contribuir a la conservación del Río Cañaveralejo.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Misión</h2>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
              Promover la conciencia ciudadana sobre la importancia del Río Cañaveralejo como ecosistema vital 
              para Cali, facilitando la participación activa de la comunidad en su conservación y restauración 
              a través de la educación y la acción colectiva.
            </p>
          </div>
        </div>

        {/* Project Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-sky-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Comunidad</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Esta plataforma es un espacio colaborativo donde estudiantes, vecinos y organizaciones 
              pueden coordinar esfuerzos para la protección del río.
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Educación</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Proporcionamos información precisa y actualizada sobre la historia, ecología y 
              problemáticas del Río Cañaveralejo.
            </p>
          </div>
        </div>

        {/* Credits */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Créditos y Fuentes</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Fuentes de Información:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Plan de Ordenamiento Territorial (POT) - Municipio de Cali</li>
                <li>• Estudios ambientales de la Universidad del Valle</li>
                <li>• Corporación Autónoma Regional del Valle del Cauca (CVC)</li>
                <li>• Testimonios de la comunidad local</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Desarrollo:</h3>
              <p className="text-sm">
                Proyecto educativo desarrollado con React, TailwindCSS y tecnologías web modernas. 
                Diseñado para ser accesible y funcional en todos los dispositivos.
              </p>
            </div>
          </div>
        </div>

        {/* Contribute */}
        <div className="bg-gradient-to-r from-sky-500 to-emerald-500 rounded-xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">¿Cómo Contribuir?</h2>
          <p className="text-sky-100 mb-6 max-w-2xl mx-auto">
            Tu participación es fundamental para enriquecer este proyecto. Comparte historias, fotografías, 
            datos ambientales o sugerencias de mejora.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center space-x-2 px-4 py-2 bg-white/20 rounded-lg">
              <Mail className="w-4 h-4" />
              <span className="text-sm">contacto@canaveralejo.org</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white/20 rounded-lg">
              <Github className="w-4 h-4" />
              <span className="text-sm">github.com/canaveralejo</span>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-white/20">
            <p className="text-sm text-sky-100">
              Este es un proyecto educativo sin fines de lucro para el beneficio de la comunidad caleña.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
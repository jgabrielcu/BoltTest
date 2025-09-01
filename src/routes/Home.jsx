import React from 'react';
import { ArrowRight, Droplets, Users, BookOpen } from 'lucide-react';
import { ShareButton } from '../components/ShareButton.jsx';

export const Home = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Cuidemos el
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-emerald-500">
              Río Cañaveralejo
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Únete a la misión de proteger y restaurar uno de los ecosistemas más importantes de Cali. 
            Cada acción cuenta para el futuro de nuestro río.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => onNavigate('/actividades')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-sky-600 hover:to-emerald-600 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span>Empieza Hoy</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <ShareButton
              title="Río Cañaveralejo - Cuidemos nuestro río"
              text="Descubre cómo puedes ayudar a proteger el Río Cañaveralejo en Cali, Colombia"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Cómo puedes ayudar?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Conservación</h3>
              <p className="text-gray-600 leading-relaxed">
                Participa en actividades de limpieza, reforestación y reducción de contaminantes para proteger el ecosistema.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Educación</h3>
              <p className="text-gray-600 leading-relaxed">
                Aprende sobre la historia, biodiversidad y problemáticas del río para crear conciencia ambiental.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Comunidad</h3>
              <p className="text-gray-600 leading-relaxed">
                Únete a grupos locales y participa en iniciativas comunitarias de protección ambiental.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">El Río en Números</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-sky-600 mb-2">2,882</div>
              <p className="text-gray-600">Hectáreas de cuenca</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-emerald-600 mb-2">12.5</div>
              <p className="text-gray-600">Kilómetros de recorrido</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-amber-600 mb-2">+50</div>
              <p className="text-gray-600">Años de transformación</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
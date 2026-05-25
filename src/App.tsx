import { useState } from 'react';
import { UXRForm } from './components/UXRForm';
import { UXRPlanResult } from './components/UXRPlanResult';
import { ArtifactCatalog } from './components/ArtifactCatalog';
import { generateUXRPlan } from './services/geminiService';
import { UserInput, UXRPlanningResponse } from './types';
import { Boxes, Sparkles, RefreshCcw, Search, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<UXRPlanningResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'planner' | 'catalog'>('planner');

  const handleSubmit = async (input: UserInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateUXRPlan(input);
      setResult(plan);
      // Scroll to result
      setTimeout(() => {
        window.scrollTo({ top: 500, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-1 font-sans text-neutral-8 selection:bg-entel-blue-100 selection:text-entel-blue-900">
      {/* Header */}
      <header className="bg-neutral-0 border-b border-neutral-2 sticky top-0 z-50 py-4 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 self-start md:self-auto">
            <div className="flex items-center">
              {/* Entel Brand SVG Logo: Official "entel)" wordmark from www.entel.cl */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 48" className="h-9 w-auto mr-2 shrink-0" aria-label="Entel Chile">
                {/* Letters in Entel brand blue */}
                <g fill="#0050FF">
                  {/* e */}
                  <g transform="translate(4, 0)">
                    <path d="M 15 13 C 6.72 13 0 19.72 0 28 C 0 36.28 6.72 43 15 43 C 21.5 43 27 38.5 29 32 L 21.5 32 C 20.2 34.5 17.8 36 15 36 C 10.58 36 7 32.42 7 28 L 29.5 28 C 29.8 26.5 30 25.2 30 24 C 30 17.5 25 13 15 13 Z M 7 23 C 7.5 19.5 10.5 16.5 15 16.5 C 19.5 16.5 22.5 19.5 23 23 L 7 23 Z" />
                  </g>
                  {/* n */}
                  <g transform="translate(36, 0)">
                    <path d="M 0 13 L 7 13 L 7 18 C 8.8 14.5 12.5 13 16 13 C 21.5 13 25 16.8 25 23.5 L 25 43 L 18 43 L 18 25 C 18 20.2 15.8 18.5 12.5 18.5 C 9.2 18.5 7 20.5 7 25 L 7 43 L 0 43 Z" />
                  </g>
                  {/* t */}
                  <g transform="translate(63.5, 0)">
                    <path d="M 10.5 5 L 10.5 13 L 15 13 L 15 19 L 10.5 19 L 10.5 33 C 10.5 36.5 12 37.5 14 37.5 C 15 37.5 15.7 37.2 16.2 37 L 16.2 42.5 C 15 42.8 13.3 43 11.5 43 C 7 43 4.2 40.5 4.2 33 L 4.2 19 L 0 19 L 0 13 L 4.2 13 L 4.2 5 Z" />
                  </g>
                  {/* e */}
                  <g transform="translate(81.5, 0)">
                    <path d="M 15 13 C 6.72 13 0 19.72 0 28 C 0 36.28 6.72 43 15 43 C 21.5 43 27 38.5 29 32 L 21.5 32 C 20.2 34.5 17.8 36 15 36 C 10.58 36 7 32.42 7 28 L 29.5 28 C 29.8 26.5 30 25.2 30 24 C 30 17.5 25 13 15 13 Z M 7 23 C 7.5 19.5 10.5 16.5 15 16.5 C 19.5 16.5 22.5 19.5 23 23 L 7 23 Z" />
                  </g>
                  {/* l */}
                  <g transform="translate(113.5, 0)">
                    <path d="M 0 5 L 7 5 L 7 43 L 0 43 Z" />
                  </g>
                </g>
                {/* Parenthesis ')' in Brand Orange */}
                <path 
                  d="M 127,10 A 24,24 0 0,1 127,42" 
                  fill="none" 
                  stroke="#FF5A00" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                />
              </svg>
              {/* Divider */}
              <div className="h-6 w-[2px] bg-neutral-3 mx-2 shrink-0" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-neutral-9">UXR PLANNER <span className="text-entel-blue-500">MVP</span></h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-5 leading-none">Andino Design Framework</p>
            </div>
          </div>

          {/* Header Navigation Menu */}
          <nav className="flex bg-neutral-1 p-1 rounded-andino-medium border border-neutral-2 shadow-xs w-full md:w-auto relative z-10">
            <button
              onClick={() => setCurrentTab('planner')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-andino-small text-xs font-black transition-all cursor-pointer ${
                currentTab === 'planner'
                  ? 'bg-neutral-0 text-entel-blue-500 shadow-xs'
                  : 'text-neutral-6 hover:text-neutral-9 hover:bg-neutral-2/50'
              }`}
            >
              <Sparkles size={14} /> Gestor de HU
            </button>
            <button
              onClick={() => setCurrentTab('catalog')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-andino-small text-xs font-black transition-all cursor-pointer ${
                currentTab === 'catalog'
                  ? 'bg-neutral-0 text-entel-blue-500 shadow-xs'
                  : 'text-neutral-6 hover:text-neutral-9 hover:bg-neutral-2/50'
              }`}
            >
              <BookOpen size={14} /> Catálogo de Artefactos UXR
            </button>
          </nav>

          <div className="flex items-center gap-3 self-end md:self-auto shrink-0 min-w-[120px] justify-end">
            {currentTab === 'planner' && result && (
              <button 
                onClick={reset}
                className="flex items-center gap-2 px-3 py-1.5 text-neutral-6 hover:text-entel-blue-500 transition-colors font-bold text-xs cursor-pointer"
              >
                <RefreshCcw size={14} /> Nueva Planificación
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {currentTab === 'planner' ? (
            <motion.div 
              key="planner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-12"
            >
              {!result ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Column: Left-aligned Title, Badge & Explanation */}
                  <div className="lg:col-span-5 space-y-6 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-entel-blue-50 text-entel-blue-600 rounded-andino-rounded text-xs font-bold border border-entel-blue-100 italic-none">
                      <Sparkles size={12} />
                      AI-Powered Strategy
                    </div>
                    <h2 className="text-4xl font-extrabold text-neutral-9 tracking-tight lg:text-5xl leading-tight">
                      Transforma tus <span className="text-entel-blue-500">HU</span> en planes accionables.
                    </h2>
                    <p className="text-neutral-7 text-base lg:text-lg font-medium leading-relaxed">
                      Ingresa tu historia de usuario y restricciones de tiempo. El sistema generará una propuesta estratégica de UX Research alineada con el modelo operativo oficial de Entel.
                    </p>

                    {/* Desktop Guidance Checklist */}
                    <div className="pt-8 border-t border-neutral-2 hidden lg:block space-y-5">
                      <h4 className="text-xs font-black uppercase tracking-widest text-neutral-4">Beneficios Clave</h4>
                      
                      <div className="flex gap-3">
                        <div className="w-5 h-5 rounded-full bg-entel-blue-50 text-entel-blue-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                          ✓
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-8">Sin Fórmulas Genéricas</p>
                          <p className="text-xs font-semibold text-neutral-5 mt-0.5">Selecciona el método preciso basado en riesgos del negocio.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-5 h-5 rounded-full bg-entel-blue-50 text-entel-blue-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                          ✓
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-8">Metodología Oficial</p>
                          <p className="text-xs font-semibold text-neutral-5 mt-0.5">Alineado al Modelo de Operación del Chapter UXR de Entel.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-5 h-5 rounded-full bg-entel-blue-50 text-entel-blue-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold">
                          ✓
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-8">Tiempos y Esfuerzos</p>
                          <p className="text-xs font-semibold text-neutral-5 mt-0.5">Visualiza el calendario estimado según la cantidad de sprints indicados.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Tool Form with Inputs */}
                  <div className="lg:col-span-7 space-y-6">
                    <UXRForm onSubmit={handleSubmit} isLoading={isLoading} />
                    
                    {error && (
                      <div className="p-4 bg-error-light border border-rose-200 text-error-base rounded-andino-medium flex items-center gap-3 font-semibold">
                        <Search size={18} /> {error}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <UXRPlanResult plan={result} />
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="catalog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ArtifactCatalog />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-neutral-0/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="mb-8"
          >
            <Boxes className="text-entel-blue-500" size={64} />
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-black text-neutral-9 mb-2 tracking-tight"
          >
            Analizando Contexto UXR...
          </motion.h3>
          <p className="text-neutral-7 max-w-sm font-semibold font-sans leading-relaxed">
            Interpretando el problema, evaluando riesgos de omisión y seleccionando los mejores artefactos UXR.
          </p>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-neutral-2 py-12 px-6 bg-neutral-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-65 font-black text-xs uppercase tracking-widest text-neutral-8">
            <Boxes size={16} className="text-entel-blue-500" />
            UXR Operating Model v1.0
          </div>
          <div className="text-neutral-5 text-sm font-medium">
            Construido con <span className="text-entel-orange-500">♥</span> sobre el Andino Design System
          </div>
        </div>
      </footer>
    </div>
  );
}

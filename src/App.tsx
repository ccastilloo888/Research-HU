import { useState } from 'react';
import { UXRForm } from './components/UXRForm';
import { UXRPlanResult } from './components/UXRPlanResult';
import { ArtifactCatalog } from './components/ArtifactCatalog';
import { generateUXRPlan } from './services/geminiService';
import { UserInput, UXRPlanningResponse } from './types';
import { Boxes, Sparkles, RefreshCcw, Search, BookOpen, History, Trash2, Calendar, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HistoryEntry {
  id: string;
  userStory: string;
  squad: string;
  timestamp: string;
  plan: UXRPlanningResponse;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<UXRPlanningResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'planner' | 'catalog' | 'history'>('planner');
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem('uxr_planner_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const handleSubmit = async (input: UserInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateUXRPlan(input);
      setResult(plan);
      
      // Save to history
      const newEntry: HistoryEntry = {
        id: Date.now().toString(),
        userStory: input.userStory,
        squad: input.squad,
        timestamp: new Date().toLocaleString('es-CL', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        plan: plan
      };

      setHistory(prev => {
        const updated = [newEntry, ...prev];
        localStorage.setItem('uxr_planner_history', JSON.stringify(updated));
        return updated;
      });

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

  const loadHistoryItem = (entry: HistoryEntry) => {
    setResult(entry.plan);
    setCurrentTab('planner');
    setTimeout(() => {
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 100);
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => {
      const updated = prev.filter(item => item.id !== id);
      localStorage.setItem('uxr_planner_history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    if (window.confirm('¿Estás seguro de que deseas vaciar todo el historial de consultas?')) {
      setHistory([]);
      localStorage.removeItem('uxr_planner_history');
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
              {/* Entel Brand SVG Logo: Iconic "e)" brand mark matching the official symbol */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 80" className="h-10 w-auto mr-2 shrink-0" aria-label="Entel Chile">
                {/* Lowercase 'e' in Brand Blue */}
                <path 
                  d="M 47,40 C 47,26 36,15 22,15 C 8,15 0,26 0,40 C 0,54 8,65 22,65 C 34,65 43,58 45,46 L 33,46 C 31,50 27,53 22,53 C 14.5,53 12,47 11.5,43 L 46.5,43 C 46.8,41.5 47,40.5 47,40 Z M 11.5,35 C 12,30 14.5,25 22,25 C 29.5,25 32,30 32.5,35 Z" 
                  fill="#0046E2" 
                />
                {/* Parenthesis ')' in Brand Orange-Red */}
                <path 
                  d="M 54,18 A 24,24 0 0,1 54,62" 
                  fill="none" 
                  stroke="#FF5A00" 
                  strokeWidth="10" 
                  strokeLinecap="round" 
                />
              </svg>
              {/* Divider */}
              <div className="h-6 w-[2px] bg-neutral-3 mx-2 shrink-0" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-neutral-9">UXR PLANNER <span className="text-entel-blue-500">MVP</span></h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-5 leading-none">Herramienta Research</p>
            </div>
          </div>

          {/* Header Navigation Menu */}
          <nav className="flex bg-neutral-1 p-1 rounded-andino-medium border border-neutral-2 shadow-xs w-full md:w-auto relative z-10 gap-1 overflow-x-auto">
            <button
              onClick={() => setCurrentTab('planner')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-andino-small text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                currentTab === 'planner'
                  ? 'bg-neutral-0 text-entel-blue-500 shadow-xs'
                  : 'text-neutral-6 hover:text-neutral-9 hover:bg-neutral-2/50'
              }`}
            >
              <Sparkles size={14} /> Generar Plan
            </button>
            <button
              onClick={() => setCurrentTab('catalog')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-andino-small text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                currentTab === 'catalog'
                  ? 'bg-neutral-0 text-entel-blue-500 shadow-xs'
                  : 'text-neutral-6 hover:text-neutral-9 hover:bg-neutral-2/50'
              }`}
            >
              <BookOpen size={14} /> Listado de Artefactos
            </button>
            <button
              onClick={() => setCurrentTab('history')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-andino-small text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                currentTab === 'history'
                  ? 'bg-neutral-0 text-entel-blue-500 shadow-xs'
                  : 'text-neutral-6 hover:text-neutral-9 hover:bg-neutral-2/50'
              }`}
            >
              <History size={14} /> Historial de Consultas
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
                    <h2 className="text-3xl font-extrabold text-neutral-9 tracking-tight lg:text-4xl leading-tight">
                      Planifica tus <span className="text-entel-blue-500">HU</span>.
                    </h2>
                    <p className="text-neutral-6 text-xs lg:text-sm font-semibold leading-relaxed">
                      Ingresa tu historia de usuario y plazos. El sistema generará una propuesta de UX Research alineada al modelo operativo de Entel. <span className="text-neutral-5 block mt-2 text-xs font-medium italic">Puedes adaptar o modificar el resultado a tu propio criterio según el contexto del proyecto; la base sugerida sigue siendo metodológicamente válida.</span>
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
          ) : currentTab === 'catalog' ? (
            <motion.div 
              key="catalog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ArtifactCatalog />
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-2">
                <div>
                  <h2 className="text-2xl font-extrabold text-neutral-9 tracking-tight flex items-center gap-2">
                    <History className="text-entel-blue-500" size={24} /> Historial de Consultas
                  </h2>
                  <p className="text-neutral-5 text-xs font-semibold mt-1">
                    Historial de las planificaciones y procesamientos de historias de usuario (HU) realizados.
                  </p>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="self-start sm:self-auto flex items-center gap-2 px-3 py-1.5 text-error-base hover:bg-error-light/10 border border-error-base/25 rounded-andino-medium text-xs font-black transition-all cursor-pointer select-none"
                  >
                    <Trash2 size={14} /> Vaciar Historial
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="bg-neutral-0 border border-neutral-2 border-dashed rounded-andino-medium p-12 text-center space-y-4 max-w-xl mx-auto my-8">
                  <div className="w-12 h-12 rounded-full bg-neutral-1 text-neutral-4 flex items-center justify-center mx-auto shadow-2xs">
                    <History size={24} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-neutral-8 text-base font-sans">Sin consultas registradas</h3>
                    <p className="text-neutral-5 text-xs font-medium mt-1 leading-relaxed font-sans">
                      Los planes de investigación UXR que vayas generando mediante el "Gestor de HU" se guardarán localmente en este listado para que puedas volver a consultarlos y cargarlos en cualquier momento.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab('planner')}
                    className="inline-flex items-center gap-2 bg-entel-blue-500 hover:bg-entel-blue-600 text-neutral-0 px-4 py-2 rounded-andino-medium text-xs font-black transition-all cursor-pointer shadow-xs select-none"
                  >
                    <Sparkles size={14} /> Planificar Primera HU
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black text-neutral-4 uppercase tracking-wider">
                    <span>{history.length} {history.length === 1 ? 'consulta guardada' : 'consultas guardadas'}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {history.map((item) => {
                      const firstLine = item.userStory.split('\n')[0].trim();
                      const displayName = firstLine.length > 100 ? firstLine.slice(0, 100) + '...' : firstLine;
                      
                      const complexityColors = {
                        Alta: 'bg-rose-50 border-rose-200 text-rose-700',
                        Media: 'bg-orange-50 border-orange-200 text-orange-700',
                        Baja: 'bg-emerald-50 border-emerald-200 text-emerald-700',
                      };

                      return (
                        <div 
                          key={item.id}
                          className="bg-neutral-0 border border-neutral-2 rounded-andino-medium p-5 hover:border-entel-blue-300 transition-all hover:shadow-xs group flex flex-col md:flex-row justify-between gap-6"
                        >
                          <div className="flex-1 space-y-3">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="bg-entel-blue-50 text-entel-blue-600 border border-entel-blue-100 rounded-andino-rounded px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide">
                                Célula: {item.squad}
                              </span>
                              <span className="flex items-center gap-1 text-[11px] text-neutral-5 font-semibold">
                                <Calendar size={12} className="shrink-0 text-neutral-4" />
                                {item.timestamp}
                              </span>
                              <span className={`px-2 py-0.5 border rounded-andino-rounded text-[10px] font-black uppercase tracking-wide ${complexityColors[item.plan.strategicSummary.complexity] || complexityColors.Media}`}>
                                Complejidad: {item.plan.strategicSummary.complexity}
                              </span>
                            </div>

                            <div className="space-y-1">
                              <h4 
                                onClick={() => loadHistoryItem(item)}
                                className="font-extrabold text-neutral-9 text-base group-hover:text-entel-blue-500 transition-colors cursor-pointer leading-snug"
                              >
                                {displayName}
                              </h4>
                              {item.userStory.length > displayName.length && (
                                <p className="text-neutral-5 text-xs font-medium font-sans max-h-12 overflow-hidden text-ellipsis line-clamp-2">
                                  {item.userStory.split('\n').slice(1).join(' ')}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-neutral-5 pt-2 border-t border-neutral-2/60">
                              <span className="bg-neutral-1 px-2 py-1 rounded-andino-tiny text-[10px] text-neutral-6">
                                ⏱ Estimación: <strong className="font-bold text-neutral-8">{item.plan.timeline.totalEstimated}</strong>
                              </span>
                              <span className="bg-neutral-1 px-2 py-1 rounded-andino-tiny text-[10px] text-neutral-6">
                                🔧 <strong className="font-bold text-neutral-8">{item.plan.recommendedPlan.length}</strong> {item.plan.recommendedPlan.length === 1 ? 'artefacto sugerido' : 'artefactos sugeridos'}
                              </span>
                            </div>
                          </div>

                          <div className="flex md:flex-col items-center justify-end gap-3 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-neutral-1">
                            <button
                              onClick={() => loadHistoryItem(item)}
                              className="w-full md:flex-initial flex items-center justify-center gap-1.5 bg-entel-blue-500 hover:bg-entel-blue-600 text-neutral-0 px-4 py-2 rounded-andino-medium text-xs font-black transition-colors cursor-pointer shadow-3xs hover:shadow-2xs"
                            >
                              Ver Plan Sugerido
                            </button>
                            <button
                              onClick={(e) => deleteHistoryItem(item.id, e)}
                              className="md:w-full flex items-center justify-center gap-1 px-3 py-2 text-neutral-5 hover:text-error-base hover:bg-error-light/10 border border-transparent hover:border-error-base/20 rounded-andino-medium text-xs font-bold transition-all cursor-pointer"
                              title="Eliminar consulta del historial"
                            >
                              <Trash2 size={14} /> <span className="md:hidden lg:inline text-[11px]">Eliminar</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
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
      <footer className="border-t border-neutral-2 py-4 px-6 bg-neutral-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-neutral-6">
          <div>
            herramienta para procesar Hu de forma rápida y simple. versión 0.0.1
          </div>
          <div className="text-neutral-5 font-bold">
            herramienta para Chapter Research
          </div>
        </div>
      </footer>
    </div>
  );
}

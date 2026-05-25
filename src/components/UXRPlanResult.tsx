import React from 'react';
import { 
  CheckCircle2, AlertTriangle, Calendar, Info, 
  Download, Copy, ChevronRight, Zap, Target, ShieldCheck, Clock 
} from 'lucide-react';
import { UXRPlanningResponse } from '../types';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface UXRPlanResultProps {
  plan: UXRPlanningResponse;
}

export const UXRPlanResult: React.FC<UXRPlanResultProps> = ({ plan }) => {
  const { strategicSummary, recommendedPlan, timeline, scenarios } = plan;

  const generateJiraText = () => {
    let text = `======================================================================\n`;
    text += `PLAN DE TRABAJO UX RESEARCH - INSUMO PARA JIRA\n`;
    text += `======================================================================\n\n`;
    
    text += `INFORMACIÓN ESTRATÉGICA DEL PLAN DE PLANIFICACIÓN:\n`;
    text += `- Enfoque Recomendado: ${strategicSummary.recommendedFocus}\n`;
    text += `- Complejidad General: ${strategicSummary.complexity}\n`;
    text += `- Interpretación del Contexto: ${strategicSummary.interpretation}\n`;
    text += `- Duración Total Estimada: ${timeline.totalEstimated}\n\n`;

    text += `======================================================================\n`;
    text += `TAREAS PRINCIPALES Y SUBTAREAS INDEPENDIENTES PARA CREACIÓN EN JIRA:\n`;
    text += `======================================================================\n\n`;

    recommendedPlan.forEach((artifact, index) => {
      text += `----------------------------------------------------------------------\n`;
      text += `TAREA PRINCIPAL JIRA #${index + 1}\n`;
      text += `----------------------------------------------------------------------\n`;
      text += `TÍTULO: UXR - ${artifact.name}\n`;
      text += `PRIORIDAD: ${artifact.priority}\n`;
      text += `TIEMPO ESTIMADO DE LA TAREA: ${artifact.estimatedTime}\n`;
      text += `OBJETIVO / JUSTIFICACIÓN: ${artifact.justification}\n`;
      text += `DESCRIPCIÓN GENERAL DE LA HU:\n${artifact.description}\n`;
      text += `RIESGO DE OMISIÓN:\n${artifact.omissionRisk}\n\n`;

      text += `SUBTAREAS INDEPENDIENTES RECOMENDADAS PARA JIRA (COPIAR Y PEGAR):\n\n`;
      
      const subtasks = [
        {
          title: `Subtarea 1: Kickoff y Planificación de ${artifact.name}`,
          desc: `Definir el alcance exacto, objetivos del negocio, hipótesis a validar y alinear expectativas con los integrantes clave de la célula (PO, Dev, UX UI).`,
          time: `0.5 - 1 día`,
          obj: `Establecer un entendimiento compartido y formalizar los objetivos y preguntas clave de investigación.`
        },
        {
          title: `Subtarea 2: Reclutamiento y Filtro de Usuarios`,
          desc: `Definir el perfil de usuarios de Entel a estudiar, redactar el screener o filtro de candidatos, contactar, confirmar la agenda de sesiones y agendar Incentivos/Beneficios.`,
          time: `1 - 2 días`,
          obj: `Asegurar la participación calificada del público objetivo sin desviaciones metodológicas.`
        },
        {
          title: `Subtarea 3: Elaboración de Guiones, Pautas de Moderación y Testeos`,
          desc: `Escribir el guion de entrevista paso a paso, diseñar las actividades de prueba (tareas, mockups) y configurar herramientas de monitoreo (Lookback, Maze, Surveys).`,
          time: `1 - 2 días`,
          obj: `Asegurar materiales estructurados que eliminen sesgos en el levantamiento.`
        },
        {
          title: `Subtarea 4: Ejecución del Trabajo de Campo (Pruebas / Entrevistas)`,
          desc: `Moderar y documentar las sesiones individuales con los usuarios participantes, capturando interacciones, barreras y comentarios espontáneos.`,
          time: `2 - 4 días`,
          obj: `Levantar información primaria cualitativa de primera fuente y comportamiento directo.`
        },
        {
          title: `Subtarea 5: Análisis, Síntesis y Elaboración de Hallazgos (Insights)`,
          desc: `Consolidar los hallazgos en matrices de análisis, extraer dolores recurrentes, insights calificados, patrones de interacción y oportunidades estratégicas.`,
          time: `1 - 2 días`,
          obj: `Traducir las observaciones de campo en planes de acción y recomendaciones accionables para la Célula y la HU.`
        },
        {
          title: `Subtarea 6: Socialización y Traspaso de Resultados`,
          desc: `Presentar el reporte ágil a los diseñadores, desarrolladores y Product Owner, y colaborar en el Roadmap/Sprint backlog para priorizar mejoras de diseño basadas en evidencia.`,
          time: `0.5 días`,
          obj: `Garantizar la transferencia de conocimiento e impulsar cambios tangibles centrados en el usuario dentro del backlog.`
        }
      ];

      subtasks.forEach((subtask) => {
        text += `- TÍTULO SUBTAREA: ${subtask.title}\n`;
        text += `  [Descripción]: ${subtask.desc}\n`;
        text += `  [Tiempo Estimado]: ${subtask.time}\n`;
        text += `  [Objetivo Principal]: ${subtask.obj}\n\n`;
      });
      
      text += `\n`;
    });

    text += `======================================================================\n`;
    text += `FIN DEL DOCUMENTO - ELABORADO CON SATORI UXR PLANNER\n`;
    text += `======================================================================\n`;
    return text;
  };

  const copyToClipboard = () => {
    const text = generateJiraText();
    navigator.clipboard.writeText(text);
    alert('Plan de Jira copiado al portapapeles sin formato');
  };

  const downloadJiraDocument = () => {
    const text = generateJiraText();
    const blob = new Blob([text], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Plan_UXR_Insumo_Jira.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Crítico': return 'bg-error-light text-error-base border-rose-200';
      case 'Recomendado': return 'bg-entel-orange-100 text-entel-orange-600 border-entel-orange-200';
      default: return 'bg-eco-green-100 text-eco-green-800 border-eco-green-200';
    }
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-20">
      {/* Strategic Summary */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-neutral-0 rounded-andino-medium p-8 border border-neutral-2 shadow-m"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-entel-blue-50 rounded-andino-small">
            <Target className="text-entel-blue-500" size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-neutral-9 tracking-tight">Resumen Estratégico</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-neutral-8 leading-relaxed text-lg font-medium italic">
              "{strategicSummary.interpretation}"
            </p>
            <div className="flex flex-wrap gap-2">
              {strategicSummary.detectedRisks.map((risk, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-neutral-1 text-neutral-8 rounded-andino-rounded text-sm font-medium border border-neutral-2">
                  <AlertTriangle size={14} className="text-entel-orange-500" />
                  {risk}
                </span>
               ))}
            </div>
          </div>
          <div className="bg-neutral-1 rounded-andino-medium p-6 space-y-4 border border-neutral-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-5">Complejidad</span>
              <p className={cn(
                "text-xl font-black",
                strategicSummary.complexity === 'Alta' ? 'text-error-base' : 
                strategicSummary.complexity === 'Media' ? 'text-entel-orange-500' : 'text-eco-green-600'
              )}>
                {strategicSummary.complexity}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-5">Enfoque Recomendado</span>
              <p className="text-neutral-8 font-bold">{strategicSummary.recommendedFocus}</p>
            </div>
          </div>
        </div>

        {strategicSummary.capacityWarning?.isAlert && (
          <div className="mt-6 p-5 bg-entel-orange-100 border-l-4 border-entel-orange-500 rounded-andino-medium flex flex-col md:flex-row items-start md:items-center gap-4 shadow-xs animate-pulse">
            <div className="p-2 bg-neutral-0 rounded-andino-circle text-entel-orange-500 shadow-xs shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-entel-orange-600 tracking-wider">Alerta de Capacidad & Sprints</span>
                <span className="px-2 py-0.5 text-[10px] bg-entel-orange-500 text-neutral-0 font-bold rounded-andino-rounded uppercase">Riesgo de Desborde</span>
              </div>
              <p className="text-sm font-bold text-neutral-8 mt-1 leading-relaxed">
                {strategicSummary.capacityWarning.message}
              </p>
              {strategicSummary.capacityWarning.sprintExceededCount > 0 && (
                <p className="text-xs text-neutral-6 mt-1.5 font-semibold">
                  Impacto estimado: Requiere aproximadamente <span className="text-error-base font-extrabold">{strategicSummary.capacityWarning.sprintExceededCount + 1} Sprints</span> totales de trabajo en lugar del sprint individual asignado.
                </p>
              )}
            </div>
          </div>
        )}
      </motion.section>

      {/* Recommended Plan */}
      <section className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-entel-orange-100 rounded-andino-small">
              <Zap className="text-entel-orange-500" size={24} />
            </div>
            <h2 className="text-2xl font-extrabold text-neutral-9 tracking-tight">Propuesta de Planificación UXR</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={copyToClipboard} className="flex items-center gap-2 px-4 py-2 bg-neutral-0 border border-neutral-2 rounded-andino-medium text-neutral-7 hover:bg-neutral-1 transition-colors text-sm font-bold cursor-pointer shadow-xs">
              <Copy size={16} /> Copiar
            </button>
            <button onClick={downloadJiraDocument} className="flex items-center gap-2 px-4 py-2 bg-entel-blue-500 text-neutral-0 rounded-andino-medium hover:bg-entel-blue-600 transition-colors text-sm font-bold cursor-pointer shadow-m">
              <Download size={16} /> Exportar para Jira (Word)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {recommendedPlan.map((artifact, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-neutral-0 border border-neutral-2 rounded-andino-medium p-6 hover:border-entel-blue-300 transition-all hover:shadow-m"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={cn("px-2.5 py-0.5 rounded-andino-rounded text-xs font-bold border", getPriorityColor(artifact.priority))}>
                      {artifact.priority}
                    </span>
                    <h3 className="text-xl font-extrabold text-neutral-9 group-hover:text-entel-blue-500 transition-colors">{artifact.name}</h3>
                  </div>
                  <p className="text-neutral-7 leading-relaxed font-sans">{artifact.description}</p>
                  <div className="flex items-center gap-4 pt-2 border-t border-neutral-1">
                    <div className="flex items-center gap-1.5 text-neutral-6 text-sm font-semibold">
                      <Clock size={14} className="text-entel-blue-500" />
                      {artifact.estimatedTime}
                    </div>
                    <div className="flex items-center gap-1.5 text-entel-blue-500 text-sm font-bold">
                      <Info size={14} />
                      Justificación UXR
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/3 bg-neutral-1 rounded-andino-medium p-5 space-y-3 border border-neutral-2 self-start">
                  <p className="text-sm text-neutral-8 leading-relaxed font-medium font-sans">
                    {artifact.justification}
                  </p>
                  <div className="pt-2.5 border-t border-neutral-3">
                    <div className="flex items-center gap-1.5 text-xs text-error-base font-bold uppercase tracking-wider">
                      <AlertTriangle size={12} className="shrink-0" />
                      Riesgo de Omisión
                    </div>
                    <p className="text-xs text-error-base mt-1 font-semibold leading-relaxed">
                      {artifact.omissionRisk}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-neutral-9 rounded-andino-soft p-10 text-neutral-0 overflow-hidden relative border border-neutral-8">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 bg-neutral-8 rounded-andino-small">
              <Calendar className="text-entel-blue-300" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Timeline de Ejecución Consolidado</h2>
              <p className="text-neutral-5 text-sm">Distribución sugerida del trabajo para {timeline.totalEstimated}</p>
            </div>
          </div>

          <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-8">
            {timeline.distribution.map((phase, i) => (
              <div key={i} className="relative pl-10">
                <div className="absolute left-[1px] top-1.5 w-6 h-6 rounded-andino-rounded bg-entel-blue-500 border-4 border-neutral-9" />
                <div className="bg-neutral-8/40 rounded-andino-medium p-6 border border-neutral-7">
                  <h4 className="text-entel-blue-300 font-bold mb-3">{phase.period}</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {phase.activities.map((act, j) => (
                      <li key={j} className="flex items-center gap-2 text-neutral-2 font-medium text-sm">
                        <CheckCircle2 size={16} className="text-eco-green-500 shrink-0" />
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-entel-blue-500/10 blur-[120px] rounded-andino-circle -mr-48 -mt-48" />
      </section>

      {/* Scenarios */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-eco-green-100 rounded-andino-small">
            <ShieldCheck className="text-eco-green-500" size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-neutral-9 tracking-tight">Escenarios Alternativos de Planificación</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(scenarios).map(([key, scenario], i) => (
            <div 
              key={key} 
              className={cn(
                "bg-neutral-0 border border-neutral-2 rounded-andino-medium p-6 flex flex-col hover:shadow-m transition-all border-b-4",
                key === 'lean' ? 'hover:border-b-entel-orange-500' :
                key === 'recommended' ? 'hover:border-b-entel-blue-500' : 'hover:border-b-eco-green-500'
              )}
            >
              <div className="flex items-center gap-2 mb-4">
                <h4 className="font-extrabold text-neutral-9">{scenario.name}</h4>
              </div>
              <p className="text-sm text-neutral-7 mb-6 flex-1 font-sans font-medium">{scenario.description}</p>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {scenario.artifacts.map((a, j) => (
                    <span key={j} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-neutral-1 text-neutral-7 rounded-andino-tiny border border-neutral-2">
                      {a}
                    </span>
                  ))}
                </div>
                <div className="p-3 bg-neutral-1 rounded-andino-small border border-neutral-2 italic text-xs text-neutral-8 leading-relaxed font-sans font-medium">
                  <span className="font-bold text-neural-9 not-italic block mb-1">Trade-offs del escenario:</span>
                  {scenario.tradeoffs}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

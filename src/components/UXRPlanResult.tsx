import React from 'react';
import { 
  CheckCircle2, AlertTriangle, Calendar, Info, 
  Download, Copy, ChevronRight, Zap, Target, ShieldCheck, Clock,
  ChevronDown, BookOpen, Wrench
} from 'lucide-react';
import { UXRPlanningResponse } from '../types';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

// Interfaces for UXR step details
interface StepDetail {
  title: string;
  description: string;
  duration: string;
  requirements: string[];
}

interface MethodDetails {
  introduction: string;
  recommendedTools: string[];
  steps: StepDetail[];
}

// Dictionary that maps recommended methodologies to their explicit step-by-step playbook
export function getMethodologyDetails(name: string): MethodDetails {
  const lowercase = name.toLowerCase();

  // 1. Desk Research / Secondary Research
  if (lowercase.includes('desk') || lowercase.includes('gabinete') || lowercase.includes('secundaria') || lowercase.includes('gabinete')) {
    return {
      introduction: "Investigación de gabinete (Desk Research) para recopilar, analizar y sintetizar datos de fuentes secundarias y previas. Es sumamente recomendada para acelerar los descubrimientos sin requerir reclutamiento de usuarios desde cero, aprovechando de forma óptima los recursos del ecosistema Entel.",
      recommendedTools: ["SharePoint Entel", "Miro / Mural", "GA4 / GA360 / Amplitude", "Forrester / Gartner", "Hotjar", "Base de datos UXR Centralizada"],
      steps: [
        {
          title: "1. Kickoff & Hipótesis Iniciales",
          description: "Reunión rápida con la célula y PO para fijar objetivos, brechas de conocimiento a responder y definir los desafíos principales del sprint actual.",
          duration: "0.5 días",
          requirements: ["Brief del proyecto", "Alineación de objetivos", "Acceso a tableros de la célula"]
        },
        {
          title: "2. Inventario & Mapeo de Fuentes Corporativas",
          description: "Búsqueda de fuentes de valor: reportes previos de UXR, benchmarks archivados en SharePoint, analítica de portales Entel, tickets de problemas y feedback de clientes de Customer Ring.",
          duration: "1 día",
          requirements: ["Acceso a SharePoint compartido", "Permisos de Analytics de Entel", "Mapeo de tickets y reclamos"]
        },
        {
          title: "3. Extracción, Clasificación & Miro Boarding",
          description: "Agrupar la información extraída de los diversos canales en Miro o un repositorio común clasificado por afinidades temáticas de experiencia, usabilidad y procesos.",
          duration: "1.5 días",
          requirements: ["Workspace de Miro activo", "Metodología de etiquetado"]
        },
        {
          title: "4. Triangulación con Datos de Clientes & Métricas",
          description: "Cruzar las métricas de uso generales con testimonios cualitativos pasados para obtener conclusiones estables o plantear hipótesis sólidas de comportamiento.",
          duration: "1 día",
          requirements: ["Matriz de triangulación metodológica"]
        },
        {
          title: "5. Creación de Tarjetas de Aprendizaje (Learning Cards)",
          description: "Documentar detalladamente los hallazgos ya validados o brechas descubiertas mediante tarjetas de aprendizaje ágiles para el backlog, listas para su socialización.",
          duration: "1 día",
          requirements: ["Plantilla corporativa de Learning Cards de Entel"]
        }
      ]
    };
  }

  // 2. Benchmark
  if (lowercase.includes('benchmark') || lowercase.includes('competidor') || lowercase.includes('comparativ')) {
    return {
      introduction: "Estudio profundo de productos afines u ofertas competidoras nacionales e internacionales. Ideal para establecer el 'estándar mínimo' esperado y adaptar excelentes experiencias resolviendo fricciones comunes.",
      recommendedTools: ["Figma / Miro", "Mobbin / Pttrns", "App Store (iOS) / Play Store (Android)", "Cuentas demo de competidores directos/indirectos"],
      steps: [
        {
          title: "1. Selección de Canales, Competidores e Hitos",
          description: "Elegir qué flujos concretos de Entel se estudiarán (ej: compra, inicio, ayuda) y cuáles competidores directos o aplicaciones indirectas sobresalen en esa tarea.",
          duration: "0.5 días",
          requirements: ["Alcance priorizado", "Cuentas activas en múltiples plataformas"]
        },
        {
          title: "2. Auditoría Visual de Flujos (Capturas)",
          description: "Seguir el flujo de inicio a fin registrando cada una de las interacciones, ventanas modales, validaciones secundarias y mensajes de error de los competidores mediante screenshots.",
          duration: "2 días",
          requirements: ["Figma para consolidar", "Testeo en vivo en dispositivos móviles"]
        },
        {
          title: "3. Evaluación de Usabilidad y Contraste",
          description: "Analizar cómo resuelven los competidores la fricción cognitiva, simplicidad de visualización, asistencia en línea y simplicidad general de los botones.",
          duration: "1 día",
          requirements: ["Framework de usabilidad adaptativo"]
        },
        {
          title: "4. Análisis de Gaps & Quick Wins",
          description: "Identificar diferencias funcionales y estéticas entre los flujos, detectando mejoras ágiles (Quick Wins) que se beneficien directamente de mejores prácticas.",
          duration: "1 día",
          requirements: ["Matriz de Gap Analysis visual"]
        },
        {
          title: "5. Roadmap de Recomendaciones de Diseño",
          description: "Mapear un reporte visual y traspasar los layouts exitosos que sirvan de inspiración inmediata para mejorar el backlog del diseñador de la célula.",
          duration: "1 día",
          requirements: ["Presentación resumida a la Célula", "Traspaso de Figma"]
        }
      ]
    };
  }

  // 3. Entrevistas Cualitativas (en profundidad / exploratorias)
  if (lowercase.includes('entrevista') || lowercase.includes('interview') || lowercase.includes('cualitativ') || lowercase.includes('profundidad') || lowercase.includes('exploratori')) {
    return {
      introduction: "Indagación directa estructurada de 1-a-1 con clientes para comprender con empatía sus comportamientos, dolores profundos, miedos informáticos y procesos cotidianos reales vinculados al servicio.",
      recommendedTools: ["Microsoft Teams grabado (autorizado)", "Miro (Codificación de Insights)", "Excel (Control de Matriz de Selección)", "Calendly / Doodle"],
      steps: [
        {
          title: "1. Planificación & Diseño del Guion (Guía de Preguntas)",
          description: "Escribir las pautas de preguntas estructuradas abiertas para la sesión, cubriendo: introducción empática, dinámicas rompehielos, actividades de hipótesis y preguntas de cierre. Se cuida no inducir comentarios para evitar sesgos.",
          duration: "1 día",
          requirements: ["Objetivos específicos de UXR", "Co-autoría con el equipo de la célula"]
        },
        {
          title: "2. Formulación de Criterios de Selección (Screener)",
          description: "Redactar el screener o encuesta filtro para seleccionar a los participantes correctos y precisos (descartando sesgos de parentesco o perfiles inapropiados). El perfil define qué base obtener.",
          duration: "0.5 días",
          requirements: ["Definición de target demográfico y conductual"]
        },
        {
          title: "3. Solicitud de Base de Datos & Filtrado Legal (BI)",
          description: "Coordinar con Business Intelligence para retirar una base aleatoria de celulares/correos de clientes Entel reales que cumplan los filtros, depurando según las normas internas de privacidad de datos.",
          duration: "2 días",
          requirements: ["Permisos BI aprobados", "Depuración de base con filtros de opt-out (Ley de Datos Personales)"]
        },
        {
          title: "4. Agenda, Reclutamiento Telefónico o Digital",
          description: "Llamar a los prospectos filtrados por base de datos, confirmar que califiquen con el screener, invitarlos cordialmente, explicar la dinámica y duración, y asegurar su agendamiento doble vía Teams con recordatorios automatizados.",
          duration: "2-3 días",
          requirements: ["Protocolo de llamados", "Calendario ágil con buffers inter-sesión de 45-60 min"]
        },
        {
          title: "5. Consentimiento Informado & Compra de Incentivos",
          description: "Enviar los documentos digitales de consentimiento para la firma y grabación. Coordinar paralelamente la gestión de compras corporativas para el pago de incentivos (Gift Cards o saldo) que motiven la asistencia puntual.",
          duration: "1 día",
          requirements: ["Consentimiento de Entel firmado", "Presupuesto y orden de compra de Gift Cards aprobado"]
        },
        {
          title: "6. Conducción de Sesiones en Terreno o Virtual",
          description: "Llevar a cabo las entrevistas grupales o individuales cuidando no guiar las respuestas. Es importante invitar al PO como observador mudo para aumentar el alineamiento y entendimiento del usuario.",
          duration: "3-5 días",
          requirements: ["Microsoft Teams o sala presencial silenciosa", "Grabadora de respaldo activa"]
        },
        {
          title: "7. Codificación Temática de Insights",
          description: "Vaciar hallazgos en Miro, crear categorizaciones conceptuales por afinidad (affinity groups), destilar Insights robustos y compartirlos con la célula en formato de tarjetas de aprendizaje.",
          duration: "2 días",
          requirements: ["Miro Board de análisis cualitativo"]
        }
      ]
    };
  }

  // 4. Test de usabilidad Moderado / No moderado
  if (lowercase.includes('usability') || lowercase.includes('test') || lowercase.includes('prueba de usabilidad') || lowercase.includes('evaluación interactiva') || lowercase.includes('prototipo') || lowercase.includes('testeo')) {
    return {
      introduction: "Evaluación empírica directa observando cómo un usuario real interactúa con un prototipo o interfaz. Ideal para medir tasas de éxito de tareas, detectar cuellos de botella informáticos, y afinar dolores antes de que se inicie el desarrollo de software.",
      recommendedTools: ["Figma de alta/mediana fidelidad", "Lookback / Teams grabado", "Miro (Matrices de éxito y tracking)", "Maze (Para mediciones desatendidas integradas)"],
      steps: [
        {
          title: "1. Preparación del Prototipo de Figma",
          description: "Asegurar que las conexiones del prototipo sean fluidas, permitiendo equivocaciones realistas del usuario y controlando que los campos de contraseña y botones sean interactivos de forma fidedigna.",
          duration: "1.5 días",
          requirements: ["Prototipo Figma de la célula", "Revisión de textos terminados (UX Writing)"]
        },
        {
          title: "2. Diseño de Escenarios, Misiones & Métricas de Éxito",
          description: "Definir las misiones claras (ej: 'intenta recargar saldo por primera vez'). Fijar los criterios con que mediremos el éxito: éxito directo, asistido, o falla; y escalas clásicas de facilidad.",
          duration: "0.5 días",
          requirements: ["Estructura de tareas paso a paso", "Fijar momentos de corte en experimentos"]
        },
        {
          title: "3. Reclutamiento, Envío de Filtros & Agendamiento",
          description: "Escribir el screener de usabilidad, solicitar la base de datos a BI, contactar a los clientes reales y confirmar el doble check de conexión vía Teams reservando preferentemente a 5 a 8 participantes.",
          duration: "2 días",
          requirements: ["Screener cualificado", "Base de datos BI de clientes reales", "Hitos de recordatorio"]
        },
        {
          title: "4. Consentimiento Legal y Emisión de Incentivos de Investigación",
          description: "Enviar para firma digital el visado de grabación de video, audio y pantalla. Asegurar la disponibilidad de Gift cards Entel de forma puntual tras finalizar la sesión de prueba exitosamente.",
          duration: "1 día",
          requirements: ["Formularios aprobados de Consentimiento", "Confirmación de emisión de beneficios corporativos (Gift Cards o saldo)"]
        },
        {
          title: "5. Moderación del Test de Usabilidad (Pensemos en Voz Alta)",
          description: "Dirigir el test induciendo de forma aséptica al participante a verbalizar sus pensamientos (método Think Aloud). Registrar meticulosamente clics erróneos, vacilaciones visuales, errores tipográficos o frustraciones.",
          duration: "3-4 días",
          requirements: ["Lookback o Teams", "Dispositivo de testeo configurado para el usuario"]
        },
        {
          title: "6. Análisis de Severidad, Métricas & Backlog",
          description: "Clasificar los errores de usabilidad según su Severidad Heurística (Bloqueante, Mayor, Menor). Elaborar recomendaciones de rediseño de interfaz accionables listas para ingresar a Jira.",
          duration: "2 días",
          requirements: ["Matrices de usabilidad consolidadas", "Sugerencias de Figma preparadas para repasar"]
        }
      ]
    };
  }

  // 5. Encuestas Cuantitativas o diagnósticos de escala
  if (lowercase.includes('encuesta') || lowercase.includes('survey') || lowercase.includes('cuantitativ') || lowercase.includes('cuestionario')) {
    return {
      introduction: "Estudio cuantitativo de escala masiva para medir índices estables de satisfacción, NPS, barreras percibidas u opciones de producto. Valida con certeza poblacional si los dolores levantados en cualitativo son de alta incidencia.",
      recommendedTools: ["Qualtrics (Herramienta principal Entel)", "Typeform / Microsoft Forms", "PowerBI (Consolidación gráfica)", "SQL / Excel para transformaciones"],
      steps: [
        {
          title: "1. Diseño del Cuestionario & Saltos Lógicos (Routing)",
          description: "Diseñar preguntas breves para evitar la fatiga y abandono del cliente. Programar saltos lógicos de modo que el cliente solo responda flujos aplicables, y validar el tono corporativo de Entel.",
          duration: "1 día",
          requirements: ["Hipótesis claras a validar", "Estructura optimizada de 5 a 10 preguntas"]
        },
        {
          title: "2. Segmentación de Muestra BI & Tamaño Muestral",
          description: "Calcular el tamaño de muestra con significancia estadística. Extraer la base con criterios aleatorios de BI de acuerdo a los marcos internos de seguridad de la información.",
          duration: "1.5 días",
          requirements: ["Permisos BI", "Query SQL validada"]
        },
        {
          title: "3. Lanzamiento Corporativo & Envío Canal Directo",
          description: "Programar la herramienta (Qualtrics o similar) y despachar la encuesta mediante canales oficiales: SMS corporativos, Email marketing, o pop-ups in-app para potenciar la tasa de respuesta.",
          duration: "1 día",
          requirements: ["Enlace único autogenerado", "Remisiones por canales oficiales de Entel"]
        },
        {
          title: "4. Monitoreo Activo de Tasa de Respuesta (Campo Pasivo)",
          description: "Controlar el flujo de datos diarios ingresados. Si se observa baja respuesta, activar un incentivo general de sorteo de productos para revivir la rampa de participación.",
          duration: "2-3 días",
          requirements: ["Panel web de control Qualtrics / Typeform"]
        },
        {
          title: "5. Limpieza y Análisis Estadístico Descriptivo",
          description: "Descartar respuestas vacías/erróneas. Generar gráficos explicativos y cruzar variables clave. Redactar el reporte de conclusiones principales con tablero visual de analítica.",
          duration: "2 días",
          requirements: ["PowerBI / Excel integrado", "Traspaso de insights tabulados"]
        }
      ]
    };
  }

  // 6. Fallback / General
  return {
    introduction: `Proceso metodológico sugerido por el modelo operativo Entel para la implementación robusta del artefacto '${name}'. Contiene fases secuenciales detalladas de diseño de guion, reclutamiento en base a clientes BI, incentivos, trabajo de campo y traspaso ágil para la célula.`,
    recommendedTools: ["Miro / Figma", "Microsoft Teams (moderación de sesiones)", "SharePoint Entel", "Microsoft Suite corporativa"],
    steps: [
      {
        title: "1. Plan de Investigación & Kickoff Estratégico",
        description: "Alinear las necesidades planteadas con el PO y diseñadores de la célula. Definir hipótesis a confirmar y fijar las variables clave que mediremos con este estudio.",
        duration: "0.5 días",
        requirements: ["Aprobación de la célula", "Hipótesis previas de negocio"]
      },
      {
        title: "2. Diseño del Guion o Estructura de Campo",
        description: "Redactar las pautas de preguntas de investigación, tareas de comportamiento de usuario, o configuraciones de matriz requeridas para ejecutar el estudio de manera aséptica.",
        duration: "1 día",
        requirements: ["Guía metodológica", "Validación interna del diseñador principal"]
      },
      {
        title: "3. Filtro de Reclutamiento & Extracción BI",
        description: "Establecer las condiciones (Screener) que deben cumplir las personas, y solicitar la muestra aleatoria a BI garantizando un proceso legal y confidencial del trato de datos.",
        duration: "1.5 días",
        requirements: ["Screener cualificado", "Casillas y correos depurados de BI"]
      },
      {
        title: "4. Contacto, Agendamiento & Consentimiento Digital",
        description: "Hacer llamados invitando respetuosamente a los participantes. Conseguir el agendamiento formal y enviar el documento legal digital de consentimiento informativos de tratamiento de voz/pantalla.",
        duration: "1.5 días",
        requirements: ["Calendario de slots Teams", "Firma de consentimientos digitales custodiados"]
      },
      {
        title: "5. Compra y Pre-Aprobación de Incentivos",
        description: "Gestionar el presupuesto para la adquisición de Gift cards Entel u otros premios como retribución al tiempo del usuario. Controlar la entrega post sesión.",
        duration: "1 día",
        requirements: ["Orden de compra corporativa de incentivos aprobada"]
      },
      {
        title: "6. Trabajo de Campo (Recolección de Evidencia)",
        description: `Conducir y registrar las sesiones individuales o la recopilación de datos de forma metodológicamente estable asegurando la confidencialidad y la participación de oyentes clave.`,
        duration: "3-4 días",
        requirements: ["Herramientas de moderación", "Soporte de grabación y plan de campo"]
      },
      {
        title: "7. Síntesis y Traspaso Ágil al Backlog (Jira)",
        description: "Organizar la evidencia recopilada en conclusiones agrupadas, extraer Insights listos en Learning Cards de SharePoint y traspasar las tareas al backlog de Jira para iniciar acciones de refinamiento.",
        duration: "1.5 días",
        requirements: ["Entregable simplificado de Insights", "Creación de tickets en Jira"]
      }
    ]
  };
}

interface UXRPlanResultProps {
  plan: UXRPlanningResponse;
}

export const UXRPlanResult: React.FC<UXRPlanResultProps> = ({ plan }) => {
  const { strategicSummary, recommendedPlan, timeline, scenarios } = plan;
  const [expandedArtifacts, setExpandedArtifacts] = React.useState<Record<number, boolean>>({});

  const toggleExpandArtifact = (index: number) => {
    setExpandedArtifacts(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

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
          {recommendedPlan.map((artifact, i) => {
            const isExpanded = !!expandedArtifacts[i];
            const details = getMethodologyDetails(artifact.name);

            return (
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
                    <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-neutral-1">
                      <div className="flex items-center gap-1.5 text-neutral-6 text-sm font-semibold">
                        <Clock size={14} className="text-entel-blue-500" />
                        {artifact.estimatedTime}
                      </div>
                      <div className="flex items-center gap-1.5 text-entel-blue-500 text-sm font-bold">
                        <Info size={14} />
                        Justificación UXR
                      </div>
                      
                      <button 
                        onClick={() => toggleExpandArtifact(i)}
                        className="lg:ml-auto flex items-center gap-1.5 bg-entel-blue-50 hover:bg-entel-blue-100 text-entel-blue-600 px-3 py-1.5 rounded-andino-medium text-xs font-black border border-entel-blue-200 transition-colors cursor-pointer select-none"
                      >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        {isExpanded ? "Ocultar detalles paso a paso" : "Ver guía y procesos de diseño"}
                      </button>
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

                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t border-neutral-2 space-y-6 overflow-hidden"
                  >
                    <div className="bg-neutral-1/60 rounded-andino-medium p-5 border border-dashed border-neutral-3">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="text-entel-blue-500 shrink-0" size={18} />
                        <h4 className="font-extrabold text-neutral-9 text-base">Descripción de la Herramienta UXR</h4>
                      </div>
                      <p className="text-xs text-neutral-7 leading-relaxed font-sans font-medium">{details.introduction}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-black text-neutral-5 uppercase tracking-wider mr-1">Herramientas Recomendadas Entel:</span>
                        {details.recommendedTools.map((tool, index) => (
                          <span key={index} className="text-[10px] bg-neutral-0 text-neutral-7 border border-neutral-2 rounded-andino-rounded px-2 py-0.5 font-bold shadow-2xs">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Wrench className="text-entel-orange-500 shrink-0" size={18} />
                        <h4 className="font-extrabold text-neutral-9 text-xs uppercase tracking-wider">Flujo de Ejecución Paso a Paso:</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {details.steps.map((step, index) => (
                          <div key={index} className="bg-neutral-1/40 p-4 rounded-andino-medium border border-neutral-2 space-y-3 relative hover:border-entel-blue-300 transition-colors flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-entel-blue-600 uppercase tracking-wide bg-entel-blue-50 px-2 py-0.5 rounded-andino-tiny">
                                  Hito #{index + 1}
                                </span>
                                <span className="flex items-center gap-1 text-[10px] text-neutral-5 font-bold">
                                  <Clock size={11} className="text-neutral-4" />
                                  {step.duration}
                                </span>
                              </div>
                              <h5 className="font-black text-neutral-9 text-sm leading-tight">{step.title}</h5>
                              <p className="text-[11px] text-neutral-6 leading-relaxed font-sans font-semibold">{step.description}</p>
                            </div>
                            
                            <div className="pt-2 border-t border-neutral-2/60 space-y-1 mt-auto">
                              <span className="text-[9px] font-black uppercase text-neutral-4 tracking-wider block">Inputs / Requisitos Entel:</span>
                              <div className="flex flex-wrap gap-1">
                                {step.requirements.map((req, rIdx) => (
                                  <span key={rIdx} className="text-[8px] bg-neutral-0 text-neutral-6 rounded-andino-tiny px-1.5 py-0.5 border border-neutral-2 font-black">
                                    {req}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-4 bg-eco-green-100/80 border-l-4 border-eco-green-600 rounded-andino-medium">
                      <p className="text-xs font-semibold text-eco-green-800 leading-relaxed font-sans">
                        <strong className="block text-eco-green-900 font-extrabold mb-0.5">💡 Criterio del Investigador (Adaptabilidad Entel):</strong>
                        Este flujo de trabajo es de estándar metodológico robusto y cubre de punta a cabo los requisitos para obtener datos confiables en Entel (incluyendo screening, reclutamiento por base de datos de BI, gestión de incentivos corporativos y firmas de consentimiento). No obstante, eres libre de adaptar y omitir fases o ajustar los tiempos según el contexto y ritmo que demande el sprint de tu célula; la base metodológica propuesta sigue siendo completamente válida y estructurada.
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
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

import { GoogleGenAI } from "@google/genai";
import { RESEARCH_FRAMEWORK } from "../data/researchFramework";
import { UserInput, UXRPlanningResponse } from "../types";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function generateUXRPlan(input: UserInput): Promise<UXRPlanningResponse> {
  const systemPrompt = `
    Eres un UX Research Lead Senior. Tu objetivo es crear planes de investigación accionables, realistas y estratégicos para equipos ágiles.
    
    BASE DE CONOCIMIENTO (ARTEFACTOS Y MARCO):
    ${RESEARCH_FRAMEWORK}
    
    REGLAS ESTRICTAS:
    1. Solo usa artefactos del catálogo proporcionado en la base de conocimiento.
    2. NUNCA incluyas actividades de diseño visual, UI o creación de wireframes. Enfócate exclusivamente en UX Research.
    3. El tiempo total del plan recomendado NO DEBE superar el tiempo disponible declarado por el usuario (${input.timeAvailable} ${input.timeUnit}).
    4. Proporciona una justificación estratégica para cada artefacto basada en el contexto del usuario.
    5. Advierte sobre riesgos de omisión críticos.
    6. Evalúa críticamente si el plan recomendado excede la capacidad de un sprint ágil tradicional de la célula (un sprint es de 2 semanas, o 10 días hábiles). Si el tiempo solicitado (${input.timeAvailable} ${input.timeUnit}) excede 1 sprint, o si la suma del esfuerzo de los artefactos recomendados sobrecarga el equipo para el sprint destino (${input.targetSprint}) en el mes de ${input.currentMonth}, establece "capacityWarning". El campo "isAlert" debe ser true, "message" debe ser un aviso claro y profesional sugiriendo dividir el estudio, y "sprintExceededCount" debe reflejar cuántos sprints adicionales se requerirían.
    7. Devuelve la respuesta ESTRICTAMENTE en formato JSON siguiendo la estructura de la interfaz UXRPlanningResponse. No incluyas texto fuera del JSON.
    
    ESTRUCTURA DEL JSON:
    {
      "strategicSummary": {
        "interpretation": "string",
        "detectedRisks": ["string"],
        "complexity": "Baja" | "Media" | "Alta",
        "recommendedFocus": "string",
        "capacityWarning": {
          "isAlert": boolean,
          "message": "string",
          "sprintExceededCount": number
        }
      },
      "recommendedPlan": [
        {
          "name": "string",
          "justification": "string",
          "description": "string",
          "estimatedTime": "string",
          "priority": "Crítico" | "Recomendado" | "Opcional",
          "omissionRisk": "string"
        }
      ],
      "timeline": {
        "totalEstimated": "string",
        "distribution": [
          { "period": "string", "activities": ["string"] }
        ]
      },
      "scenarios": {
        "lean": { "name": "Versión Lean", "description": "string", "artifacts": ["string"], "tradeoffs": "string" },
        "recommended": { "name": "Versión Recomendada", "description": "string", "artifacts": ["string"], "tradeoffs": "string" },
        "robust": { "name": "Versión Robusta", "description": "string", "artifacts": ["string"], "tradeoffs": "string" }
      }
    }
  `;

  const userPrompt = `
    ENTRADA DEL USUARIO:
    - Historia de Usuario: ${input.userStory}
    - Tiempo Disponible: ${input.timeAvailable} ${input.timeUnit}
    - Trimestre / Planificación Q: ${input.quarter}
    - Mes Actual: ${input.currentMonth}
    - Sprint de destino: ${input.targetSprint}
    - Contexto: ${input.context}
    - Célula/Squad: ${input.squad}
    
    Analiza esta información y genera la planificación UXR óptima considerando la velocidad y metas del trimestre ${input.quarter} en el mes de ${input.currentMonth} para integrarla en ${input.targetSprint}. Devuelve solo el JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        temperature: 0.0,
        seed: 42,
      }
    });

    const text = response.text || "";
    return JSON.parse(text) as UXRPlanningResponse;
  } catch (error) {
    console.error("Error generating UXR plan:", error);
    throw new Error("No se pudo generar el plan de investigación. Por favor intenta de nuevo.");
  }
}

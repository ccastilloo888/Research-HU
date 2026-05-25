import React, { useState } from 'react';
import { Clock, Users, FileText, Layout, Upload, Send, Calendar } from 'lucide-react';
import { UserInput, TimeUnit } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface UXRFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

const SQUADS = [
  'Growth', 'E-commerce', 'Seguros', 'App', 'Onboarding', 
  'Conversión', 'Fidelización', 'Core Product'
];

const QUARTER_MONTHS: Record<string, string[]> = {
  Q1: ['Enero', 'Febrero', 'Marzo'],
  Q2: ['Abril', 'Mayo', 'Junio'],
  Q3: ['Julio', 'Agosto', 'Septiembre'],
  Q4: ['Octubre', 'Noviembre', 'Diciembre'],
};

const QUARTER_SPRINTS: Record<string, string[]> = {
  Q1: ['Sprint 1', 'Sprint 2', 'Sprint 3', 'Sprint 4', 'Sprint 5', 'Sprint 6'],
  Q2: ['Sprint 7', 'Sprint 8', 'Sprint 9', 'Sprint 10', 'Sprint 11', 'Sprint 12', 'Sprint 13'],
  Q3: ['Sprint 14', 'Sprint 15', 'Sprint 16', 'Sprint 17', 'Sprint 18', 'Sprint 19'],
  Q4: ['Sprint 20', 'Sprint 21', 'Sprint 22', 'Sprint 23', 'Sprint 24', 'Sprint 25', 'Sprint 26'],
};

export const UXRForm: React.FC<UXRFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserInput>({
    userStory: '',
    timeAvailable: 1,
    timeUnit: '1 sprint',
    context: '',
    squad: SQUADS[0],
    quarter: 'Q2',
    currentMonth: 'Mayo',
    targetSprint: 'Sprint 7',
  });

  const handleTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as TimeUnit;
    let amt = 1;
    if (val === 'medio sprint') amt = 0.5;
    if (val === '2 sprints') amt = 2;
    setFormData(prev => ({
      ...prev,
      timeUnit: val,
      timeAvailable: amt
    }));
  };

  const handleQuarterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const q = e.target.value;
    const months = QUARTER_MONTHS[q] || [];
    const sprints = QUARTER_SPRINTS[q] || [];
    setFormData(prev => ({
      ...prev,
      quarter: q,
      currentMonth: months[0] || '',
      targetSprint: sprints[0] || '',
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setFormData(prev => ({ ...prev, userStory: prev.userStory + '\n' + text }));
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.userStory.trim()) return;
    onSubmit(formData);
  };

  const availableMonths = QUARTER_MONTHS[formData.quarter] || [];
  const availableSprints = QUARTER_SPRINTS[formData.quarter] || [];

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6 w-full bg-neutral-0 p-8 rounded-andino-medium shadow-m border border-neutral-2"
    >
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
          <FileText size={18} className="text-entel-blue-500" />
          Historia de Usuario (HU)
        </label>
        <div className="relative group">
          <textarea
            required
            className="w-full min-h-[140px] p-4 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all resize-none text-neutral-8 placeholder-neutral-5 outline-none font-sans"
            placeholder="Como usuario de la app móvil quiero visualizar mi consumo de datos y saldo disponible para evitar quedarme sin internet de manera imprevista..."
            value={formData.userStory}
            onChange={(e) => setFormData({ ...formData, userStory: e.target.value })}
          />
          <label className="absolute bottom-3 right-3 p-2 bg-neutral-0 border border-neutral-3 rounded-andino-small cursor-pointer hover:bg-neutral-1 transition-colors shadow-xs">
            <Upload size={14} className="text-neutral-7" />
            <input type="file" className="hidden" accept=".txt,.md,.pdf,.docx" onChange={handleFileChange} />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
            <Clock size={18} className="text-entel-blue-500" />
            Tiempo Disponible
          </label>
          <select
            className="w-full p-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-neutral-8 outline-none font-semibold cursor-pointer"
            value={formData.timeUnit}
            onChange={handleTimeChange}
          >
            <option value="medio sprint">Medio Sprint (1 semana / 5 días hábiles)</option>
            <option value="1 sprint">1 Sprint (2 semanas / 10 días hábiles)</option>
            <option value="2 sprints">2 Sprints (4 semanas / 20 días hábiles)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
            <Calendar size={18} className="text-entel-blue-500" />
            Planificación Q
          </label>
          <select
            className="w-full p-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-neutral-8 outline-none font-semibold cursor-pointer"
            value={formData.quarter}
            onChange={handleQuarterChange}
          >
            <option value="Q1">Q1 (Ene - Mar)</option>
            <option value="Q2">Q2 (Abr - Jun)</option>
            <option value="Q3">Q3 (Jul - Sep)</option>
            <option value="Q4">Q4 (Oct - Dic)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
            <Users size={18} className="text-entel-blue-500" />
            Squad / Célula
          </label>
          <select
            className="w-full p-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-neutral-8 outline-none font-semibold cursor-pointer"
            value={formData.squad}
            onChange={(e) => setFormData({ ...formData, squad: e.target.value })}
          >
            {SQUADS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Mes actual y Sprint de destino */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
            <Calendar size={18} className="text-entel-blue-500" />
            Mes Actual
          </label>
          <select
            className="w-full p-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-neutral-8 outline-none font-semibold cursor-pointer"
            value={formData.currentMonth}
            onChange={(e) => setFormData({ ...formData, currentMonth: e.target.value })}
          >
            {availableMonths.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
            <Clock size={18} className="text-entel-blue-500" />
            N° de Sprint Destino (Uso de Planificación)
          </label>
          <select
            className="w-full p-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-neutral-8 outline-none font-semibold cursor-pointer"
            value={formData.targetSprint}
            onChange={(e) => setFormData({ ...formData, targetSprint: e.target.value })}
          >
            {availableSprints.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-neutral-8">
          <Layout size={18} className="text-entel-blue-500" />
          Contexto del Proyecto
        </label>
        <textarea
          className="w-full min-h-[100px] p-4 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all resize-none text-neutral-8 placeholder-neutral-5 outline-none font-sans"
          placeholder="Ej: Es para el rediseño de la sección corporativa. Alta presión competitiva, queremos mejorar conversión antes del Q3."
          value={formData.context}
          onChange={(e) => setFormData({ ...formData, context: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={cn(
          "w-full py-4 px-6 rounded-andino-medium font-bold text-neutral-0 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-m",
          isLoading ? "bg-neutral-5 cursor-not-allowed" : "bg-entel-blue-500 hover:bg-entel-blue-600 hover:shadow-lg active:bg-entel-blue-800"
        )}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-andino-circle animate-spin" />
        ) : (
          <>
            <Send size={18} />
            Generar Planificación UXR
          </>
        )}
      </button>
    </motion.form>
  );
};

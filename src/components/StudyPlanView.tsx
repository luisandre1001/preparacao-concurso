import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Target,
  Flame,
  ArrowRight,
  BookOpen,
  Award,
  Loader2
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { CandidateAnalytics, getStoredStudyPlan, saveStudyPlan } from '../utils/storage';
import { TOPICS_DATA } from '../data/topicsData';
import { StudyPlan, TopicId } from '../types';

interface StudyPlanViewProps {
  analytics: CandidateAnalytics;
  onNavigate: (tab: string, topicId?: string) => void;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({ analytics, onNavigate }) => {
  const [daysAvailable, setDaysAvailable] = useState<number>(20);
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);
  const [loadingAiPlan, setLoadingAiPlan] = useState<boolean>(false);
  const [customAiPlan, setCustomAiPlan] = useState<string | null>(null);

  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>({});

  const toggleDayCheck = (dayIndex: number) => {
    setCompletedDays(prev => ({
      ...prev,
      [dayIndex]: !prev[dayIndex]
    }));
  };

  const handleGenerateAiPlan = async () => {
    setLoadingAiPlan(true);
    try {
      const res = await fetch('/api/tutor/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weakTopics: analytics.weakestTopics,
          daysAvailable,
          hoursPerDay
        })
      });
      const data = await res.json();
      setCustomAiPlan(data.plan || 'Plano gerado com sucesso!');
    } catch (e) {
      setCustomAiPlan('Erro ao comunicar com a IA para geração do plano de estudo.');
    } finally {
      setLoadingAiPlan(false);
    }
  };

  const weeklySchedule = [
    {
      day: 'Segunda-feira',
      topics: ['topico-1', 'topico-2'],
      activity: 'Conceitos Gerais, Arquitetura & Funcionamento de Computadores',
      type: 'Teoria + 15 Questões'
    },
    {
      day: 'Terça-feira',
      topics: ['topico-3', 'topico-4'],
      activity: 'Sistemas Operativos, Processadores de Texto & Apresentações',
      type: 'Teoria + Atalhos'
    },
    {
      day: 'Quarta-feira',
      topics: ['topico-5'],
      activity: 'Folhas de Cálculo (Fórmulas $A$1, SE, MÉDIA, CONT.SE)',
      type: 'Prática Intensiva'
    },
    {
      day: 'Quinta-feira',
      topics: ['topico-6', 'topico-7'],
      activity: 'Internet, Serviços Web & Redes de Computadores',
      type: 'Teoria + 20 Questões'
    },
    {
      day: 'Sexta-feira',
      topics: ['topico-8', 'topico-8-1', 'topico-8-2'],
      activity: 'SGBD, Linguagens de Programação & Conversões de Base',
      type: 'Modo Ensina-me'
    },
    {
      day: 'Sábado',
      topics: ['topico-8-3', 'topico-9', 'topico-10', 'topico-11', 'topico-12'],
      activity: 'Microprocessadores, Algoritmos & Teste de Mesa',
      type: 'Resolução Prática'
    },
    {
      day: 'Domingo',
      topics: [],
      activity: 'Simulado Oficial Completo (20 Questões) + Caderno de Erros',
      type: 'Simulado Cronometrado'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
              <Calendar className="w-3.5 h-3.5" />
              Cronograma Estruturado • Edital 2026
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Plano de Estudo Personalizado
            </h1>
            <p className="text-slate-300 text-sm mt-2 max-w-2xl leading-relaxed">
              Distribuição estratégica da matéria dos 12 tópicos de Informática 6.º Grau para garantir que nenhum conteúdo do concurso seja esquecido.
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-center min-w-[200px]">
            <span className="text-xs text-slate-400 uppercase font-medium">Meta Semanal</span>
            <div className="text-2xl font-black text-emerald-400 mt-1">
              100% Edital
            </div>
            <span className="text-[11px] text-slate-400">12 Tópicos Cobertos</span>
          </div>
        </div>
      </div>

      {/* AI Plan Customizer Bento Tile */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-base text-white">Gerador de Roteiro Inteligente por IA</h3>
          </div>
          <span className="text-xs text-teal-300 font-mono">Personalizado com os teus pontos fracos</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Dias até à Prova:
            </label>
            <input
              type="number"
              min="5"
              max="90"
              value={daysAvailable}
              onChange={e => setDaysAvailable(parseInt(e.target.value) || 15)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Horas de Estudo Diárias:
            </label>
            <input
              type="number"
              min="1"
              max="8"
              value={hoursPerDay}
              onChange={e => setHoursPerDay(parseInt(e.target.value) || 2)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleGenerateAiPlan}
              disabled={loadingAiPlan}
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              {loadingAiPlan ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Calculando Roteiro...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar Roteiro c/ IA</span>
                </>
              )}
            </button>
          </div>
        </div>

        {customAiPlan && (
          <div className="p-5 rounded-xl bg-slate-950 border border-teal-800/60 text-xs sm:text-sm text-slate-200 leading-relaxed space-y-3 whitespace-pre-line animate-fadeIn">
            <div className="flex items-center gap-2 font-bold text-teal-300 border-b border-slate-800 pb-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Roteiro Sugerido pelo Professor IA</span>
            </div>
            <ReactMarkdown>{customAiPlan}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* Weekly Schedule Bento Grid */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-4 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          Ciclo Semanal de Estudos Recomendado
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {weeklySchedule.map((item, idx) => {
            const isDone = completedDays[idx];
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isDone
                    ? 'bg-emerald-950/30 border-emerald-500/50'
                    : 'bg-slate-950/80 border-slate-800/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-white">{item.day}</span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                      {item.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {item.activity}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => toggleDayCheck(idx)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isDone ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span>{isDone ? 'Concluído' : 'Marcar Concluído'}</span>
                  </button>

                  {item.topics.length > 0 && (
                    <button
                      onClick={() => onNavigate('estudar', item.topics[0])}
                      className="text-xs text-emerald-400 hover:underline font-bold"
                    >
                      Estudar &rarr;
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

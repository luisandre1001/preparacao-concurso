import React from 'react';
import {
  Trophy,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  Award,
  Sparkles,
  BookOpen,
  BrainCircuit,
  ArrowRight,
  TrendingUp,
  Flame,
  Check,
  ChevronRight
} from 'lucide-react';
import { TOPICS_DATA } from '../data/topicsData';
import { CandidateAnalytics } from '../utils/storage';
import { UserProfile, TopicId } from '../types';

interface DashboardViewProps {
  analytics: CandidateAnalytics;
  profile: UserProfile;
  onNavigate: (tab: string, topicId?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  analytics,
  profile,
  onNavigate
}) => {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  // Readiness estimation (weights: questions answered, accuracy, simulations)
  const readiness = Math.min(
    100,
    Math.round(
      (Math.min(analytics.totalAnswered, 140) / 140) * 40 +
      (analytics.accuracyPercentage * 0.4) +
      (Math.min(analytics.simulationsCount, 5) / 5) * 20
    )
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Concurso Público da Educação 2026 • Província do Cubango
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Olá, {profile.name}!
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
              O teu plano de estudo exclusivo para a prova de <strong className="text-emerald-400">Informática 6.º Grau</strong> está ativo. Faltam poucos passos para dominar todos os 12 tópicos do programa oficial.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button
                id="btn-quick-simulado"
                onClick={() => onNavigate('simulados')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Iniciar Simulado Oficial</span>
              </button>
              <button
                id="btn-quick-ensina"
                onClick={() => onNavigate('ensina-me')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 text-sm font-semibold transition-colors"
              >
                <BrainCircuit className="w-4 h-4 text-emerald-400" />
                <span>Modo Ensina-me Interativo</span>
              </button>
              <button
                id="btn-quick-tutor"
                onClick={() => onNavigate('professor-ia')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-950/60 hover:bg-teal-900/60 text-teal-300 border border-teal-500/30 text-sm font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Falar com Professor IA</span>
              </button>
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="w-full lg:w-auto bg-slate-900/80 backdrop-blur border border-emerald-500/30 rounded-2xl p-5 flex flex-col items-center justify-center text-center min-w-[220px]">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">Índice de Prontidão</span>
            <div className="relative w-28 h-28 flex items-center justify-center my-1">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`${readiness >= 70 ? 'text-emerald-400' : readiness >= 40 ? 'text-amber-400' : 'text-rose-400'} transition-all duration-1000`}
                  strokeDasharray={`${readiness}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-white">{readiness}%</span>
                <span className="text-[10px] text-slate-400 font-medium">Preparado</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {readiness >= 75
                ? 'Excelente nível para aprovação!'
                : readiness >= 45
                ? 'Bom progresso! Continua a praticar.'
                : 'Inicia o teu plano de estudo hoje.'}
            </p>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Questões Respondidas</span>
            <div className="text-xl font-bold text-white mt-0.5">{analytics.totalAnswered} <span className="text-xs text-slate-500 font-normal">/ 145+</span></div>
            <span className="text-[11px] text-emerald-400 font-medium">{analytics.accuracyPercentage}% de precisão</span>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Simulados Feitos</span>
            <div className="text-xl font-bold text-white mt-0.5">{analytics.simulationsCount}</div>
            <span className="text-[11px] text-amber-400 font-medium">Média: {analytics.averageSimuladoScore}%</span>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Caderno de Erros</span>
            <div className="text-xl font-bold text-white mt-0.5">{analytics.wrongQuestionsPending}</div>
            <button
              onClick={() => onNavigate('caderno-erros')}
              className="text-[11px] text-rose-400 hover:underline font-medium"
            >
              Rever questões &rarr;
            </button>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Tempo de Estudo</span>
            <div className="text-xl font-bold text-white mt-0.5">{formatTime(analytics.totalStudySeconds)}</div>
            <span className="text-[11px] text-teal-400 font-medium">Sequência: {profile.streakDays} dias</span>
          </div>
        </div>
      </div>

      {/* Weak Topics Section */}
      {analytics.weakestTopics.length > 0 && (
        <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-900 border border-rose-800/40 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-base text-white">Pontos Fracos a Reforçar</h3>
            </div>
            <span className="text-xs text-rose-300">Tópicos com rendimento abaixo de 65%</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {analytics.weakestTopics.slice(0, 3).map(tId => {
              const topic = TOPICS_DATA.find(t => t.id === tId);
              const stats = analytics.topicAccuracy[tId];
              if (!topic) return null;
              return (
                <div key={tId} className="bg-slate-900/90 border border-rose-900/40 rounded-xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block truncate max-w-[180px]">
                      {topic.shortTitle}
                    </span>
                    <span className="text-[11px] text-rose-400 font-semibold">
                      {stats ? `${stats.percentage}% de acerto` : 'Pouca prática'}
                    </span>
                  </div>
                  <button
                    onClick={() => onNavigate('praticar', topic.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors"
                  >
                    Treinar &rarr;
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 12 Topics Overview Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              Programa Curricular Oficial (12 Tópicos)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Acompanha a tua evolução em cada tópico do programa do 6.º Grau
            </p>
          </div>
          <button
            onClick={() => onNavigate('programa')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            Ver Detalhes do Edital
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOPICS_DATA.map(topic => {
            const stats = analytics.topicAccuracy[topic.id];
            const answered = stats?.answered || 0;
            const accuracy = stats?.percentage || 0;

            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 transition-all duration-150 flex flex-col justify-between group hover:shadow-lg hover:shadow-emerald-950/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-emerald-400 font-mono border border-slate-700">
                      Tópico {topic.subNumber || topic.number}
                    </span>
                    {accuracy >= 70 && answered >= 5 ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <Check className="w-3 h-3" /> Dominado
                      </span>
                    ) : answered > 0 ? (
                      <span className="text-[10px] font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        Em estudo
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
                        Não iniciado
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1.5 text-slate-400">
                    <span>Respondidas: <strong className="text-white">{answered}</strong></span>
                    <span>Acerto: <strong className={accuracy >= 70 ? 'text-emerald-400' : accuracy > 0 ? 'text-amber-400' : 'text-slate-400'}>{accuracy}%</strong></span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        accuracy >= 70 ? 'bg-emerald-500' : accuracy >= 40 ? 'bg-amber-500' : 'bg-slate-700'
                      }`}
                      style={{ width: `${Math.min(100, (answered / 10) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onNavigate('estudar', topic.id)}
                      className="py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold text-center transition-colors"
                    >
                      Teoria
                    </button>
                    <button
                      onClick={() => onNavigate('praticar', topic.id)}
                      className="py-1.5 px-2.5 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold text-center transition-colors shadow-sm"
                    >
                      Praticar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

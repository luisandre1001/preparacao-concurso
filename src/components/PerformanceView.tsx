import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Download,
  Upload,
  RotateCcw,
  BookOpen,
  Check,
  Flame,
  Zap
} from 'lucide-react';
import {
  CandidateAnalytics,
  getStoredSimulations,
  exportAllCandidateData,
  importCandidateData
} from '../utils/storage';
import { TOPICS_DATA } from '../data/topicsData';
import { UserProfile } from '../types';

interface PerformanceViewProps {
  analytics: CandidateAnalytics;
  profile: UserProfile;
  onNavigate: (tab: string, topicId?: string) => void;
}

export const PerformanceView: React.FC<PerformanceViewProps> = ({
  analytics,
  profile,
  onNavigate
}) => {
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const simulations = getStoredSimulations();

  const handleExport = () => {
    const dataStr = exportAllCandidateData();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `educoncurso-desempenho-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = event => {
      const content = event.target?.result as string;
      if (content && importCandidateData(content)) {
        setImportStatus('Dados importados com sucesso! Recarrega a página.');
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setImportStatus('Erro ao importar ficheiro JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
              <BarChart3 className="w-3.5 h-3.5" />
              Painel Analítico de Desempenho
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Evolução e Estatísticas do Candidato
            </h1>
            <p className="text-slate-300 text-sm mt-2 max-w-2xl leading-relaxed">
              Métricas consolidadas de acertos, tempo dedicado por tema, histórico de simulados e prontidão geral para o Concurso de Educação 2026.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors border border-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Exportar Backup</span>
            </button>

            <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors border border-slate-700">
              <Upload className="w-3.5 h-3.5 text-teal-400" />
              <span>Importar Dados</span>
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>

        {importStatus && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500 text-xs text-emerald-200">
            {importStatus}
          </div>
        )}
      </div>

      {/* Main KPI Bento Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Taxa de Acerto Geral</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">
            {analytics.accuracyPercentage}%
          </div>
          <p className="text-[11px] text-slate-400">
            {analytics.totalCorrect} certas de {analytics.totalAnswered} respondidas
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Média nos Simulados</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-400">
            {analytics.averageSimuladoScore}%
          </div>
          <p className="text-[11px] text-slate-400">
            {analytics.simulationsCount} simulados realizados
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Caderno de Erros</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl font-extrabold text-rose-400">
            {analytics.wrongQuestionsPending}
          </div>
          <p className="text-[11px] text-slate-400">
            Questões a necessitar de revisão
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Sequência & Gamificação</span>
            <Flame className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-3xl font-extrabold text-teal-400">
            Nível {profile.level}
          </div>
          <p className="text-[11px] text-slate-400">
            {profile.xp} XP • {profile.streakDays} dias de estudo consecutivos
          </p>
        </div>
      </div>

      {/* Bento Grid: Performance by Topic */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              Aproveitamento nos 12 Tópicos do Programa
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Identifica onde estás forte e onde deves priorizar o teu treino
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOPICS_DATA.map(topic => {
            const stats = analytics.topicAccuracy[topic.id];
            const answered = stats?.answered || 0;
            const accuracy = stats?.percentage || 0;

            return (
              <div
                key={topic.id}
                className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold font-mono text-emerald-400">
                      Tópico {topic.subNumber || topic.number}
                    </span>
                    <h3 className="font-bold text-sm text-slate-200 mt-0.5">
                      {topic.shortTitle}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className={`text-base font-extrabold font-mono ${
                      accuracy >= 70 ? 'text-emerald-400' : accuracy >= 50 ? 'text-amber-400' : 'text-slate-400'
                    }`}>
                      {accuracy}%
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      {stats?.correct || 0}/{answered} acertos
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      accuracy >= 70 ? 'bg-emerald-500' : accuracy >= 50 ? 'bg-amber-500' : 'bg-slate-700'
                    }`}
                    style={{ width: `${Math.min(100, accuracy)}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    {answered === 0 ? 'Sem tentativas' : `${answered} questões respondidas`}
                  </span>
                  <button
                    onClick={() => onNavigate('praticar', topic.id)}
                    className="text-xs font-bold text-emerald-400 hover:text-emerald-300"
                  >
                    Treinar &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History of Simulations */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-4 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Histórico de Simulados Realizados
        </h2>

        {simulations.length === 0 ? (
          <div className="p-8 rounded-xl bg-slate-950 text-center text-xs text-slate-400 space-y-3">
            <p>Ainda não realizaste nenhum simulado cronometrado.</p>
            <button
              onClick={() => onNavigate('simulados')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
            >
              Fazer Primeiro Simulado
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="pb-3">Data</th>
                  <th className="pb-3">Tipo</th>
                  <th className="pb-3">Questões</th>
                  <th className="pb-3">Tempo</th>
                  <th className="pb-3">Nota Final</th>
                  <th className="pb-3">Resultado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {simulations.map(sim => (
                  <tr key={sim.id} className="text-slate-300">
                    <td className="py-3 font-mono">{sim.date}</td>
                    <td className="py-3 capitalize">{sim.type.replace('_', ' ')}</td>
                    <td className="py-3 font-mono">{sim.correctAnswers} / {sim.totalQuestions}</td>
                    <td className="py-3 font-mono">{Math.floor(sim.timeSpentSeconds / 60)} min</td>
                    <td className="py-3 font-mono font-bold text-white">{sim.scorePercentage}%</td>
                    <td className="py-3">
                      {sim.scorePercentage >= 50 ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                          Aprovado
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-bold">
                          Não Aprovado
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

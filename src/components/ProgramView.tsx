import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Info,
  Check
} from 'lucide-react';
import { TOPICS_DATA } from '../data/topicsData';
import { TopicInfo } from '../types';
import { CandidateAnalytics } from '../utils/storage';

interface ProgramViewProps {
  analytics: CandidateAnalytics;
  onNavigate: (tab: string, topicId?: string) => void;
}

export const ProgramView: React.FC<ProgramViewProps> = ({
  analytics,
  onNavigate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'todos' | 'fundamentos' | 'software' | 'sistemas' | 'algoritmos'>('todos');

  const filteredTopics = TOPICS_DATA.filter(topic => {
    const matchesSearch =
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.subtopics.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === 'todos') return true;
    if (selectedCategory === 'fundamentos') {
      return ['topico-1', 'topico-2', 'topico-9', 'topico-10', 'topico-11'].includes(topic.id);
    }
    if (selectedCategory === 'software') {
      return ['topico-3', 'topico-4', 'topico-5'].includes(topic.id);
    }
    if (selectedCategory === 'sistemas') {
      return ['topico-6', 'topico-7', 'topico-8'].includes(topic.id);
    }
    if (selectedCategory === 'algoritmos') {
      return ['topico-8-1', 'topico-8-2', 'topico-8-3', 'topico-12'].includes(topic.id);
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Info Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-2 border border-emerald-500/30">
              <BookOpen className="w-3.5 h-3.5" />
              Edital Oficial do Concurso
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Programa Oficial de Informática • 6.º Grau
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-3xl leading-relaxed">
              Estrutura curricular curricular oficial de 12 tópicos com as subáreas 8.1 (Linguagens), 8.2 (Sistemas de Numeração) e 8.3 (Arquitetura). 100% focado no concurso do Sector da Educação 2026.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/80 px-4 py-3 rounded-xl border border-slate-800 text-xs text-slate-300">
            <Info className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Exclusivo para a prova de Informática. Sem matérias externas.</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar tópico, conceito ou subtópico..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {[
            { id: 'todos', label: 'Todos (12 Tópicos)' },
            { id: 'fundamentos', label: 'Hardware & Arquitetura' },
            { id: 'software', label: 'SO & Escritório' },
            { id: 'sistemas', label: 'Redes, Web & BD' },
            { id: 'algoritmos', label: 'Numeração & Algoritmos' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {filteredTopics.map(topic => {
          const stats = analytics.topicAccuracy[topic.id];
          const answered = stats?.answered || 0;
          const accuracy = stats?.percentage || 0;

          return (
            <div
              key={topic.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 transition-all text-white shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono border border-emerald-500/20">
                      Tópico {topic.subNumber || topic.number}
                    </span>
                    {topic.isSubareaOf && (
                      <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 text-[11px] font-medium border border-teal-500/20">
                        Subárea de Aprofundamento
                      </span>
                    )}
                    {accuracy >= 70 && answered >= 5 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <Check className="w-3 h-3" /> Dominado
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {topic.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {topic.description}
                  </p>

                  {/* Subtopics Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase mr-1">Subtópicos:</span>
                    {topic.subtopics.map((sub, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800 text-[11px]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Topic Actions & Metrics */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800 min-w-[200px]">
                  <div className="text-right text-xs">
                    <div className="text-slate-400">
                      Prática: <strong className="text-white">{answered}</strong> questões
                    </div>
                    {answered > 0 && (
                      <div className="text-slate-400 text-[11px]">
                        Aproveitamento: <strong className={accuracy >= 70 ? 'text-emerald-400' : 'text-amber-400'}>{accuracy}%</strong>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate('estudar', topic.id)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Ver Teoria</span>
                    </button>

                    <button
                      onClick={() => onNavigate('praticar', topic.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-md shadow-emerald-950/40 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Treinar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  FileText,
  Save,
  ChevronRight,
  Bookmark,
  Share2
} from 'lucide-react';
import { TOPICS_DATA, getStudyMaterialByTopic } from '../data/topicsData';
import { TopicId } from '../types';
import { getTopicNotes, saveTopicNotes } from '../utils/storage';

interface StudyTheoryViewProps {
  initialTopicId?: string;
  onNavigate: (tab: string, topicId?: string) => void;
  onAskTutor: (context: string) => void;
}

export const StudyTheoryView: React.FC<StudyTheoryViewProps> = ({
  initialTopicId,
  onNavigate,
  onAskTutor
}) => {
  const [activeTopicId, setActiveTopicId] = useState<TopicId>(
    (initialTopicId as TopicId) || 'topico-1'
  );
  const [activeTab, setActiveTab] = useState<'teoria' | 'resumo' | 'exemplos' | 'pegadinhas' | 'anotacoes'>('teoria');
  const [notes, setNotes] = useState('');
  const [notesSaved, setNotesSaved] = useState(false);

  const currentTopic = TOPICS_DATA.find(t => t.id === activeTopicId) || TOPICS_DATA[0];
  const material = getStudyMaterialByTopic(activeTopicId);

  useEffect(() => {
    if (initialTopicId && TOPICS_DATA.some(t => t.id === initialTopicId)) {
      setActiveTopicId(initialTopicId as TopicId);
    }
  }, [initialTopicId]);

  useEffect(() => {
    setNotes(getTopicNotes(activeTopicId));
    setNotesSaved(false);
  }, [activeTopicId]);

  const handleSaveNotes = () => {
    saveTopicNotes(activeTopicId, notes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
      {/* Sidebar with 12 Topics Navigation */}
      <div className="lg:col-span-4 space-y-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sticky top-24">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              Tópicos do Programa
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">12 Tópicos</span>
          </div>

          <div className="space-y-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-1 no-scrollbar">
            {TOPICS_DATA.map(t => {
              const isSelected = t.id === activeTopicId;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTopicId(t.id);
                    setActiveTab('teoria');
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-950/40'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      isSelected ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-800 text-emerald-400'
                    }`}>
                      {t.subNumber || t.number}
                    </span>
                    <span className="truncate">{t.shortTitle}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={() => onNavigate('ensina-me')}
              className="w-full py-2 px-3 rounded-xl bg-teal-950/80 hover:bg-teal-900/80 border border-teal-500/30 text-teal-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Abrir Modo Ensina-me</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-8 space-y-6">
        {/* Topic Header Card */}
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono border border-emerald-500/30">
              Tópico {currentTopic.subNumber || currentTopic.number} do Edital
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onAskTutor(`Explica-me detalhadamente os pontos principais do tópico: ${currentTopic.title}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Pedir Resumo à IA</span>
              </button>
              <button
                onClick={() => onNavigate('praticar', currentTopic.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold transition-colors shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Resolver Questões</span>
              </button>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
            {currentTopic.title}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
            {currentTopic.description}
          </p>
        </div>

        {/* Study Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl overflow-x-auto no-scrollbar">
          {[
            { id: 'teoria', label: 'Teoria Completa', icon: BookOpen },
            { id: 'resumo', label: 'Pontos-Chave da Prova', icon: Lightbulb },
            { id: 'exemplos', label: 'Exemplos Práticos', icon: GraduationCap },
            { id: 'pegadinhas', label: 'Pegadinhas Comuns', icon: AlertTriangle },
            { id: 'anotacoes', label: 'Minhas Anotações', icon: FileText }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Teoria Completa */}
        {activeTab === 'teoria' && (
          <div className="space-y-6">
            {/* Overview */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white">
              <h3 className="text-base font-bold text-emerald-400 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Visão Geral do Tópico
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {material?.overview || 'Conteúdo teórico em consolidação com o programa oficial.'}
              </p>
            </div>

            {/* Fundamental Concepts */}
            {material?.fundamentalConcepts && material.fundamentalConcepts.length > 0 && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Conceitos Fundamentais
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {material.fundamentalConcepts.map((item, idx) => (
                    <div key={idx} className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5">
                      <h4 className="text-xs font-bold text-emerald-300 mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Sections */}
            {material?.detailedSections && material.detailedSections.map((sec, idx) => (
              <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                <h3 className="text-base font-bold text-emerald-400">{sec.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
                {sec.codeOrFormula && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
                    {sec.codeOrFormula}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Resumo & Pontos-Chave */}
        {activeTab === 'resumo' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
              <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                O que Não Podes Esquecer na Prova (Mnemónicas & Fórmulas)
              </h3>
              <ul className="space-y-2.5">
                {material?.keyMemorizationPoints?.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-xs sm:text-sm text-slate-200">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {material?.summaryBulletPoints && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                <h3 className="text-sm font-bold text-slate-200">Resumo Sintético para Revisão Rápida:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {material.summaryBulletPoints.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Exemplos Práticos */}
        {activeTab === 'exemplos' && (
          <div className="space-y-4">
            {material?.practicalExamples && material.practicalExamples.length > 0 ? (
              material.practicalExamples.map((ex, idx) => (
                <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                    Exemplo {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-white">{ex.title}</h3>
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <strong className="text-slate-200 block mb-1">Cenário / Enunciado Prático:</strong>
                    {ex.scenario}
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-xs sm:text-sm text-emerald-200 leading-relaxed font-mono whitespace-pre-line">
                    <strong className="text-emerald-300 block mb-1 font-sans">Resolução & Raciocínio Técnico:</strong>
                    {ex.solution}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
                Exemplos práticos adicionais estão disponíveis no simulador e no Modo Ensina-me.
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Pegadinhas e Erros Comuns */}
        {activeTab === 'pegadinhas' && (
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
              <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Pegadinhas Clássicas de Concurso Público
              </h3>
              <div className="space-y-3">
                {material?.commonMistakes && material.commonMistakes.length > 0 ? (
                  material.commonMistakes.map((item, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-start gap-2 text-rose-400 text-xs font-semibold">
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">ERRO TÍPICO</span>
                        <span>{item.mistake}</span>
                      </div>
                      <div className="flex items-start gap-2 text-emerald-300 text-xs pl-2 border-l-2 border-emerald-500">
                        <span className="font-semibold">CORRETO:</span>
                        <span>{item.correction}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">Sem armadilhas registadas para este tópico.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Minhas Anotações */}
        {activeTab === 'anotacoes' && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                Caderno Pessoal de Anotações – {currentTopic.shortTitle}
              </h3>
              {notesSaved && (
                <span className="text-xs text-emerald-400 font-semibold animate-pulse">
                  Anotações guardadas com sucesso!
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Escreve aqui os teus próprios resumos, mnemónicas ou dúvidas sobre este tópico. O texto é guardado automaticamente no teu navegador.
            </p>
            <textarea
              rows={10}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Escreve aqui as tuas observações para revisão..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 leading-relaxed font-sans"
            />
            <div className="flex justify-end">
              <button
                onClick={handleSaveNotes}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Guardar Anotações</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

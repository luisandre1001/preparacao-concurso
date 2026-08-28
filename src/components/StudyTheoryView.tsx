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
  ChevronLeft,
  RotateCw,
  HelpCircle,
  Clock,
  Layers,
  Table,
  Eye,
  EyeOff,
  Check,
  Zap,
  Target
} from 'lucide-react';
import { TOPICS_DATA, getStudyMaterialByTopic } from '../data/topicsData';
import { getFlashcardsByTopic } from '../data/flashcardsData';
import { TopicId, Flashcard } from '../types';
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
  const [activeTab, setActiveTab] = useState<
    'teoria' | 'subtopicos' | 'exercicios' | 'flashcards' | 'revisao15' | 'pegadinhas' | 'anotacoes'
  >('teoria');
  
  const [notes, setNotes] = useState('');
  const [notesSaved, setNotesSaved] = useState(false);

  // Flashcards state
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);
  const [showFlashcardHint, setShowFlashcardHint] = useState(false);
  const [flashcardsKnown, setFlashcardsKnown] = useState<Record<string, 'facil' | 'medio' | 'dificil'>>({});

  // Review questions state (reveal answer toggles)
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});

  const currentTopic = TOPICS_DATA.find(t => t.id === activeTopicId) || TOPICS_DATA[0];
  const material = getStudyMaterialByTopic(activeTopicId);
  const topicFlashcards: Flashcard[] = getFlashcardsByTopic(activeTopicId);

  useEffect(() => {
    if (initialTopicId && TOPICS_DATA.some(t => t.id === initialTopicId)) {
      setActiveTopicId(initialTopicId as TopicId);
    }
  }, [initialTopicId]);

  useEffect(() => {
    setNotes(getTopicNotes(activeTopicId));
    setNotesSaved(false);
    setCurrentFlashcardIndex(0);
    setIsFlashcardFlipped(false);
    setShowFlashcardHint(false);
    setRevealedAnswers({});
  }, [activeTopicId]);

  const handleSaveNotes = () => {
    saveTopicNotes(activeTopicId, notes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  const handleNextFlashcard = () => {
    setIsFlashcardFlipped(false);
    setShowFlashcardHint(false);
    setCurrentFlashcardIndex(prev => (prev + 1) % (topicFlashcards.length || 1));
  };

  const handlePrevFlashcard = () => {
    setIsFlashcardFlipped(false);
    setShowFlashcardHint(false);
    setCurrentFlashcardIndex(prev => (prev - 1 + (topicFlashcards.length || 1)) % (topicFlashcards.length || 1));
  };

  const handleRateFlashcard = (rating: 'facil' | 'medio' | 'dificil') => {
    const card = topicFlashcards[currentFlashcardIndex];
    if (card) {
      setFlashcardsKnown(prev => ({ ...prev, [card.id]: rating }));
    }
    handleNextFlashcard();
  };

  const toggleAnswerReveal = (idx: number) => {
    setRevealedAnswers(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const currentFlashcard = topicFlashcards[currentFlashcardIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
      {/* Sidebar with 12 Topics Navigation */}
      <div className="lg:col-span-4 space-y-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sticky top-24 shadow-sm">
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

          <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => onNavigate('ensina-me')}
              className="w-full py-2 px-3 rounded-xl bg-teal-950/80 hover:bg-teal-900/80 border border-teal-500/30 text-teal-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Modo Ensina-me Passo a Passo</span>
            </button>
            <button
              onClick={() => onNavigate('praticar', activeTopicId)}
              className="w-full py-2 px-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Resolver Questões deste Tópico</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-8 space-y-6">
        {/* Topic Header Card */}
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950/80 to-slate-900 border border-emerald-800/40 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono border border-emerald-500/30">
              Tópico {currentTopic.subNumber || currentTopic.number} do Edital Oficial
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onAskTutor(`Explica-me detalhadamente os pontos principais do tópico: ${currentTopic.title}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Pedir Explicação ao Tutor IA</span>
              </button>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
            {currentTopic.title}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
            {currentTopic.description}
          </p>

          {material?.learningObjectives && material.learningObjectives.length > 0 && (
            <div className="mt-4 pt-3 border-t border-emerald-800/40">
              <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                Objetivos de Aprendizagem para a Prova:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {material.learningObjectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-200">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pedagogical Tabs Navigation */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl overflow-x-auto no-scrollbar">
          {[
            { id: 'teoria', label: 'Teoria Completa', icon: BookOpen },
            { id: 'subtopicos', label: 'Subtópicos & Estrutura', icon: Layers },
            { id: 'flashcards', label: 'Flashcards', icon: Zap },
            { id: 'revisao15', label: 'Revisão 15 Min', icon: Clock },
            { id: 'exercicios', label: 'Exercícios Resolvidos', icon: GraduationCap },
            { id: 'pegadinhas', label: 'Pegadinhas Comuns', icon: AlertTriangle },
            { id: 'anotacoes', label: 'Minhas Anotações', icon: FileText }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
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
            {/* Introduction & Overview */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
              <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Introdução & Visão Geral
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {material?.introduction || material?.overview || 'Conteúdo teórico estruturado rigorosamente de acordo com o programa oficial do concurso.'}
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

            {/* Comparative Tables if available */}
            {material?.comparativeTables && material.comparativeTables.length > 0 && (
              <div className="space-y-4">
                {material.comparativeTables.map((tbl, idx) => (
                  <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                    <h3 className="text-sm font-bold text-teal-300 flex items-center gap-2">
                      <Table className="w-4 h-4" />
                      {tbl.title}
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden">
                        <thead className="bg-slate-950 text-slate-200 uppercase font-mono text-[10px] border-b border-slate-800">
                          <tr>
                            {tbl.headers.map((h, hi) => (
                              <th key={hi} className="p-2.5 font-bold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-slate-900/60">
                          {tbl.rows.map((row, ri) => (
                            <tr key={ri} className="hover:bg-slate-800/50 transition-colors">
                              {row.map((cell, ci) => (
                                <td key={ci} className="p-2.5 text-slate-300">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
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

        {/* TAB 2: Subtópicos & Estrutura */}
        {activeTab === 'subtopicos' && (
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white">
              <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                Estrutura de Subtópicos do Programa Oficial
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Subtemas cobrados especificamente na prova de Informática do 6.º Grau para este tópico:
              </p>

              {material?.subtopics && material.subtopics.length > 0 ? (
                <div className="space-y-4">
                  {material.subtopics.map((st, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-emerald-300">{st.title}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          Subtema {idx + 1}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                          <strong className="text-slate-200 block mb-1">O que é:</strong>
                          <p className="text-slate-300">{st.whatIs}</p>
                        </div>
                        <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                          <strong className="text-slate-200 block mb-1">Para que serve:</strong>
                          <p className="text-slate-300">{st.purpose}</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-xs">
                        <strong className="text-slate-200 block mb-1">Como funciona na prática:</strong>
                        <p className="text-slate-300 leading-relaxed">{st.howItWorks}</p>
                      </div>

                      {st.whatToMemorize && st.whatToMemorize.length > 0 && (
                        <div className="p-3 bg-amber-950/30 border border-amber-800/40 rounded-lg text-xs space-y-1">
                          <strong className="text-amber-300 block">O que memorizar para a prova:</strong>
                          <ul className="list-disc list-inside space-y-0.5 text-amber-200">
                            {st.whatToMemorize.map((m, mi) => (
                              <li key={mi}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {currentTopic.subtopics.map((stName, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{stName}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Flashcards de Memorização Ativa */}
        {activeTab === 'flashcards' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    Flashcards de Repetição Espaçada
                  </h3>
                  <p className="text-xs text-slate-400">
                    Testa a tua memória ativa antes de ver a resposta oficial.
                  </p>
                </div>
                <span className="text-xs font-mono px-3 py-1 bg-slate-800 text-emerald-400 rounded-lg font-bold">
                  {topicFlashcards.length > 0 ? `${currentFlashcardIndex + 1} / ${topicFlashcards.length}` : '0 / 0'}
                </span>
              </div>

              {currentFlashcard ? (
                <div className="space-y-4">
                  {/* The Card Box */}
                  <div
                    onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                    className="min-h-[220px] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-2 border-slate-700 hover:border-emerald-500/80 rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-lg relative group"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 font-semibold font-mono">
                        {currentFlashcard.subtopic}
                      </span>
                      <span className="text-[11px] flex items-center gap-1 text-slate-400 group-hover:text-emerald-400 transition-colors">
                        <RotateCw className="w-3 h-3" />
                        Clica para virar o cartão
                      </span>
                    </div>

                    <div className="py-4 text-center">
                      {!isFlashcardFlipped ? (
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-2 font-mono">
                            Pergunta / Conceito
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                            {currentFlashcard.front}
                          </h3>
                        </div>
                      ) : (
                        <div className="animate-fadeIn">
                          <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block mb-2 font-mono">
                            Resposta / Explicação Oficial
                          </span>
                          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed whitespace-pre-line text-left bg-emerald-950/40 p-4 rounded-xl border border-emerald-800/50 font-sans">
                            {currentFlashcard.back}
                          </p>
                        </div>
                      )}
                    </div>

                    {currentFlashcard.hint && (
                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        {showFlashcardHint ? (
                          <span className="text-amber-300 text-xs italic">
                            💡 Dica: {currentFlashcard.hint}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowFlashcardHint(true);
                            }}
                            className="text-slate-400 hover:text-amber-300 flex items-center gap-1 text-[11px]"
                          >
                            <HelpCircle className="w-3 h-3" />
                            Ver dica
                          </button>
                        )}
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          {currentFlashcard.difficulty}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Navigation and Rating Controls */}
                  <div className="flex items-center justify-between flex-wrap gap-2 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handlePrevFlashcard}
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs flex items-center gap-1 font-semibold transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Anterior
                      </button>
                      <button
                        onClick={handleNextFlashcard}
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs flex items-center gap-1 font-semibold transition-colors"
                      >
                        Próximo
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {isFlashcardFlipped && (
                      <div className="flex items-center gap-1.5 animate-fadeIn">
                        <span className="text-[11px] text-slate-400 mr-1">Autoavaliação:</span>
                        <button
                          onClick={() => handleRateFlashcard('dificil')}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-950/80 text-rose-300 hover:bg-rose-900 border border-rose-800/40 text-xs font-semibold"
                        >
                          Difícil
                        </button>
                        <button
                          onClick={() => handleRateFlashcard('medio')}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-950/80 text-amber-300 hover:bg-amber-900 border border-amber-800/40 text-xs font-semibold"
                        >
                          Médio
                        </button>
                        <button
                          onClick={() => handleRateFlashcard('facil')}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-950/80 text-emerald-300 hover:bg-emerald-900 border border-emerald-800/40 text-xs font-semibold"
                        >
                          Fácil
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">
                  Sem flashcards cadastrados para este tópico no momento.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Revisão Rápida de 15 Minutos */}
        {activeTab === 'revisao15' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Roteiro de Revisão Expressa (15 Minutos)
                </h3>
                <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold font-mono">
                  Alto Rendimento
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Este roteiro foi desenhado para consolidar os pontos de maior incidência em provas do concurso público em apenas 15 minutos de leitura ativa.
              </p>

              {/* Key memorization points */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  1. O que Não Podes Esquecer na Prova (Regras & Fórmulas):
                </h4>
                <ul className="space-y-2.5">
                  {material?.keyMemorizationPoints?.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 text-xs sm:text-sm text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Synthetic summary bullets */}
              {material?.summaryBulletPoints && (
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    2. Resumo Sintético das Ideias Centrais:
                  </h4>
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
          </div>
        )}

        {/* TAB 5: Exercícios Resolvidos & Perguntas de Revisão */}
        {activeTab === 'exercicios' && (
          <div className="space-y-6">
            {/* Solved Exercises */}
            {material?.solvedExercises && material.solvedExercises.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  Exercícios Resolvidos Passo a Passo
                </h3>
                {material.solvedExercises.map((ex, idx) => (
                  <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                      Exercício Resolvido {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-white">{ex.title}</h4>
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <strong className="text-slate-200 block mb-1">Enunciado:</strong>
                      {ex.statement}
                    </div>

                    <div className="space-y-2 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-xs text-emerald-200">
                      <strong className="text-emerald-300 block mb-1">Resolução Passo a Passo:</strong>
                      <ol className="list-decimal list-inside space-y-1">
                        {ex.stepByStepSolution.map((step, si) => (
                          <li key={si} className="text-slate-300 font-mono">{step}</li>
                        ))}
                      </ol>
                      <div className="pt-2 border-t border-emerald-800/40 font-bold text-emerald-300">
                        Resposta Final: {ex.finalAnswer}
                      </div>
                      {ex.pedagogicalTip && (
                        <div className="text-[11px] text-amber-300 italic pt-1">
                          💡 Dica de Prova: {ex.pedagogicalTip}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Practical Examples */}
            {material?.practicalExamples && material.practicalExamples.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white">Casos Práticos do Quotidiano</h3>
                {material.practicalExamples.map((ex, idx) => (
                  <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
                    <h4 className="text-sm font-bold text-emerald-300">{ex.title}</h4>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      <strong className="text-slate-200 block mb-1">Cenário:</strong>
                      {ex.scenario}
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/40 text-xs text-emerald-300 font-mono whitespace-pre-line">
                      <strong className="text-emerald-400 block mb-1 font-sans">Solução:</strong>
                      {ex.solution}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Review Questions with Interactive Answer Reveal */}
            {material?.reviewQuestions && material.reviewQuestions.length > 0 && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Perguntas de Autoavaliação Rápida
                </h3>
                <p className="text-xs text-slate-400">
                  Tenta responder mentalmente antes de revelar o gabarito comentado:
                </p>

                <div className="space-y-3">
                  {material.reviewQuestions.map((q, idx) => {
                    const isRevealed = revealedAnswers[idx];
                    return (
                      <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-200 flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono text-[10px] flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span>{q.question}</span>
                          </p>
                          <button
                            onClick={() => toggleAnswerReveal(idx)}
                            className="text-xs text-slate-400 hover:text-emerald-300 flex items-center gap-1 shrink-0 px-2 py-1 bg-slate-900 rounded border border-slate-800"
                          >
                            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            <span>{isRevealed ? 'Ocultar' : 'Ver Resposta'}</span>
                          </button>
                        </div>

                        {isRevealed && (
                          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-200 animate-fadeIn">
                            <strong className="text-emerald-300 block mb-0.5">Resposta Explicada:</strong>
                            <span>{q.answer}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: Pegadinhas e Erros Comuns */}
        {activeTab === 'pegadinhas' && (
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
              <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Pegadinhas Clássicas de Concurso Público
              </h3>
              <p className="text-xs text-slate-400">
                Identifica os erros conceituais que a banca examinadora mais utiliza para induzir os candidatos ao erro.
              </p>
              <div className="space-y-3">
                {material?.commonMistakes && material.commonMistakes.length > 0 ? (
                  material.commonMistakes.map((item, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-start gap-2 text-rose-400 text-xs font-semibold">
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">ERRO TÍPICO</span>
                        <span>{item.mistake}</span>
                      </div>
                      <div className="flex items-start gap-2 text-emerald-300 text-xs pl-2 border-l-2 border-emerald-500">
                        <span className="font-semibold">CORREÇÃO TÉCNICA:</span>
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

        {/* TAB 7: Minhas Anotações */}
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

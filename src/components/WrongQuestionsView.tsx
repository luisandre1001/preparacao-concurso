import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  BookOpen,
  Trash2,
  HelpCircle,
  Lightbulb,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { TOPICS_DATA } from '../data/topicsData';
import {
  getWrongQuestions,
  clearWrongQuestion,
  recordAttempt,
  WrongQuestionRecord
} from '../utils/storage';

interface WrongQuestionsViewProps {
  onNavigate: (tab: string, topicId?: string) => void;
  onAskTutorWithQuestion: (question: Question, selectedAnswer: string) => void;
}

export const WrongQuestionsView: React.FC<WrongQuestionsViewProps> = ({
  onNavigate,
  onAskTutorWithQuestion
}) => {
  const [wrongMap, setWrongMap] = useState<Record<string, WrongQuestionRecord>>({});
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  const loadData = () => {
    const data = getWrongQuestions();
    setWrongMap(data);
    const keys = Object.keys(data);
    if (keys.length > 0 && !activeQuestionId) {
      setActiveQuestionId(keys[0]);
    } else if (keys.length === 0) {
      setActiveQuestionId(null);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const wrongQuestionIds = Object.keys(wrongMap);
  const wrongQuestionsList: Question[] = wrongQuestionIds
    .map(id => ALL_QUESTIONS.find(q => q.id === id))
    .filter(Boolean) as Question[];

  const currentQuestion = wrongQuestionsList.find(q => q.id === activeQuestionId) || wrongQuestionsList[0];
  const currentRecord = currentQuestion ? wrongMap[currentQuestion.id] : null;

  const handleSelectOption = (key: 'a' | 'b' | 'c' | 'd') => {
    if (isSubmitted) return;
    setSelectedAnswer(key);
  };

  const handleRetrySubmit = () => {
    if (!selectedAnswer || !currentQuestion || isSubmitted) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setIsSubmitted(true);

    recordAttempt({
      id: `att-wrong-${Date.now()}`,
      questionId: currentQuestion.id,
      topicId: currentQuestion.topicId,
      selectedAnswer,
      isCorrect,
      timestamp: Date.now(),
      timeSpentSeconds: 15,
      mode: 'revisao_erros'
    });

    if (isCorrect) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (e) {}
    }

    // Refresh state
    setTimeout(() => {
      loadData();
    }, 500);
  };

  const handleNextWrong = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setAiExplanation(null);
    const currentIndex = wrongQuestionsList.findIndex(q => q.id === activeQuestionId);
    if (currentIndex >= 0 && currentIndex < wrongQuestionsList.length - 1) {
      setActiveQuestionId(wrongQuestionsList[currentIndex + 1].id);
    } else if (wrongQuestionsList.length > 0) {
      setActiveQuestionId(wrongQuestionsList[0].id);
    }
  };

  const handleRemove = (qId: string) => {
    clearWrongQuestion(qId);
    loadData();
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setAiExplanation(null);
  };

  const handleAskAiExplanation = async () => {
    if (!currentQuestion) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/tutor/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          options: currentQuestion.options,
          selectedAnswer: currentRecord?.lastAttemptAnswer || 'a',
          correctAnswer: currentQuestion.correctAnswer,
          topicName: currentQuestion.topicId,
          subtopic: currentQuestion.subtopic
        })
      });
      const data = await res.json();
      setAiExplanation(data.explanation || 'Explicação do professor indisponível no momento.');
    } catch (e) {
      setAiExplanation('Erro de comunicação com o tutor inteligente.');
    } finally {
      setLoadingAi(false);
    }
  };

  if (wrongQuestionsList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center text-white space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Caderno de Erros Limpo!</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Parabéns! Não tens nenhuma questão pendente de revisão ou já dominaste todas as questões erradas anteriores.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('praticar')}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              Praticar Mais Questões
            </button>
            <button
              onClick={() => onNavigate('simulados')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              Fazer Simulado
            </button>
          </div>
        </div>
      </div>
    );
  }

  const topicObj = currentQuestion ? TOPICS_DATA.find(t => t.id === currentQuestion.topicId) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-950/60 via-slate-900 to-slate-900 border border-rose-800/40 rounded-2xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold mb-2 border border-rose-500/30">
            <AlertTriangle className="w-3.5 h-3.5" />
            Repetição Espaçada de Erros
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Caderno de Erros ({wrongQuestionsList.length} questões)
          </h1>
          <p className="text-slate-300 text-xs mt-1 leading-relaxed">
            Acerta 2 vezes seguidas cada questão para eliminá-la do teu caderno de erros e fixar a matéria.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Tens a certeza de que queres limpar todo o caderno de erros?')) {
              localStorage.removeItem('educoncurso_wrong_questions');
              loadData();
            }
          }}
          className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 border border-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Limpar Tudo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of Mistakes */}
        <div className="lg:col-span-4 space-y-2 max-h-[600px] overflow-y-auto pr-1 no-scrollbar">
          {wrongQuestionsList.map((q, idx) => {
            const isSelected = q.id === activeQuestionId;
            const rec = wrongMap[q.id];
            return (
              <button
                key={q.id}
                onClick={() => {
                  setActiveQuestionId(q.id);
                  setSelectedAnswer(null);
                  setIsSubmitted(false);
                  setAiExplanation(null);
                }}
                className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all space-y-1 ${
                  isSelected
                    ? 'bg-rose-950/60 border-rose-500 text-white shadow-md'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>#{idx + 1} • {q.topicId}</span>
                  <span className="text-rose-400 font-bold">{rec?.attemptsCount || 1} erro(s)</span>
                </div>
                <div className="font-semibold line-clamp-2 text-white">
                  {q.question}
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>Progresso: {rec?.consecutiveCorrectCount || 0}/2 acertos</span>
                  <span className="text-emerald-400">Revisar &rarr;</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Active Question Solver */}
        {currentQuestion && (
          <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
              <span className="px-2.5 py-0.5 rounded bg-slate-800 text-emerald-400 font-bold font-mono">
                {topicObj?.shortTitle || currentQuestion.topicId}
              </span>
              <button
                onClick={() => handleRemove(currentQuestion.id)}
                className="text-slate-400 hover:text-rose-400 flex items-center gap-1 text-[11px]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remover do Caderno</span>
              </button>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed">
              {currentQuestion.question}
            </h2>

            {currentQuestion.codeSnippet && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
                {currentQuestion.codeSnippet}
              </div>
            )}

            {/* Options */}
            <div className="space-y-3 pt-2">
              {(['a', 'b', 'c', 'd'] as const).map(key => {
                const isSelected = selectedAnswer === key;
                const isCorrect = isSubmitted && key === currentQuestion.correctAnswer;
                const isWrong = isSubmitted && isSelected && key !== currentQuestion.correctAnswer;

                let style = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:bg-slate-800/80';
                if (isSelected && !isSubmitted) style = 'bg-rose-950/80 border-rose-500 text-rose-100 ring-1 ring-rose-500';
                else if (isCorrect) style = 'bg-emerald-950/90 border-emerald-500 text-emerald-100 ring-2 ring-emerald-500';
                else if (isWrong) style = 'bg-rose-950/90 border-rose-500 text-rose-100 ring-2 ring-rose-500';

                return (
                  <button
                    key={key}
                    onClick={() => handleSelectOption(key)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${style}`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 uppercase font-mono ${
                      isCorrect ? 'bg-emerald-500 text-slate-950' : isWrong ? 'bg-rose-500 text-white' : isSelected ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {key}
                    </div>
                    <div className="text-xs sm:text-sm leading-relaxed pt-0.5">
                      {currentQuestion.options[key]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Submit / Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={handleAskAiExplanation}
                disabled={loadingAi}
                className="px-3.5 py-2 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-semibold flex items-center gap-1.5"
              >
                {loadingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-teal-400" />}
                <span>Por que errei? (IA)</span>
              </button>

              {!isSubmitted ? (
                <button
                  onClick={handleRetrySubmit}
                  disabled={!selectedAnswer}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:pointer-events-none text-slate-950 font-bold text-xs shadow-md transition-all"
                >
                  Tentar Novamente
                </button>
              ) : (
                <button
                  onClick={handleNextWrong}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  Próxima Questão do Caderno &rarr;
                </button>
              )}
            </div>

            {/* Feedback Breakdown */}
            {isSubmitted && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2 animate-fadeIn">
                <div className="font-bold text-emerald-400">
                  Justificativa Oficial:
                </div>
                <div className="text-slate-300 leading-relaxed">
                  {currentQuestion.explanation}
                </div>
              </div>
            )}

            {aiExplanation && (
              <div className="p-4 rounded-xl bg-slate-950 border border-teal-800/60 text-xs text-slate-200 leading-relaxed space-y-2 whitespace-pre-line animate-fadeIn">
                <div className="flex items-center gap-2 font-bold text-teal-300 border-b border-slate-800 pb-2">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Análise Pedagógica do Erro</span>
                </div>
                <div>{aiExplanation}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

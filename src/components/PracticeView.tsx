import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Clock,
  Filter,
  Lightbulb,
  Info,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, TopicId } from '../types';
import { ALL_QUESTIONS, getQuestionsByTopic } from '../data/questionsData';
import { TOPICS_DATA } from '../data/topicsData';
import { recordAttempt, toggleBookmark, getBookmarkedQuestionIds } from '../utils/storage';

interface PracticeViewProps {
  initialTopicId?: string;
  onAskTutorWithQuestion: (question: Question, selectedAnswer: string) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  initialTopicId,
  onAskTutorWithQuestion
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopicId || 'todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('todas');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  useEffect(() => {
    setBookmarkedIds(getBookmarkedQuestionIds());
  }, []);

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopic(initialTopicId);
      setCurrentIndex(0);
      resetQuestionState();
    }
  }, [initialTopicId]);

  // Filter questions pool
  const filteredQuestions: Question[] = ALL_QUESTIONS.filter(q => {
    if (selectedTopic !== 'todos' && q.topicId !== selectedTopic) return false;
    if (selectedDifficulty !== 'todas' && q.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const currentQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];
  const isBookmarked = currentQuestion ? bookmarkedIds.includes(currentQuestion.id) : false;

  const resetQuestionState = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setAiExplanation(null);
    setQuestionStartTime(Date.now());
  };

  const handleSelectOption = (key: 'a' | 'b' | 'c' | 'd') => {
    if (isSubmitted) return;
    setSelectedAnswer(key);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || !currentQuestion || isSubmitted) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);

    setIsSubmitted(true);

    // Save attempt in storage
    recordAttempt({
      id: `att-${Date.now()}`,
      questionId: currentQuestion.id,
      topicId: currentQuestion.topicId,
      selectedAnswer,
      isCorrect,
      timestamp: Date.now(),
      timeSpentSeconds: timeSpent,
      mode: 'pratica'
    });

    if (isCorrect) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#10b981', '#34d399', '#6ee7b7']
        });
      } catch (e) {}
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      resetQuestionState();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      resetQuestionState();
    }
  };

  const handleToggleBookmark = () => {
    if (!currentQuestion) return;
    const newState = toggleBookmark(currentQuestion.id);
    setBookmarkedIds(getBookmarkedQuestionIds());
  };

  const handleRequestAiExplanation = async () => {
    if (!currentQuestion || !selectedAnswer) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/tutor/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          options: currentQuestion.options,
          selectedAnswer,
          correctAnswer: currentQuestion.correctAnswer,
          topicName: currentQuestion.topicId,
          subtopic: currentQuestion.subtopic
        })
      });
      const data = await res.json();
      setAiExplanation(data.explanation || 'Não foi possível obter a explicação no momento.');
    } catch (e) {
      setAiExplanation('Erro de conexão ao solicitar explicação ao Professor IA.');
    } finally {
      setLoadingAi(false);
    }
  };

  if (!currentQuestion) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center text-white space-y-4">
        <HelpCircle className="w-12 h-12 text-slate-500 mx-auto" />
        <h3 className="text-lg font-bold">Nenhuma questão encontrada</h3>
        <p className="text-xs text-slate-400">Tenta ajustar os filtros de tópico ou dificuldade.</p>
        <button
          onClick={() => {
            setSelectedTopic('todos');
            setSelectedDifficulty('todas');
          }}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl"
        >
          Limpar Filtros
        </button>
      </div>
    );
  }

  const topicObj = TOPICS_DATA.find(t => t.id === currentQuestion.topicId);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Filter and Mode Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-white">
        <div className="flex flex-wrap items-center gap-3">
          {/* Topic Select */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-400" />
            <select
              value={selectedTopic}
              onChange={e => {
                setSelectedTopic(e.target.value);
                setCurrentIndex(0);
                resetQuestionState();
              }}
              className="bg-slate-950 border border-slate-700 text-xs rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 max-w-[200px] sm:max-w-[280px]"
            >
              <option value="todos">Todos os 12 Tópicos</option>
              {TOPICS_DATA.map(t => (
                <option key={t.id} value={t.id}>
                  {t.subNumber || t.number}. {t.shortTitle}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Select */}
          <select
            value={selectedDifficulty}
            onChange={e => {
              setSelectedDifficulty(e.target.value);
              setCurrentIndex(0);
              resetQuestionState();
            }}
            className="bg-slate-950 border border-slate-700 text-xs rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="todas">Todas as Dificuldades</option>
            <option value="facil">Fácil</option>
            <option value="medio">Médio</option>
            <option value="dificil">Difícil</option>
          </select>
        </div>

        {/* Counter and Bookmark */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
            {currentIndex + 1} / {filteredQuestions.length}
          </span>
          <button
            onClick={handleToggleBookmark}
            title={isBookmarked ? 'Remover dos favoritos' : 'Guardar nos favoritos'}
            className={`p-2 rounded-lg border transition-colors ${
              isBookmarked
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Question Box */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white shadow-xl space-y-6">
        {/* Header Tags */}
        <div className="flex items-center justify-between flex-wrap gap-2 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono border border-emerald-500/30">
              {topicObj?.shortTitle || 'Informática'}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-xs">
              {currentQuestion.subtopic}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase font-mono ${
              currentQuestion.difficulty === 'facil'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : currentQuestion.difficulty === 'medio'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {currentQuestion.difficulty}
            </span>
          </div>
        </div>

        {/* Question Text */}
        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {currentQuestion.codeSnippet && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
              {currentQuestion.codeSnippet}
            </div>
          )}
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {(['a', 'b', 'c', 'd'] as const).map(optionKey => {
            const isSelected = selectedAnswer === optionKey;
            const isCorrect = isSubmitted && optionKey === currentQuestion.correctAnswer;
            const isWrong = isSubmitted && isSelected && optionKey !== currentQuestion.correctAnswer;

            let optionStyle = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700';

            if (isSelected && !isSubmitted) {
              optionStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-100 ring-1 ring-emerald-500';
            } else if (isCorrect) {
              optionStyle = 'bg-emerald-950/90 border-emerald-500 text-emerald-100 ring-2 ring-emerald-500 shadow-md shadow-emerald-950/50';
            } else if (isWrong) {
              optionStyle = 'bg-rose-950/90 border-rose-500 text-rose-100 ring-2 ring-rose-500 shadow-md shadow-rose-950/50';
            }

            return (
              <button
                key={optionKey}
                onClick={() => handleSelectOption(optionKey)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 ${optionStyle}`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 uppercase font-mono ${
                  isCorrect
                    ? 'bg-emerald-500 text-slate-950'
                    : isWrong
                    ? 'bg-rose-500 text-white'
                    : isSelected
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {optionKey}
                </div>

                <div className="flex-1 text-xs sm:text-sm leading-relaxed pt-0.5">
                  {currentQuestion.options[optionKey]}
                </div>

                {isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                )}
                {isWrong && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Submit or Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === filteredQuestions.length - 1}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>Próxima</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {!isSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:pointer-events-none text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-950/40 transition-all"
            >
              Avançar para Próxima &rarr;
            </button>
          )}
        </div>

        {/* Feedback and Technical Justification */}
        {isSubmitted && (
          <div className="space-y-4 pt-4 border-t border-slate-800 animate-fadeIn">
            <div className={`p-4 rounded-xl border ${
              selectedAnswer === currentQuestion.correctAnswer
                ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200'
                : 'bg-rose-950/40 border-rose-800/60 text-rose-200'
            }`}>
              <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Resposta Correta! (+15 XP)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span>Resposta Incorreta. A opção correta é ({currentQuestion.correctAnswer.toUpperCase()}).</span>
                  </>
                )}
              </div>

              <div className="text-xs sm:text-sm leading-relaxed text-slate-300 mt-2">
                <strong className="text-white block mb-1">Justificativa Técnica Oficial:</strong>
                {currentQuestion.explanation}
              </div>
            </div>

            {/* AI Tutor Explanation Request */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-teal-950/50 border border-teal-800/50">
              <div className="flex items-center gap-2 text-xs text-teal-300">
                <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Queres que o Professor IA explique detalhadamente esta questão?</span>
              </div>
              <button
                onClick={handleRequestAiExplanation}
                disabled={loadingAi}
                className="px-3.5 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 border border-teal-500/30 text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0"
              >
                {loadingAi ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Gerando Explicação...</span>
                  </>
                ) : (
                  <>
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Explicar com IA</span>
                  </>
                )}
              </button>
            </div>

            {aiExplanation && (
              <div className="p-4 rounded-xl bg-slate-950 border border-teal-800/60 text-xs text-slate-200 leading-relaxed space-y-2 whitespace-pre-line">
                <div className="flex items-center gap-2 font-bold text-teal-300 border-b border-slate-800 pb-2">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Explicação do Professor IA</span>
                </div>
                <div>{aiExplanation}</div>
              </div>
            )}
          </div>
        )}

        {/* Mandatory Source Disclaimer */}
        <div className="pt-2 text-center">
          <span className="text-[11px] text-slate-500 font-mono">
            Fonte: {currentQuestion.source}
          </span>
        </div>
      </div>
    </div>
  );
};

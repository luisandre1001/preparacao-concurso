import React, { useState, useEffect } from 'react';
import {
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Flag,
  RotateCcw,
  Play,
  Check,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, SimulationResult, TopicId } from '../types';
import { ALL_QUESTIONS, generateSimuladoQuestions } from '../data/questionsData';
import { TOPICS_DATA } from '../data/topicsData';
import { saveSimulationResult } from '../utils/storage';

interface SimuladoViewProps {
  onNavigate: (tab: string, topicId?: string) => void;
}

export const SimuladoView: React.FC<SimuladoViewProps> = ({ onNavigate }) => {
  const [examState, setExamState] = useState<'config' | 'running' | 'result'>('config');
  const [questionsCount, setQuestionsCount] = useState<number>(20);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(40);
  const [simuladoType, setSimuladoType] = useState<'equilibrado' | 'topico' | 'pontos_fracos'>('equilibrado');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('topico-1');

  // Running Exam State
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, 'a' | 'b' | 'c' | 'd'>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);

  // Completed Result
  const [lastResult, setLastResult] = useState<SimulationResult | null>(null);

  // Timer Effect
  useEffect(() => {
    if (examState !== 'running') return;

    const interval = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          finishSimulado();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [examState]);

  const startSimulado = () => {
    let generated: Question[] = [];
    if (simuladoType === 'topico') {
      generated = generateSimuladoQuestions(questionsCount, [selectedTopicId]);
    } else {
      generated = generateSimuladoQuestions(questionsCount);
    }

    if (generated.length === 0) {
      generated = generateSimuladoQuestions(questionsCount);
    }

    setQuestions(generated);
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setTimeLeftSeconds(timeLimitMinutes * 60);
    setStartTime(Date.now());
    setExamState('running');
  };

  const handleSelectAnswer = (optionKey: 'a' | 'b' | 'c' | 'd') => {
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: optionKey
    }));
  };

  const handleToggleFlag = () => {
    setFlagged(prev => ({
      ...prev,
      [currentIndex]: !prev[currentIndex]
    }));
  };

  const finishSimulado = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    const topicBreakdown: Record<string, { total: number; correct: number }> = {};
    const questionDetails = questions.map((q, idx) => {
      const selected = answers[idx];
      const isCorrect = selected === q.correctAnswer;

      if (!topicBreakdown[q.topicId]) {
        topicBreakdown[q.topicId] = { total: 0, correct: 0 };
      }
      topicBreakdown[q.topicId].total += 1;

      if (!selected) {
        unanswered += 1;
      } else if (isCorrect) {
        correct += 1;
        topicBreakdown[q.topicId].correct += 1;
      } else {
        wrong += 1;
      }

      return {
        questionId: q.id,
        selectedAnswer: selected,
        correctAnswer: q.correctAnswer,
        isCorrect,
        markedForReview: flagged[idx] || false
      };
    });

    const scorePercentage = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

    const result: SimulationResult = {
      id: `sim-${Date.now()}`,
      date: new Date().toLocaleDateString('pt-PT'),
      timestamp: Date.now(),
      type: simuladoType,
      targetTopicId: simuladoType === 'topico' ? (selectedTopicId as TopicId) : undefined,
      totalQuestions: questions.length,
      correctAnswers: correct,
      wrongAnswers: wrong,
      unanswered,
      timeSpentSeconds: timeSpent,
      timeLimitSeconds: timeLimitMinutes * 60,
      scorePercentage,
      topicBreakdown,
      questionDetails
    };

    saveSimulationResult(result);
    setLastResult(result);
    setExamState('result');
    setShowConfirmSubmit(false);

    if (scorePercentage >= 70) {
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // 1. CONFIGURATION VIEW
  if (examState === 'config') {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 text-white shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
            <Award className="w-3.5 h-3.5" />
            Simulação de Exame Realista
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Simulador de Prova • EduConcurso 2026
          </h1>
          <p className="text-slate-300 text-sm mt-2 max-w-2xl leading-relaxed">
            Testa a tua preparação com cronómetro oficial, questões balanceadas de todos os 12 tópicos do edital e nota instantânea com análise de desempenho.
          </p>
        </div>

        {/* Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => {
              setSimuladoType('equilibrado');
              setQuestionsCount(20);
              setTimeLimitMinutes(45);
            }}
            className={`cursor-pointer rounded-2xl p-5 border transition-all ${
              simuladoType === 'equilibrado'
                ? 'bg-emerald-950/60 border-emerald-500 text-white ring-1 ring-emerald-500 shadow-lg shadow-emerald-950/40'
                : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                PROVA PADRÃO
              </span>
              <Award className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="font-bold text-base text-white">Simulado Completo</h3>
            <p className="text-xs text-slate-400 mt-1">20 questões cobrindo todos os 12 tópicos do edital.</p>
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Tempo: <strong>45 min</strong></span>
              <span>20 Questões</span>
            </div>
          </div>

          <div
            onClick={() => {
              setSimuladoType('pontos_fracos');
              setQuestionsCount(10);
              setTimeLimitMinutes(20);
            }}
            className={`cursor-pointer rounded-2xl p-5 border transition-all ${
              simuladoType === 'pontos_fracos'
                ? 'bg-amber-950/60 border-amber-500 text-white ring-1 ring-amber-500 shadow-lg shadow-amber-950/40'
                : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                TREINO RÁPIDO
              </span>
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="font-bold text-base text-white">Simulado Rápido</h3>
            <p className="text-xs text-slate-400 mt-1">10 questões selecionadas para revisão ágil de rotina.</p>
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Tempo: <strong>20 min</strong></span>
              <span>10 Questões</span>
            </div>
          </div>

          <div
            onClick={() => {
              setSimuladoType('topico');
              setQuestionsCount(10);
              setTimeLimitMinutes(20);
            }}
            className={`cursor-pointer rounded-2xl p-5 border transition-all ${
              simuladoType === 'topico'
                ? 'bg-teal-950/60 border-teal-500 text-white ring-1 ring-teal-500 shadow-lg shadow-teal-950/40'
                : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300">
                ESPECÍFICO
              </span>
              <BarChart3 className="w-5 h-5 text-teal-400" />
            </div>
            <h3 className="font-bold text-base text-white">Simulado por Tópico</h3>
            <p className="text-xs text-slate-400 mt-1">Foca o teste exclusivamente num único tema do programa.</p>
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Tempo: <strong>20 min</strong></span>
              <span>10 Questões</span>
            </div>
          </div>
        </div>

        {/* If Topic-Specific is chosen */}
        {simuladoType === 'topico' && (
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-2">
            <label className="text-xs font-bold text-slate-300 block">Escolhe o Tópico para o Simulado:</label>
            <select
              value={selectedTopicId}
              onChange={e => setSelectedTopicId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              {TOPICS_DATA.map(t => (
                <option key={t.id} value={t.id}>
                  {t.subNumber || t.number}. {t.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Start CTA */}
        <div className="flex justify-center pt-4">
          <button
            onClick={startSimulado}
            className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>Iniciar Simulado Agora ({questionsCount} Questões • {timeLimitMinutes} min)</span>
          </button>
        </div>
      </div>
    );
  }

  // 2. ACTIVE RUNNING EXAM VIEW
  if (examState === 'running') {
    const currentQ = questions[currentIndex];
    const isTimerUrgent = timeLeftSeconds < 300; // less than 5 min

    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
        {/* Top Control & Timer Bar */}
        <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4 sticky top-20 z-30 shadow-lg">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">
              Questão <strong className="text-white text-sm">{currentIndex + 1}</strong> de {questions.length}
            </span>
            <button
              onClick={handleToggleFlag}
              className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-colors ${
                flagged[currentIndex]
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 font-semibold'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Flag className={`w-3.5 h-3.5 ${flagged[currentIndex] ? 'fill-amber-400' : ''}`} />
              <span className="hidden sm:inline">{flagged[currentIndex] ? 'Marcada para Revisão' : 'Marcar para Revisão'}</span>
            </button>
          </div>

          {/* Countdown Clock */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-sm font-bold border ${
            isTimerUrgent
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-400 animate-pulse'
              : 'bg-slate-950 border-slate-800 text-emerald-400'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatTimer(timeLeftSeconds)}</span>
          </div>

          <button
            onClick={() => setShowConfirmSubmit(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            Entregar Prova
          </button>
        </div>

        {/* Main Grid: Question View + Question Navigation Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Question Box */}
          <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
              <span className="text-emerald-400 font-mono font-bold">
                Tópico: {currentQ.topicId} • {currentQ.subtopic}
              </span>
              <span className="text-slate-400 font-mono">
                {currentQ.difficulty.toUpperCase()}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed">
              {currentQ.question}
            </h2>

            {currentQ.codeSnippet && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
                {currentQ.codeSnippet}
              </div>
            )}

            {/* Options */}
            <div className="space-y-3 pt-2">
              {(['a', 'b', 'c', 'd'] as const).map(key => {
                const isSelected = answers[currentIndex] === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleSelectAnswer(key)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-emerald-950/90 border-emerald-500 text-emerald-100 ring-1 ring-emerald-500 shadow-md'
                        : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 uppercase font-mono ${
                      isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {key}
                    </div>
                    <div className="text-xs sm:text-sm leading-relaxed pt-0.5">
                      {currentQ.options[key]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
                disabled={currentIndex === questions.length - 1}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                <span>Próxima</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Palette Sidebar */}
          <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4">
            <h3 className="text-sm font-bold text-slate-200">Grelha de Respostas</h3>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => {
                const isAnswered = answers[idx] !== undefined;
                const isFlag = flagged[idx];
                const isCurrent = currentIndex === idx;

                let btnStyle = 'bg-slate-950 border-slate-800 text-slate-400';
                if (isCurrent) {
                  btnStyle = 'ring-2 ring-emerald-400 bg-emerald-950 border-emerald-500 text-emerald-200 font-bold';
                } else if (isFlag) {
                  btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold';
                } else if (isAnswered) {
                  btnStyle = 'bg-emerald-600 text-white font-bold border-emerald-500';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-10 rounded-xl border text-xs font-mono transition-all flex items-center justify-center relative ${btnStyle}`}
                  >
                    {idx + 1}
                    {isFlag && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 absolute top-1 right-1"></span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-600"></span>
                <span>Respondida ({Object.keys(answers).length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-950 border border-slate-800"></span>
                <span>Pendente ({questions.length - Object.keys(answers).length})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-amber-500/30 border border-amber-500"></span>
                <span>Marcada para Revisão</span>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmation Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4 shadow-2xl animate-scaleIn">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Finalizar e Entregar Prova?</h3>
                  <p className="text-xs text-slate-400">Revê o teu preenchimento antes de submeter.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1 text-slate-300">
                <div>• Questões respondidas: <strong className="text-emerald-400">{Object.keys(answers).length} de {questions.length}</strong></div>
                {questions.length - Object.keys(answers).length > 0 && (
                  <div className="text-rose-400 font-semibold">• Questões em branco: {questions.length - Object.keys(answers).length}</div>
                )}
                <div>• Tempo restante: <strong className="text-white font-mono">{formatTimer(timeLeftSeconds)}</strong></div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Continuar a Responder
                </button>
                <button
                  onClick={finishSimulado}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold shadow-md"
                >
                  Confirmar Entrega
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. RESULT VIEW
  if (examState === 'result' && lastResult) {
    const isApproved = lastResult.scorePercentage >= 50;

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        {/* Score Banner */}
        <div className={`rounded-2xl border p-6 sm:p-8 text-white shadow-xl ${
          lastResult.scorePercentage >= 70
            ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border-emerald-500/40'
            : lastResult.scorePercentage >= 50
            ? 'bg-gradient-to-br from-amber-950 via-slate-900 to-slate-900 border-amber-500/40'
            : 'bg-gradient-to-br from-rose-950 via-slate-900 to-slate-900 border-rose-500/40'
        }`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Resultado Oficial do Simulado
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {lastResult.scorePercentage >= 70
                  ? 'Excelente Desempenho! 🎯'
                  : isApproved
                  ? 'Aprovado! Bom Trabalho 👏'
                  : 'Necessita de Mais Treino 📚'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg leading-relaxed">
                {isApproved
                  ? 'Estás no caminho certo para a aprovação no concurso. Continua a consolidar os teus conhecimentos.'
                  : 'Identifica os tópicos com menor rendimento e utiliza o Modo Ensina-me para reforçar a teoria.'}
              </p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 text-center min-w-[180px]">
              <span className="text-xs text-slate-400 font-medium uppercase">Nota Final</span>
              <div className="text-4xl font-black text-white my-1">
                {lastResult.scorePercentage}%
              </div>
              <span className="text-xs text-emerald-400 font-semibold">
                {lastResult.correctAnswers} / {lastResult.totalQuestions} acertos
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400">Corretas</span>
            <div className="text-xl font-bold text-emerald-400 mt-1">{lastResult.correctAnswers}</div>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400">Incorretas</span>
            <div className="text-xl font-bold text-rose-400 mt-1">{lastResult.wrongAnswers}</div>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400">Não Respondidas</span>
            <div className="text-xl font-bold text-slate-400 mt-1">{lastResult.unanswered}</div>
          </div>
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-center">
            <span className="text-xs text-slate-400">Tempo Gasto</span>
            <div className="text-xl font-bold text-teal-400 mt-1">{Math.floor(lastResult.timeSpentSeconds / 60)} min</div>
          </div>
        </div>

        {/* Topic Breakdown */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-4">
          <h3 className="font-bold text-base text-white">Desempenho por Tópico</h3>
          <div className="space-y-3">
            {Object.entries(lastResult.topicBreakdown).map(([tId, stats]) => {
              const topic = TOPICS_DATA.find(t => t.id === tId);
              const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
              return (
                <div key={tId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-300">{topic?.shortTitle || tId}</span>
                    <span className={pct >= 70 ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {stats.correct}/{stats.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            onClick={() => setExamState('config')}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Fazer Outro Simulado</span>
          </button>

          <button
            onClick={() => onNavigate('caderno-erros')}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <span>Rever Questões no Caderno de Erros</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return null;
};

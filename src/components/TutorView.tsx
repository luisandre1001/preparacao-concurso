import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  BookOpen,
  HelpCircle,
  Lightbulb,
  PlusCircle,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  Trash2,
  RefreshCw
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { TOPICS_DATA } from '../data/topicsData';
import { Question } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isError?: boolean;
}

interface TutorViewProps {
  initialPrompt?: string;
  onNavigate: (tab: string, topicId?: string) => void;
}

const DEFAULT_WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  text: `**Olá, Candidato(a)!** Sou o teu **Professor IA de Informática**, preparado especificamente para te orientar rumo à aprovação no **Concurso Público de Ingresso Externo no Sector da Educação – 2026 (Governo Provincial do Cubango)**.

O meu escopo pedagógico é 100% focado no programa oficial de **Informática 6.º Grau (Tópicos 1 ao 12)**. Podes pedir-me:
- 💡 **Explicações didáticas** de qualquer conceito, memória, periférico ou protocolo de rede;
- 🔢 **Demonstrações passo a passo** de conversão de bases (Binário, Decimal, Hexadecimal, Octal);
- 📊 **Fórmulas e Funções de Excel/Calc** (=SE, =CONT.SE, =SOMASE, =PROCV, etc.);
- 🧩 **Rastreio de Algoritmos** e Teste de Mesa linha por linha;
- 📝 **Geração de questões inéditas** para testar os teus conhecimentos com gabarito comentado.

Em que tópico gostarias de focar os teus estudos hoje?`,
  timestamp: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
};

export const TutorView: React.FC<TutorViewProps> = ({ initialPrompt, onNavigate }) => {
  const [messages, setMessages] = useState<Message[]>([DEFAULT_WELCOME_MESSAGE]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('geral');
  const [loading, setLoading] = useState(false);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);

  // Generated question state
  const [generatedQuestion, setGeneratedQuestion] = useState<Question | null>(null);
  const [generatingQuestion, setGeneratingQuestion] = useState(false);
  const [selectedGenOption, setSelectedGenOption] = useState<string | null>(null);
  const [showGenExplanation, setShowGenExplanation] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialPrompt) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleClearChat = () => {
    setMessages([{
      ...DEFAULT_WELCOME_MESSAGE,
      id: `welcome-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
    }]);
    setLastFailedText(null);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const trimmedText = text.trim();
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: trimmedText,
      timestamp: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);
    setLastFailedText(null);

    try {
      const historyPayload = messages
        .filter(m => !m.isError)
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          text: m.text
        }));

      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: historyPayload,
          topicContext: selectedTopic !== 'geral' ? selectedTopic : undefined
        })
      });

      const data = await res.json();

      if (res.ok && (data.reply || data.message)) {
        const replyText = data.reply || data.message;
        const botMsg: Message = {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: replyText,
          timestamp: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botMsg]);
      } else {
        throw new Error(data.error || 'Erro ao processar mensagem pelo servidor.');
      }
    } catch (e: any) {
      console.error('Falha ao comunicar com Professor IA:', e);
      setLastFailedText(trimmedText);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: '⚠️ Não foi possível obter resposta do Professor IA no momento. Verifica a ligação ou tenta novamente.',
        timestamp: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleRetryLast = () => {
    if (lastFailedText) {
      handleSendMessage(lastFailedText);
    }
  };

  const handleGenerateQuestion = async () => {
    setGeneratingQuestion(true);
    setSelectedGenOption(null);
    setShowGenExplanation(false);
    try {
      const topicObj = TOPICS_DATA.find(t => t.id === selectedTopic) || TOPICS_DATA[0];
      const res = await fetch('/api/tutor/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicName: topicObj.title,
          subtopic: topicObj.shortTitle,
          difficulty: 'medio'
        })
      });
      const data = await res.json();
      if (data.question) {
        setGeneratedQuestion(data.question);
      }
    } catch (e) {
      console.error('Erro ao gerar questão pela IA:', e);
    } finally {
      setGeneratingQuestion(false);
    }
  };

  const quickPrompts = [
    'Como converter o número decimal 45 para binário e hexadecimal passo a passo?',
    'Qual a diferença entre a função CONT.SE e SOMASE no Microsoft Excel / LibreOffice Calc?',
    'Explica a função do Program Counter (PC) e do Instruction Register (IR) na CPU.',
    'Quais as principais diferenças entre memória RAM, ROM e memória Cache?',
    'Como fazer o teste de mesa (rastreio) de uma estrutura de repetição PARA?',
    'Quais as portas e diferenças entre os protocolos SMTP, POP3 e IMAP?'
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 border border-teal-800/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-3 border border-teal-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Tutor Pedagógico de Informática • Gemini 3.7 Flash
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Professor IA de Informática • Edital 2026
            </h1>
            <p className="text-slate-300 text-sm mt-2 max-w-2xl leading-relaxed">
              Tira dúvidas conceituais, pede resoluções passo a passo de conversão de bases e algoritmos, e treina com questões inéditas focadas na prova do Governo Provincial do Cubango.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs text-teal-300">
            <Bot className="w-5 h-5 text-teal-400 shrink-0" />
            <div>
              <span className="font-bold block text-white">100% Alinhado ao Edital</span>
              <span className="text-slate-400 text-[11px]">Exclusivo para Informática 6.º Grau</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid: Chat Stream + AI Sidebar Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Interactive Chat Stream */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl flex flex-col h-[650px] shadow-xl overflow-hidden">
            {/* Chat Header Controls */}
            <div className="bg-slate-950/80 px-5 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-sm text-white block">Professor IA</span>
                  <span className="text-[10px] text-teal-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                    Ativo • Gemini 3.7 Flash
                  </span>
                </div>
              </div>

              {/* Topic Focus Filter & Clear Chat */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedTopic}
                  onChange={e => setSelectedTopic(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-xs rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-teal-500 max-w-[170px] sm:max-w-[210px]"
                >
                  <option value="geral">Geral (Todo o Edital)</option>
                  {TOPICS_DATA.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.subNumber || t.number}. {t.shortTitle}
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleClearChat}
                  title="Limpar conversa e reiniciar"
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-rose-300 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 no-scrollbar">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-1 ${
                      msg.isError
                        ? 'bg-rose-900/40 border border-rose-500/40 text-rose-300'
                        : 'bg-teal-600/30 border border-teal-500/40 text-teal-300'
                    }`}>
                      {msg.isError ? <AlertCircle className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-none'
                        : msg.isError
                        ? 'bg-rose-950/60 border border-rose-800/80 text-rose-200 rounded-tl-none'
                        : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <div className="prose prose-invert prose-xs sm:prose-sm max-w-none space-y-2">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    )}

                    <div className="flex items-center justify-between gap-2 mt-2 pt-1 border-t border-white/5">
                      <span className={`text-[10px] font-mono ${
                        msg.role === 'user' ? 'text-emerald-200' : 'text-slate-500'
                      }`}>
                        {msg.timestamp}
                      </span>

                      {msg.isError && lastFailedText && (
                        <button
                          onClick={handleRetryLast}
                          className="inline-flex items-center gap-1 text-[11px] text-rose-300 hover:text-white font-semibold underline"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Tentar Novamente
                        </button>
                      )}
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0 mt-1">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-slate-400 text-xs py-2 animate-fadeIn">
                  <div className="w-7 h-7 rounded-lg bg-teal-600/30 border border-teal-500/40 flex items-center justify-center text-teal-300">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <span className="animate-pulse text-teal-300">O Professor IA está a redigir a resposta pedagógica...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Carousel */}
            <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider shrink-0">Sugestões:</span>
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[11px] whitespace-nowrap transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-4 bg-slate-950 border-t border-slate-800">
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={e => setInputMessage(e.target.value)}
                  placeholder="Escreve a tua dúvida sobre qualquer tópico do 6.º Grau..."
                  disabled={loading}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || loading}
                  className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span className="hidden sm:inline">Enviar</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Side: AI Question Generator & Study Tools */}
        <div className="lg:col-span-4 space-y-4">
          {/* Question Generator Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-2 text-teal-300">
                <PlusCircle className="w-4 h-4 text-teal-400" />
                Gerador de Questões Inéditas
              </h3>
              <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                Gemini 3.7
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Solicita à IA uma questão personalizada no modelo de escolha múltipla (A, B, C, D) do edital para testar a tua fixação.
            </p>

            <button
              onClick={handleGenerateQuestion}
              disabled={generatingQuestion}
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md"
            >
              {generatingQuestion ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Elaborando Questão...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar Questão de Treino</span>
                </>
              )}
            </button>

            {/* Generated Question Display */}
            {generatedQuestion && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pb-2 border-b border-slate-800">
                  <span>{generatedQuestion.subtopic}</span>
                  <span className="text-teal-400 uppercase font-bold">{generatedQuestion.difficulty}</span>
                </div>

                <p className="text-xs font-semibold text-slate-200 leading-relaxed">
                  {generatedQuestion.question}
                </p>

                <div className="space-y-2 pt-1">
                  {(['a', 'b', 'c', 'd'] as const).map(k => {
                    const isSelected = selectedGenOption === k;
                    const isCorrect = showGenExplanation && k === generatedQuestion.correctAnswer;
                    const isWrong = showGenExplanation && isSelected && k !== generatedQuestion.correctAnswer;

                    return (
                      <button
                        key={k}
                        onClick={() => {
                          setSelectedGenOption(k);
                          setShowGenExplanation(true);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-start gap-2 transition-colors ${
                          isCorrect
                            ? 'bg-emerald-950 border-emerald-500 text-emerald-200'
                            : isWrong
                            ? 'bg-rose-950 border-rose-500 text-rose-200'
                            : isSelected
                            ? 'bg-teal-950 border-teal-500 text-white'
                            : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span className="font-bold uppercase font-mono">{k})</span>
                        <span className="flex-1">{generatedQuestion.options[k]}</span>
                      </button>
                    );
                  })}
                </div>

                {showGenExplanation && (
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1 text-slate-300 animate-fadeIn">
                    <span className="font-bold text-emerald-400 block">Justificativa Técnica:</span>
                    <p>{generatedQuestion.explanation}</p>
                  </div>
                )}

                {/* Mandatory Disclaimer */}
                <div className="pt-2 text-center border-t border-slate-900">
                  <span className="text-[10px] text-amber-300/80 font-mono">
                    Questão gerada para estudo – não oficial.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Study Navigation Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-white space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Atalhos Pedagógicos</h4>
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('ensina-me')}
                className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-teal-500/40 text-xs flex items-center justify-between text-slate-300 hover:text-white transition-colors"
              >
                <span>Modo Ensina-me Passo a Passo</span>
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              </button>
              <button
                onClick={() => onNavigate('plano-estudo')}
                className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-teal-500/40 text-xs flex items-center justify-between text-slate-300 hover:text-white transition-colors"
              >
                <span>Gerar Plano de Estudos Personalizado</span>
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              </button>
              <button
                onClick={() => onNavigate('pratica')}
                className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-teal-500/40 text-xs flex items-center justify-between text-slate-300 hover:text-white transition-colors"
              >
                <span>Banco de 145+ Questões Oficiais</span>
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

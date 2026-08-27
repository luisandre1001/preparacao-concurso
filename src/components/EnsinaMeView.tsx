import React, { useState } from 'react';
import {
  BrainCircuit,
  Binary,
  Cpu,
  Table,
  Code2,
  Sparkles,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Zap,
  HelpCircle
} from 'lucide-react';
import { ENSINA_ME_MODULES } from '../data/ensinaMeData';
import { EnsinaMeModule } from '../types';

interface EnsinaMeViewProps {
  onNavigate: (tab: string, topicId?: string) => void;
  onAskTutor: (context: string) => void;
}

export const EnsinaMeView: React.FC<EnsinaMeViewProps> = ({ onNavigate, onAskTutor }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>('ensina-numeracao');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  // Interactive Conversion Tool State (Decimal <-> Binary <-> Hex)
  const [decInput, setDecInput] = useState<number>(25);

  // Interactive CPU Cycle Step State
  const [cpuCycleStep, setCpuCycleStep] = useState<number>(0);

  // Interactive Algorithm Dry-Run Step State
  const [algoStep, setAlgoStep] = useState<number>(0);

  const currentModule: EnsinaMeModule =
    ENSINA_ME_MODULES.find(m => m.id === activeModuleId) || ENSINA_ME_MODULES[0];
  const currentStep = currentModule.steps[activeStepIndex] || currentModule.steps[0];

  // Helper for binary division steps
  const getBinaryConversionSteps = (num: number) => {
    let n = Math.max(0, Math.floor(num));
    if (n === 0) return [{ dividend: 0, quotient: 0, remainder: 0 }];
    const steps: { dividend: number; quotient: number; remainder: number }[] = [];
    while (n > 0) {
      const q = Math.floor(n / 2);
      const r = n % 2;
      steps.push({ dividend: n, quotient: q, remainder: r });
      n = q;
    }
    return steps;
  };

  const binarySteps = getBinaryConversionSteps(decInput);
  const binaryValue = decInput >= 0 ? decInput.toString(2) : '0';
  const hexValue = decInput >= 0 ? decInput.toString(16).toUpperCase() : '0';
  const octalValue = decInput >= 0 ? decInput.toString(8) : '0';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Bento Grid Header */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-800/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-500/30">
              <BrainCircuit className="w-3.5 h-3.5" />
              Pedagogia Visual & Interativa
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Modo Ensina-me: Domínio Passo a Passo
            </h1>
            <p className="text-slate-300 text-sm mt-2 max-w-2xl leading-relaxed">
              Compreende a lógica prática dos temas mais complexos do 6.º Grau: Conversões de Bases Numéricas, Ciclo da CPU, Teste de Mesa de Algoritmos e Fórmulas de Planilhas.
            </p>
          </div>

          <button
            onClick={() => onAskTutor(`Explica-me detalhadamente o conceito do módulo: ${currentModule.title}`)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-bold transition-all shrink-0"
          >
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Tirar Dúvida com Professor IA</span>
          </button>
        </div>
      </div>

      {/* Bento Modules Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'ensina-numeracao',
            title: 'Sistemas de Numeração',
            sub: 'Decimal, Binário, Hexadecimal',
            icon: Binary,
            color: 'emerald'
          },
          {
            id: 'ensina-algoritmos',
            title: 'Algoritmos & Teste de Mesa',
            sub: 'Rastreio de Variáveis & Laços',
            icon: Code2,
            color: 'teal'
          },
          {
            id: 'ensina-cpu',
            title: 'Ciclo de Instrução da CPU',
            sub: 'Fetch, Decode & Execute',
            icon: Cpu,
            color: 'indigo'
          },
          {
            id: 'ensina-planilhas',
            title: 'Fórmulas & Referências',
            sub: '$A$1, SE, MÉDIA, CONT.SE',
            icon: Table,
            color: 'amber'
          }
        ].map(mod => {
          const Icon = mod.icon;
          const isSelected = activeModuleId === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => {
                setActiveModuleId(mod.id);
                setActiveStepIndex(0);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between group ${
                isSelected
                  ? 'bg-slate-900 border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 group-hover:text-emerald-400'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                )}
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{mod.sub}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Step-by-Step Pedagogical Guide */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-emerald-400">
                Módulo: {currentModule.title}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Passo {activeStepIndex + 1} de {currentModule.steps.length}
              </span>
            </div>

            {/* Steps Progress Tabs */}
            <div className="flex gap-2">
              {currentModule.steps.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeStepIndex === idx
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Passo {idx + 1}
                </button>
              ))}
            </div>

            {/* Current Step Content */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400 shrink-0" />
                {currentStep.title}
              </h2>

              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                {currentStep.content}
              </div>

              {currentStep.example && (
                <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-xl p-4 text-xs font-mono text-emerald-200 whitespace-pre-line">
                  <span className="text-emerald-400 font-sans font-bold block mb-1">Aplicação Prática:</span>
                  {currentStep.example}
                </div>
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                onClick={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
                disabled={activeStepIndex === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-semibold"
              >
                &larr; Anterior
              </button>

              <button
                onClick={() => setActiveStepIndex(prev => Math.min(currentModule.steps.length - 1, prev + 1))}
                disabled={activeStepIndex === currentModule.steps.length - 1}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-bold shadow-sm"
              >
                Próximo Passo &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Live Workbench */}
        <div className="lg:col-span-6 space-y-4">
          {/* 1. Interactive Conversion Workbench */}
          {activeModuleId === 'ensina-numeracao' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="font-bold text-sm flex items-center gap-2 text-emerald-300">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  Calculadora & Rastreio de Conversão
                </h3>
                <span className="text-[11px] text-slate-400 font-mono">Tempo Real</span>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Insere um número decimal para ver o passo a passo da conversão:
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="255"
                    value={decInput}
                    onChange={e => setDecInput(Math.max(0, Math.min(255, parseInt(e.target.value) || 0)))}
                    className="w-32 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-lg font-bold font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                  />
                  <div className="flex items-center gap-1 text-xs">
                    {[13, 25, 65, 128, 255].map(quick => (
                      <button
                        key={quick}
                        onClick={() => setDecInput(quick)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs"
                      >
                        {quick}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conversion Result Bento Tiles */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Binário (Base 2)</span>
                  <span className="text-base font-bold font-mono text-emerald-400">{binaryValue}₂</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Hexadecimal (Base 16)</span>
                  <span className="text-base font-bold font-mono text-teal-400">{hexValue}₁₆</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Octal (Base 8)</span>
                  <span className="text-base font-bold font-mono text-amber-400">{octalValue}₈</span>
                </div>
              </div>

              {/* Division Breakdown */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300 block">
                  Rastreio das Divisões Sucessivas por 2 (Leitura dos restos de baixo para cima):
                </span>
                <div className="bg-slate-950 rounded-xl p-3.5 border border-slate-800 font-mono text-xs space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                  {binarySteps.map((st, i) => (
                    <div key={i} className="flex items-center justify-between text-slate-300">
                      <span>{st.dividend} ÷ 2 = <strong>{st.quotient}</strong></span>
                      <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                        Resto: {st.remainder}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 mt-2 border-t border-slate-800 text-right text-emerald-400 font-bold">
                    Resultado: {binaryValue}₂
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Interactive Algorithm Workbench */}
          {activeModuleId === 'ensina-algoritmos' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="font-bold text-sm flex items-center gap-2 text-teal-300">
                  <Code2 className="w-4 h-4 text-teal-400" />
                  Simulador de Teste de Mesa (Dry Run)
                </h3>
                <span className="text-xs font-mono text-slate-400">Passo a Passo</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 space-y-1">
                <div className={algoStep === 0 ? 'bg-teal-950/80 text-teal-300 font-bold p-1 rounded' : 'p-1'}>
                  1: SOMA &larr; 0
                </div>
                <div className={algoStep >= 1 && algoStep <= 3 ? 'bg-teal-950/80 text-teal-300 font-bold p-1 rounded' : 'p-1'}>
                  2: PARA I DE 1 ATÉ 3 FAÇA
                </div>
                <div className={algoStep >= 1 && algoStep <= 3 ? 'bg-emerald-950/80 text-emerald-300 font-bold p-1 rounded pl-4' : 'p-1 pl-4'}>
                  3:   SOMA &larr; SOMA + (I * 2)
                </div>
                <div className={algoStep === 4 ? 'bg-teal-950/80 text-teal-300 font-bold p-1 rounded' : 'p-1'}>
                  4: ESCREVA("Resultado:", SOMA)
                </div>
              </div>

              {/* Step Tracking Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Tabela de Variáveis:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setAlgoStep(0)}
                      className="px-2.5 py-1 rounded bg-slate-800 text-xs text-slate-300 hover:text-white"
                    >
                      Reiniciar
                    </button>
                    <button
                      onClick={() => setAlgoStep(prev => Math.min(4, prev + 1))}
                      disabled={algoStep === 4}
                      className="px-3 py-1 rounded bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-xs font-bold text-white"
                    >
                      Executar Linha ({algoStep + 1}/5)
                    </button>
                  </div>
                </div>

                <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-xs font-mono">
                  <div className="grid grid-cols-4 pb-2 border-b border-slate-800 font-bold text-slate-400">
                    <span>Passo</span>
                    <span>Var I</span>
                    <span>Var SOMA</span>
                    <span>Saída</span>
                  </div>
                  <div className="space-y-1.5 pt-2">
                    <div className={`grid grid-cols-4 ${algoStep >= 0 ? 'text-white' : 'text-slate-600'}`}>
                      <span>#1 (Init)</span>
                      <span>-</span>
                      <span className="text-emerald-400">0</span>
                      <span>-</span>
                    </div>
                    <div className={`grid grid-cols-4 ${algoStep >= 1 ? 'text-white' : 'text-slate-600'}`}>
                      <span>#2 (I=1)</span>
                      <span>1</span>
                      <span className="text-emerald-400">0 + (1×2) = 2</span>
                      <span>-</span>
                    </div>
                    <div className={`grid grid-cols-4 ${algoStep >= 2 ? 'text-white' : 'text-slate-600'}`}>
                      <span>#3 (I=2)</span>
                      <span>2</span>
                      <span className="text-emerald-400">2 + (2×2) = 6</span>
                      <span>-</span>
                    </div>
                    <div className={`grid grid-cols-4 ${algoStep >= 3 ? 'text-white' : 'text-slate-600'}`}>
                      <span>#4 (I=3)</span>
                      <span>3</span>
                      <span className="text-emerald-400">6 + (3×2) = 12</span>
                      <span>-</span>
                    </div>
                    <div className={`grid grid-cols-4 font-bold ${algoStep >= 4 ? 'text-teal-300' : 'text-slate-600'}`}>
                      <span>#5 (Fim)</span>
                      <span>3</span>
                      <span>12</span>
                      <span className="text-amber-400">"Resultado: 12"</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Interactive CPU Cycle Workbench */}
          {activeModuleId === 'ensina-cpu' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="font-bold text-sm flex items-center gap-2 text-indigo-300">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  Simulador do Ciclo de Máquina
                </h3>
                <span className="text-xs font-mono text-slate-400">Fase Atual</span>
              </div>

              {/* Cycle Phases Flow */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                {[
                  { phase: '1. Busca (Fetch)', desc: 'Lê endereço do PC na RAM e transfere p/ IR' },
                  { phase: '2. Decodificação', desc: 'Unidade de Controlo interpreta o OpCode' },
                  { phase: '3. Execução', desc: 'ALU calcula e grava nos Registadores' }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCpuCycleStep(idx)}
                    className={`p-3 rounded-xl border transition-all text-left ${
                      cpuCycleStep === idx
                        ? 'bg-indigo-950 border-indigo-500 text-indigo-100 ring-2 ring-indigo-500/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="font-bold text-xs block text-white">{item.phase}</span>
                    <span className="text-[10px] text-slate-400 block mt-1 leading-snug">{item.desc}</span>
                  </button>
                ))}
              </div>

              {/* CPU Registers Bento Cards */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">PC (Program Counter)</span>
                  <span className="text-emerald-400 font-bold text-sm">0x0040A2</span>
                  <span className="text-[10px] text-slate-500 block">Próxima instrução na RAM</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">IR (Instruction Register)</span>
                  <span className="text-teal-400 font-bold text-sm">ADD R1, R2</span>
                  <span className="text-[10px] text-slate-500 block">Instrução corrente</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">UC (Unidade de Controlo)</span>
                  <span className="text-indigo-400 font-bold text-sm">DECODE_OP_0x14</span>
                  <span className="text-[10px] text-slate-500 block">Sinais de controlo ativos</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">ALU (ULA)</span>
                  <span className="text-amber-400 font-bold text-sm">R1 + R2 = 45</span>
                  <span className="text-[10px] text-slate-500 block">Operação aritmética</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. Interactive Spreadsheet Workbench */}
          {activeModuleId === 'ensina-planilhas' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="font-bold text-sm flex items-center gap-2 text-amber-300">
                  <Table className="w-4 h-4 text-amber-400" />
                  Laboratório de Fórmulas e Cifrão ($)
                </h3>
                <span className="text-xs font-mono text-slate-400">Planilha Interativa</span>
              </div>

              {/* Sample Spreadsheet Grid */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono border-collapse bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                  <thead>
                    <tr className="bg-slate-800 text-slate-400 text-center">
                      <th className="p-2 border border-slate-700">#</th>
                      <th className="p-2 border border-slate-700">A (Preço)</th>
                      <th className="p-2 border border-slate-700">B (Taxa Imposto)</th>
                      <th className="p-2 border border-slate-700">C (Fórmula c/ $B$1)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 text-center bg-slate-800/60 font-bold text-slate-400 border border-slate-700">1</td>
                      <td className="p-2 text-center border border-slate-800 text-emerald-400 font-bold">1000</td>
                      <td className="p-2 text-center border border-slate-800 text-amber-400 font-bold bg-amber-950/30">0.14 (IVA)</td>
                      <td className="p-2 border border-slate-800 text-slate-300">=A1*$B$1 &rarr; <strong>140</strong></td>
                    </tr>
                    <tr>
                      <td className="p-2 text-center bg-slate-800/60 font-bold text-slate-400 border border-slate-700">2</td>
                      <td className="p-2 text-center border border-slate-800 text-emerald-400 font-bold">2500</td>
                      <td className="p-2 text-center border border-slate-800 text-slate-500">-</td>
                      <td className="p-2 border border-slate-800 text-slate-300">=A2*$B$1 &rarr; <strong>350</strong></td>
                    </tr>
                    <tr>
                      <td className="p-2 text-center bg-slate-800/60 font-bold text-slate-400 border border-slate-700">3</td>
                      <td className="p-2 text-center border border-slate-800 text-emerald-400 font-bold">4000</td>
                      <td className="p-2 text-center border border-slate-800 text-slate-500">-</td>
                      <td className="p-2 border border-slate-800 text-slate-300">=A3*$B$1 &rarr; <strong>560</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
                <span className="font-bold text-emerald-300 block">Regra de Ouro para a Prova:</span>
                <p className="text-slate-300 leading-relaxed">
                  Quando copias a fórmula da célula C1 para C2 e C3, a parte <strong>A1</strong> vira automaticamente <strong>A2</strong> e <strong>A3</strong>, mas a parte <strong>$B$1</strong> permanece rigorosamente inalterada graças aos cifrões de bloqueio!
                </p>
              </div>
            </div>
          )}

          {/* Quick Practice Link */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sentiste segurança no conceito? Testa em questões de prova.</span>
            </div>
            <button
              onClick={() => onNavigate('praticar', currentModule.topicId)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
            >
              Treinar Questões &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

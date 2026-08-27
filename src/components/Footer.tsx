import React from 'react';
import { ShieldCheck, BookCheck, GraduationCap, MapPin, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-10 mt-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-base">EduConcurso 2026</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Plataforma de preparação especializada e intensiva para a prova de Informática do Concurso Público de Ingresso Externo no Sector da Educação – 2026.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>Governo Provincial do Cubango • Angola</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Escopo Curricular e Legal
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Conteúdos rigorosamente alinhados aos 12 tópicos do programa oficial do 6.º Grau. Não inclui matérias alheias ao concurso.
            </p>
            <div className="mt-3 p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-amber-300/90 font-mono">
              Aviso: Todas as questões geradas com auxílio de IA contêm a marcação: "Questão gerada para estudo – não oficial."
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Recursos de Aprendizagem
            </h4>
            <ul className="text-xs space-y-1.5 text-slate-400">
              <li>• 145+ Questões comentadas de Informática</li>
              <li>• Simulados cronometrados com nota e gabarito</li>
              <li>• Modo Ensina-me interativo (Conversões e Algoritmos)</li>
              <li>• Caderno de Erros com repetição ativa</li>
              <li>• Professor IA com suporte didático contínuo</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 EduConcurso – Informática 6.º Grau. Desenvolvido para o Concurso Público da Educação (Cubango).</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Versão 1.0.0</span>
            <span>•</span>
            <span className="text-emerald-400 font-medium">100% Focado no Edital</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  BrainCircuit,
  Trophy,
  Flame,
  User,
  Sparkles,
  Award,
  BarChart3,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  profile: UserProfile;
  wrongCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  profile,
  wrongCount
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Painel', icon: Trophy },
    { id: 'programa', label: 'Programa Oficial', icon: BookOpen },
    { id: 'estudar', label: 'Estudar Teoria', icon: GraduationCap },
    { id: 'praticar', label: 'Praticar Questões', icon: CheckCircle2 },
    { id: 'simulados', label: 'Simulados', icon: Award },
    { id: 'ensina-me', label: 'Modo Ensina-me', icon: BrainCircuit, badge: 'Interativo' },
    { id: 'caderno-erros', label: 'Caderno de Erros', icon: AlertTriangle, count: wrongCount },
    { id: 'professor-ia', label: 'Professor IA', icon: Sparkles, highlight: true },
    { id: 'desempenho', label: 'Desempenho', icon: BarChart3 },
    { id: 'plano-estudo', label: 'Plano de Estudo', icon: Calendar },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      {/* Top Province Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 px-4 py-1 text-xs text-emerald-200/90 flex flex-wrap items-center justify-between border-b border-emerald-800/40">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-semibold text-white">Governo Provincial do Cubango</span>
          <span className="text-emerald-300/70">| Sector da Educação • Concurso de Ingresso Externo 2026</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-amber-300 font-medium">Prova Específica: Informática 6.º Grau</span>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <button
            id="nav-brand-btn"
            onClick={() => setCurrentTab('dashboard')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-white tracking-tight">EduConcurso</span>
                <span className="px-1.5 py-0.5 text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">2026</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Informática • 6.º Grau</p>
            </div>
          </button>

          {/* Center/Right Gamification Status */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Streak */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold" title="Dias seguidos de estudo">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{profile.streakDays} {profile.streakDays === 1 ? 'dia' : 'dias'}</span>
            </div>

            {/* XP & Level */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium">
              <Trophy className="w-3.5 h-3.5 text-indigo-400" />
              <span>Nível {profile.level}</span>
              <span className="text-indigo-400 font-bold">{profile.xp} XP</span>
            </div>

            {/* Candidate Role Badge */}
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate max-w-[140px]">{profile.name}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-800/80">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 relative ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30'
                    : item.highlight
                    ? 'bg-gradient-to-r from-teal-950/80 to-emerald-950/80 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : item.highlight ? 'text-teal-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>

                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-teal-500/30 text-teal-300 border border-teal-400/30 uppercase tracking-wider">
                    {item.badge}
                  </span>
                )}

                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-rose-500 text-white ml-0.5">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

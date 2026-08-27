import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DashboardView } from './components/DashboardView';
import { ProgramView } from './components/ProgramView';
import { StudyTheoryView } from './components/StudyTheoryView';
import { PracticeView } from './components/PracticeView';
import { SimuladoView } from './components/SimuladoView';
import { EnsinaMeView } from './components/EnsinaMeView';
import { WrongQuestionsView } from './components/WrongQuestionsView';
import { TutorView } from './components/TutorView';
import { PerformanceView } from './components/PerformanceView';
import { StudyPlanView } from './components/StudyPlanView';
import {
  getStoredProfile,
  updateStreak,
  computeCandidateAnalytics,
  getWrongQuestions,
  CandidateAnalytics
} from './utils/storage';
import { UserProfile, Question } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string | undefined>(undefined);
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string | undefined>(undefined);
  const [profile, setProfile] = useState<UserProfile>(getStoredProfile());
  const [analytics, setAnalytics] = useState<CandidateAnalytics>(computeCandidateAnalytics());
  const [wrongCount, setWrongCount] = useState<number>(0);

  const refreshAppData = () => {
    setProfile(getStoredProfile());
    setAnalytics(computeCandidateAnalytics());
    setWrongCount(Object.keys(getWrongQuestions()).length);
  };

  useEffect(() => {
    updateStreak();
    refreshAppData();
  }, []);

  const handleNavigate = (tab: string, topicId?: string) => {
    if (topicId) {
      setSelectedTopicId(topicId);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshAppData();
  };

  const handleAskTutor = (prompt: string) => {
    setTutorInitialPrompt(prompt);
    setCurrentTab('professor-ia');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskTutorWithQuestion = (question: Question, selectedAnswer: string) => {
    const prompt = `Olá Professor, errei/tive dúvida na questão de Informática sobre "${question.subtopic}":\n"${question.question}"\nOpção que escolhi: (${selectedAnswer.toUpperCase()})\nOpção correta: (${question.correctAnswer.toUpperCase()})\nPodes explicar-me detalhadamente o porquê?`;
    setTutorInitialPrompt(prompt);
    setCurrentTab('professor-ia');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={tab => {
          setCurrentTab(tab);
          refreshAppData();
        }}
        profile={profile}
        wrongCount={wrongCount}
      />

      {/* Main Content View with Bento Container Max Width */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'dashboard' && (
          <DashboardView
            analytics={analytics}
            profile={profile}
            onNavigate={handleNavigate}
          />
        )}

        {currentTab === 'programa' && (
          <ProgramView
            analytics={analytics}
            onNavigate={handleNavigate}
          />
        )}

        {currentTab === 'estudar' && (
          <StudyTheoryView
            initialTopicId={selectedTopicId}
            onNavigate={handleNavigate}
            onAskTutor={handleAskTutor}
          />
        )}

        {currentTab === 'praticar' && (
          <PracticeView
            initialTopicId={selectedTopicId}
            onAskTutorWithQuestion={handleAskTutorWithQuestion}
          />
        )}

        {currentTab === 'simulados' && (
          <SimuladoView
            onNavigate={handleNavigate}
          />
        )}

        {currentTab === 'ensina-me' && (
          <EnsinaMeView
            onNavigate={handleNavigate}
            onAskTutor={handleAskTutor}
          />
        )}

        {currentTab === 'caderno-erros' && (
          <WrongQuestionsView
            onNavigate={handleNavigate}
            onAskTutorWithQuestion={handleAskTutorWithQuestion}
          />
        )}

        {currentTab === 'professor-ia' && (
          <TutorView
            initialPrompt={tutorInitialPrompt}
            onNavigate={handleNavigate}
          />
        )}

        {currentTab === 'desempenho' && (
          <PerformanceView
            analytics={analytics}
            profile={profile}
            onNavigate={handleNavigate}
          />
        )}

        {currentTab === 'plano-estudo' && (
          <StudyPlanView
            analytics={analytics}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

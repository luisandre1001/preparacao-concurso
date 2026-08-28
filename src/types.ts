export type TopicId = 
  | 'topico-1'
  | 'topico-2'
  | 'topico-3'
  | 'topico-4'
  | 'topico-5'
  | 'topico-6'
  | 'topico-7'
  | 'topico-8'
  | 'topico-8-1'
  | 'topico-8-2'
  | 'topico-8-3'
  | 'topico-9'
  | 'topico-10'
  | 'topico-11'
  | 'topico-12';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export interface TopicInfo {
  id: TopicId;
  number: number;
  subNumber?: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string;
  subtopics: string[];
  isSubareaOf?: TopicId;
}

export interface Question {
  id: string;
  topicId: TopicId;
  subtopic: string;
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  difficulty: Difficulty;
  source: string; // e.g. "Questão gerada para estudo – não oficial."
  createdAt: string;
  tags: string[];
  codeSnippet?: string;
}

export interface QuestionAttempt {
  id: string;
  questionId: string;
  topicId: TopicId;
  selectedAnswer: 'a' | 'b' | 'c' | 'd';
  isCorrect: boolean;
  timestamp: number;
  timeSpentSeconds: number;
  mode: 'pratica' | 'simulado' | 'treino_intensivo' | 'revisao_erros' | 'ensina_me';
  simulationId?: string;
}

export interface WrongQuestionRecord {
  questionId: string;
  lastAttemptAnswer: 'a' | 'b' | 'c' | 'd';
  attemptsCount: number;
  consecutiveCorrectCount: number;
  lastAttemptTimestamp: number;
}

export interface SimulationResult {
  id: string;
  date: string;
  timestamp: number;
  type: 'equilibrado' | 'topico' | 'pontos_fracos' | 'dificil' | 'prova_real';
  targetTopicId?: TopicId;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  timeSpentSeconds: number;
  timeLimitSeconds: number;
  scorePercentage: number;
  topicBreakdown: Record<string, { total: number; correct: number }>;
  questionDetails: {
    questionId: string;
    selectedAnswer?: 'a' | 'b' | 'c' | 'd';
    correctAnswer: 'a' | 'b' | 'c' | 'd';
    isCorrect: boolean;
    markedForReview?: boolean;
    timeSpentSeconds?: number;
  }[];
}

export interface SubtopicDetail {
  subtopicId: string;
  title: string;
  whatIs: string;
  purpose: string;
  howItWorks: string;
  keyCharacteristics: string[];
  practicalExamples: string[];
  comparisonNotes?: string;
  whatToMemorize: string[];
}

export interface SolvedExercise {
  id: string;
  title: string;
  statement: string;
  stepByStepSolution: string[];
  finalAnswer: string;
  pedagogicalTip: string;
}

export interface StudyMaterial {
  topicId: TopicId;
  title: string;
  overview?: string;
  introduction: string;
  learningObjectives: string[];
  subtopics?: SubtopicDetail[];
  fundamentalConcepts: { title: string; explanation: string }[];
  comparativeTables?: { title: string; headers: string[]; rows: string[][] }[];
  detailedSections: { title: string; content: string; codeOrFormula?: string }[];
  practicalExamples: { title: string; scenario: string; solution: string }[];
  keyMemorizationPoints: string[];
  summaryBulletPoints: string[];
  commonMistakes: { mistake: string; correction: string }[];
  reviewQuestions: { question: string; answer: string }[];
  solvedExercises?: SolvedExercise[];
  keywords?: string[];
}

export interface Flashcard {
  id: string;
  topicId: TopicId;
  subtopic: string;
  front: string;
  back: string;
  hint?: string;
  difficulty: Difficulty;
}

export interface StudyPlan {
  examDate: string;
  dailyAvailableHours: number;
  daysPerWeek: number;
  createdAt: string;
  weeklySchedule: {
    dayName: string;
    focusTopics: TopicId[];
    suggestedDurationMinutes: number;
    activityType: 'leitura' | 'questoes' | 'simulado' | 'revisao';
  }[];
  topicAllocations: {
    topicId: TopicId;
    priority: 'alta' | 'media' | 'baixa';
    recommendedHours: number;
    completedHours: number;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: number;
  progress: number;
  maxProgress: number;
  category: 'questoes' | 'simulados' | 'estudo' | 'desempenho' | 'streak';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  candidateNumber?: string;
  location: string;
  targetRole: string;
  avatarUrl?: string;
  createdAt: number;
  lastActiveDate: string;
  streakDays: number;
  xp: number;
  level: number;
}

export interface EnsinaMeStep {
  id?: number;
  title: string;
  type?: 'conceito' | 'exemplo' | 'conversao_interativa' | 'exercicio' | 'mini_teste';
  content: string;
  example?: string;
  interactiveData?: {
    fromBase?: number;
    toBase?: number;
    numberValue?: string;
    steps?: string[];
  };
  exerciseQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    hint?: string;
  };
}

export interface EnsinaMeModule {
  id: string;
  topicId: TopicId;
  title: string;
  description: string;
  interactiveType?: 'numeracao' | 'algoritmo' | 'cpu' | 'planilha' | 'geral';
  steps: EnsinaMeStep[];
}

import {
  UserProfile,
  QuestionAttempt,
  WrongQuestionRecord,
  SimulationResult,
  StudyPlan,
  TopicId
} from '../types';

export type { WrongQuestionRecord };

const STORAGE_KEYS = {
  PROFILE: 'educoncurso_profile',
  ATTEMPTS: 'educoncurso_attempts',
  WRONG_QUESTIONS: 'educoncurso_wrong_questions',
  SIMULATIONS: 'educoncurso_simulations',
  STUDY_PLAN: 'educoncurso_study_plan',
  BOOKMARKS: 'educoncurso_bookmarks',
  TOPIC_NOTES: 'educoncurso_topic_notes',
  STREAK: 'educoncurso_streak_meta'
};

const DEFAULT_PROFILE: UserProfile = {
  id: 'candidato-2026',
  name: 'Candidato(a) ao Concurso',
  email: 'candidato@educoncurso.gov.ao',
  candidateNumber: 'CC-2026-6GRAU',
  location: 'Governo Provincial do Cubango',
  targetRole: 'Professor de Informática – 6.º Grau',
  createdAt: Date.now(),
  lastActiveDate: new Date().toISOString().split('T')[0],
  streakDays: 1,
  xp: 120,
  level: 1
};

export const getStoredProfile = (): UserProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Erro ao guardar perfil', e);
  }
};

export const addXp = (amount: number): UserProfile => {
  const profile = getStoredProfile();
  const newXp = (profile.xp || 0) + amount;
  const newLevel = Math.floor(newXp / 250) + 1;
  const updated = { ...profile, xp: newXp, level: newLevel };
  saveProfile(updated);
  return updated;
};

export const updateStreak = (): number => {
  const profile = getStoredProfile();
  const today = new Date().toISOString().split('T')[0];
  const lastActive = profile.lastActiveDate;

  if (lastActive === today) {
    return profile.streakDays;
  }

  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  let newStreak = profile.streakDays;
  if (lastActive === yesterday) {
    newStreak += 1;
  } else {
    newStreak = 1;
  }

  const updated = {
    ...profile,
    lastActiveDate: today,
    streakDays: newStreak
  };
  saveProfile(updated);
  return newStreak;
};

// ATTEMPTS
export const getStoredAttempts = (): QuestionAttempt[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const recordAttempt = (attempt: QuestionAttempt): void => {
  try {
    const attempts = getStoredAttempts();
    attempts.push(attempt);
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));

    // Update Wrong Questions notebook
    updateWrongQuestionNotebook(attempt);

    // Give XP
    addXp(attempt.isCorrect ? 15 : 5);
  } catch (e) {
    console.error('Erro ao gravar tentativa', e);
  }
};

// WRONG QUESTIONS NOTEBOOK (Caderno de Erros)
export const getWrongQuestions = (): Record<string, WrongQuestionRecord> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WRONG_QUESTIONS);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
};

const updateWrongQuestionNotebook = (attempt: QuestionAttempt): void => {
  try {
    const wrongMap = getWrongQuestions();
    const qId = attempt.questionId;

    if (!attempt.isCorrect) {
      if (!wrongMap[qId]) {
        wrongMap[qId] = {
          questionId: qId,
          lastAttemptAnswer: attempt.selectedAnswer,
          attemptsCount: 1,
          consecutiveCorrectCount: 0,
          lastAttemptTimestamp: attempt.timestamp
        };
      } else {
        wrongMap[qId].attemptsCount += 1;
        wrongMap[qId].consecutiveCorrectCount = 0;
        wrongMap[qId].lastAttemptAnswer = attempt.selectedAnswer;
        wrongMap[qId].lastAttemptTimestamp = attempt.timestamp;
      }
    } else if (wrongMap[qId]) {
      wrongMap[qId].consecutiveCorrectCount += 1;
      wrongMap[qId].lastAttemptTimestamp = attempt.timestamp;
      // If mastered (e.g. 2 consecutive correct in review), we can retire it
      if (wrongMap[qId].consecutiveCorrectCount >= 2) {
        delete wrongMap[qId];
      }
    }

    localStorage.setItem(STORAGE_KEYS.WRONG_QUESTIONS, JSON.stringify(wrongMap));
  } catch (e) {
    console.error('Erro no caderno de erros', e);
  }
};

export const clearWrongQuestion = (questionId: string): void => {
  try {
    const wrongMap = getWrongQuestions();
    delete wrongMap[questionId];
    localStorage.setItem(STORAGE_KEYS.WRONG_QUESTIONS, JSON.stringify(wrongMap));
  } catch (e) {}
};

// SIMULATIONS
export const getStoredSimulations = (): SimulationResult[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SIMULATIONS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveSimulationResult = (result: SimulationResult): void => {
  try {
    const list = getStoredSimulations();
    list.unshift(result);
    localStorage.setItem(STORAGE_KEYS.SIMULATIONS, JSON.stringify(list));
    // XP reward based on score
    addXp(Math.round(result.scorePercentage * 2) + 50);
  } catch (e) {
    console.error('Erro ao guardar simulado', e);
  }
};

// BOOKMARKS
export const getBookmarkedQuestionIds = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const toggleBookmark = (questionId: string): boolean => {
  try {
    const list = getBookmarkedQuestionIds();
    const idx = list.indexOf(questionId);
    let isBookmarked = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      isBookmarked = false;
    } else {
      list.push(questionId);
      isBookmarked = true;
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(list));
    return isBookmarked;
  } catch (e) {
    return false;
  }
};

// STUDY PLAN
export const getStoredStudyPlan = (): StudyPlan | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDY_PLAN);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

export const saveStudyPlan = (plan: StudyPlan): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.STUDY_PLAN, JSON.stringify(plan));
  } catch (e) {
    console.error('Erro ao guardar plano de estudo', e);
  }
};

// TOPIC NOTES
export const getTopicNotes = (topicId: string): string => {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEYS.TOPIC_NOTES}_${topicId}`);
    return raw || '';
  } catch (e) {
    return '';
  }
};

export const saveTopicNotes = (topicId: string, notes: string): void => {
  try {
    localStorage.setItem(`${STORAGE_KEYS.TOPIC_NOTES}_${topicId}`, notes);
  } catch (e) {}
};

// CALCULATE ANALYTICS
export interface CandidateAnalytics {
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  accuracyPercentage: number;
  totalStudySeconds: number;
  topicAccuracy: Record<TopicId, { answered: number; correct: number; percentage: number }>;
  weakestTopics: TopicId[];
  strongestTopics: TopicId[];
  simulationsCount: number;
  averageSimuladoScore: number;
  wrongQuestionsPending: number;
}

export const computeCandidateAnalytics = (): CandidateAnalytics => {
  const attempts = getStoredAttempts();
  const simulations = getStoredSimulations();
  const wrongMap = getWrongQuestions();

  const totalAnswered = attempts.length;
  const totalCorrect = attempts.filter(a => a.isCorrect).length;
  const totalWrong = totalAnswered - totalCorrect;
  const accuracyPercentage = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const totalStudySeconds = attempts.reduce((acc, a) => acc + (a.timeSpentSeconds || 15), 0) +
    simulations.reduce((acc, s) => acc + (s.timeSpentSeconds || 0), 0);

  const topicAccuracy: Record<string, { answered: number; correct: number; percentage: number }> = {};

  attempts.forEach(a => {
    if (!topicAccuracy[a.topicId]) {
      topicAccuracy[a.topicId] = { answered: 0, correct: 0, percentage: 0 };
    }
    topicAccuracy[a.topicId].answered += 1;
    if (a.isCorrect) {
      topicAccuracy[a.topicId].correct += 1;
    }
  });

  // Calculate percentages
  Object.keys(topicAccuracy).forEach(tId => {
    const item = topicAccuracy[tId];
    item.percentage = item.answered > 0 ? Math.round((item.correct / item.answered) * 100) : 0;
  });

  // Sort topics by accuracy
  const sortedTopics = Object.entries(topicAccuracy)
    .sort((a, b) => a[1].percentage - b[1].percentage);

  const weakestTopics = sortedTopics.filter(t => t[1].answered >= 3 && t[1].percentage < 65).map(t => t[0] as TopicId);
  const strongestTopics = sortedTopics.filter(t => t[1].answered >= 3 && t[1].percentage >= 75).map(t => t[0] as TopicId).reverse();

  const avgScore = simulations.length > 0
    ? Math.round(simulations.reduce((acc, s) => acc + s.scorePercentage, 0) / simulations.length)
    : 0;

  return {
    totalAnswered,
    totalCorrect,
    totalWrong,
    accuracyPercentage,
    totalStudySeconds,
    topicAccuracy: topicAccuracy as any,
    weakestTopics,
    strongestTopics,
    simulationsCount: simulations.length,
    averageSimuladoScore: avgScore,
    wrongQuestionsPending: Object.keys(wrongMap).length
  };
};

// Export & Backup
export const exportAllCandidateData = (): string => {
  const data = {
    profile: getStoredProfile(),
    attempts: getStoredAttempts(),
    wrongQuestions: getWrongQuestions(),
    simulations: getStoredSimulations(),
    studyPlan: getStoredStudyPlan(),
    bookmarks: getBookmarkedQuestionIds(),
    exportedAt: new Date().toISOString()
  };
  return JSON.stringify(data, null, 2);
};

export const importCandidateData = (jsonStr: string): boolean => {
  try {
    const parsed = JSON.parse(jsonStr);
    if (parsed.profile) localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(parsed.profile));
    if (parsed.attempts) localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(parsed.attempts));
    if (parsed.wrongQuestions) localStorage.setItem(STORAGE_KEYS.WRONG_QUESTIONS, JSON.stringify(parsed.wrongQuestions));
    if (parsed.simulations) localStorage.setItem(STORAGE_KEYS.SIMULATIONS, JSON.stringify(parsed.simulations));
    if (parsed.studyPlan) localStorage.setItem(STORAGE_KEYS.STUDY_PLAN, JSON.stringify(parsed.studyPlan));
    if (parsed.bookmarks) localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(parsed.bookmarks));
    return true;
  } catch (e) {
    console.error('Erro na importação', e);
    return false;
  }
};

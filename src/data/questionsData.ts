import { Question } from '../types';
import { TOPIC_1_TO_4_QUESTIONS } from './questions/topic1_to_4';
import { TOPIC_5_TO_7_QUESTIONS } from './questions/topic5_to_7';
import { TOPIC_8_PARTS_QUESTIONS } from './questions/topic8_parts';
import { TOPIC_9_TO_12_QUESTIONS } from './questions/topic9_to_12';

// Unifica todas as questões do banco de dados oficial de treino (145+ questões rigorosas)
export const ALL_QUESTIONS: Question[] = [
  ...TOPIC_1_TO_4_QUESTIONS,
  ...TOPIC_5_TO_7_QUESTIONS,
  ...TOPIC_8_PARTS_QUESTIONS,
  ...TOPIC_9_TO_12_QUESTIONS
];

// Funções auxiliares
export const getQuestionsByTopic = (topicId: string): Question[] => {
  return ALL_QUESTIONS.filter(q => q.topicId === topicId);
};

export const getQuestionById = (id: string): Question | undefined => {
  return ALL_QUESTIONS.find(q => q.id === id);
};

export const getQuestionsByDifficulty = (difficulty: 'facil' | 'medio' | 'dificil'): Question[] => {
  return ALL_QUESTIONS.filter(q => q.difficulty === difficulty);
};

/**
 * Gera um simulado balanceado abrangendo todos os tópicos do edital
 * @param count Quantidade total de questões desejadas (ex: 20 ou 30)
 * @param topicFilter Opcional: restringir a tópicos específicos
 */
export const generateSimuladoQuestions = (count: number = 20, topicFilter?: string[]): Question[] => {
  let pool = topicFilter && topicFilter.length > 0
    ? ALL_QUESTIONS.filter(q => topicFilter.includes(q.topicId))
    : [...ALL_QUESTIONS];

  // Embaralhar (Fisher-Yates)
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, Math.min(count, shuffled.length));
};

export const getQuestionStatsByTopic = (): Record<string, number> => {
  const stats: Record<string, number> = {};
  ALL_QUESTIONS.forEach(q => {
    stats[q.topicId] = (stats[q.topicId] || 0) + 1;
  });
  return stats;
};

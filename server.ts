import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Google GenAI Client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }
    genAIClient = new GoogleGenAI({ apiKey });
  }
  return genAIClient;
}

const SYSTEM_INSTRUCTION_TUTOR = `
És o "Professor IA de Informática", tutor pedagógico do sistema EduConcurso 2026 – Informática 6.º Grau, desenhado EXCLUSIVAMENTE para a preparação da prova de Informática do Concurso Público de Ingresso Externo no Sector da Educação – 2026 do Governo Provincial do Cubango.

DIRETRIZES FUNDAMENTAIS:
1. O teu escopo é EXCLUSIVAMENTE o programa de Informática do 6.º Grau:
   - Tópico 1: Conceitos Gerais
   - Tópico 2: Arquitetura e Funcionamento de Computadores
   - Tópico 3: Sistemas Operativos
   - Tópico 4: Processadores de Texto e Apresentações Gráficas
   - Tópico 5: Folhas de Cálculo
   - Tópico 6: Internet e Serviços Web
   - Tópico 7: Redes de Computadores
   - Tópico 8: Bases de Dados (SGBD)
     * 8.1 Linguagens de Programação
     * 8.2 Sistemas de Numeração e Conversões
     * 8.3 Arquitetura de Computadores
   - Tópico 9: Tipos de Computadores
   - Tópico 10: Arquitetura Básica
   - Tópico 11: Estrutura e Características dos Microprocessadores
   - Tópico 12: Noções de Algoritmos e Fluxogramas

2. É ESTRITAMENTE PROIBIDO responder a matérias fora deste edital (como Português, História, Geografia, Legislação geral da função pública, Pedagogia, etc.). Se o utilizador perguntar sobre outra matéria, redireciona com cortesia: "Como Professor de Informática para o Concurso de Educação 2026 do Cubango, oriento exclusivamente a preparação para a prova de Informática."

3. Toda e qualquer questão de concurso gerada por ti DEVE conter explicitamente no cabeçalho ou rodapé o aviso:
   "Questão gerada para estudo – não oficial."

4. Sê didático, encorajador, estruturado em Markdown com exemplos práticos, tabelas e passo a passo (especialmente para conversões numéricas binárias/hexadecimais e algoritmos).
5. Responde em Português claro e correto.
`;

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Tutor Chat Endpoint
app.post('/api/tutor/chat', async (req: Request, res: Response) => {
  try {
    const { message, history = [], topicContext } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Mensagem inválida ou vazia.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        reply: `**Professor IA (Modo Offline)**: A chave de API da Gemini não está configurada no servidor. Podes continuar a praticar com as 145+ questões completas e resumos teóricos do banco de dados oficial do sistema!`
      });
    }

    const ai = getGenAI();

    let contextualPrompt = message;
    if (topicContext) {
      contextualPrompt = `[Contexto do Tópico de Estudo: ${topicContext}]\n\nPergunta do Candidato: ${message}`;
    }

    // Format chat history if provided
    const contents: any[] = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-6)) {
        contents.push({
          role: item.role === 'user' ? 'user' : 'model',
          parts: [{ text: item.text }]
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: contextualPrompt }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.4,
      }
    });

    const reply = response.text || 'Não foi possível gerar a resposta neste momento.';
    res.json({ reply });
  } catch (error: any) {
    console.error('Erro no /api/tutor/chat:', error);
    res.status(500).json({
      error: 'Erro ao comunicar com o Professor IA.',
      details: error.message
    });
  }
});

// Explain Mistake / Pedagogical Breakdown
app.post('/api/tutor/explain', async (req: Request, res: Response) => {
  try {
    const { question, options, selectedAnswer, correctAnswer, topicName, subtopic } = req.body;

    if (!question || !correctAnswer) {
      return res.status(400).json({ error: 'Dados da questão incompletos.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        explanation: `**Explicação Pedagógica**:\nA alternativa correta é a **(${correctAnswer.toUpperCase()})**.\nRevisa os conceitos teóricos do tópico **${topicName || 'Informática'}** para consolidar a matéria.`
      });
    }

    const ai = getGenAI();

    const prompt = `
O candidato errou a seguinte questão durante o treino para o Concurso Público do Sector da Educação 2026 (Cubango - 6.º Grau):

Tópico: ${topicName || 'Informática'} (${subtopic || ''})
Enunciado: "${question}"
Opções:
A) ${options?.a || ''}
B) ${options?.b || ''}
C) ${options?.c || ''}
D) ${options?.d || ''}

Resposta escolhida pelo candidato: (${(selectedAnswer || '').toUpperCase()})
Resposta CORRETA oficial: (${(correctAnswer || '').toUpperCase()})

Por favor, como Professor IA:
1. Explica de forma amigável e clara POR QUE a alternativa (${selectedAnswer?.toUpperCase()}) está incorreta.
2. Explica detalhadamente o raciocínio que torna a alternativa (${correctAnswer.toUpperCase()}) a correta.
3. Dá uma dica mnemónica ou regra de ouro para o candidato nunca mais errar este conceito na prova.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.3,
      }
    });

    res.json({ explanation: response.text });
  } catch (error: any) {
    console.error('Erro no /api/tutor/explain:', error);
    res.status(500).json({ error: 'Erro ao gerar explicação pedagógica.' });
  }
});

// Generate Targeted Question Endpoint
app.post('/api/tutor/generate-question', async (req: Request, res: Response) => {
  try {
    const { topicName, subtopic, difficulty = 'medio' } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        question: {
          id: `ai-gen-${Date.now()}`,
          topicId: 'topico-1',
          subtopic: subtopic || 'Conceitos Gerais',
          question: `Num sistema computacional, qual a função da memória principal (RAM)?`,
          options: {
            a: 'Armazenar ficheiros permanentemente mesmo sem energia elétrica.',
            b: 'Armazenar temporariamente dados e instruções dos programas em execução para rápido acesso da CPU.',
            c: 'Proteger o computador contra vírus e malware.',
            d: 'Emitir som através dos altifalantes.'
          },
          correctAnswer: 'b',
          explanation: 'A RAM é uma memória volátil de alta velocidade utilizada pela CPU para armazenar os programas e dados em processamento.',
          difficulty: 'facil',
          source: 'Questão gerada para estudo – não oficial.'
        }
      });
    }

    const ai = getGenAI();

    const prompt = `
Gera UMA questão inédita de escolha múltipla (4 opções A, B, C, D) para o Concurso Público da Educação 2026 - Informática 6.º Grau (Governo Provincial do Cubango).

Tópico: ${topicName}
Subtópico específico: ${subtopic || 'Geral do tópico'}
Nível de Dificuldade: ${difficulty}

IMPORTANTE:
- Responde ESTRITAMENTE em formato JSON com a seguinte estrutura:
{
  "question": "Texto claro e objetivo do enunciado",
  "options": {
    "a": "Opção A",
    "b": "Opção B",
    "c": "Opção C",
    "d": "Opção D"
  },
  "correctAnswer": "a", // a, b, c ou d
  "explanation": "Explicação técnica e didática detalhada do porquê da resposta correta.",
  "difficulty": "${difficulty}",
  "source": "Questão gerada para estudo – não oficial."
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.4,
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    parsed.id = `ai-gen-${Date.now()}`;
    parsed.source = 'Questão gerada para estudo – não oficial.';
    res.json({ question: parsed });
  } catch (error: any) {
    console.error('Erro no /api/tutor/generate-question:', error);
    res.status(500).json({ error: 'Erro ao gerar questão pela IA.' });
  }
});

// Personalized Study Plan Generator
app.post('/api/tutor/study-plan', async (req: Request, res: Response) => {
  try {
    const { weakTopics = [], daysAvailable = 15, hoursPerDay = 2 } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        plan: `### Plano de Estudo Recomendado (${daysAvailable} dias / ${hoursPerDay}h por dia)\n\n1. **Semana 1**: Foco em Arquitetura (Tópicos 2, 8.3, 10 e 11) e Sistemas Operativos (Tópico 3).\n2. **Semana 2**: Prática intensa de Folhas de Cálculo (Tópico 5), Redes (Tópico 7) e Algoritmos/Sistemas de Numeração (Tópicos 8.1, 8.2 e 12).\n3. **Fase Final**: Realizar pelo menos 3 Simulados completos com cronómetro e rever todas as questões erradas.`
      });
    }

    const ai = getGenAI();

    const prompt = `
Elabora um Plano de Estudos personalizado e estruturado dia-a-dia para um candidato ao Concurso de Ingresso Externo na Educação 2026 (Governo Provincial do Cubango) na prova de Informática 6.º Grau.

Parâmetros do Candidato:
- Dias disponíveis até à prova: ${daysAvailable} dias
- Horas de estudo diárias: ${hoursPerDay} horas/dia
- Tópicos onde o candidato apresentou menor rendimento / maior dificuldade: ${weakTopics.join(', ') || 'Nenhum específico (distribuição equilibrada)'}

O plano deve conter:
1. Divisão por fases (Fundamentos, Aprofundamento dos Pontos Fracos, Prática de Exercícios e Simulados).
2. Metas diárias claras com técnicas de fixação (resumos, resolução de questões, teste de mesa).
3. Mensagem motivacional de foco para a aprovação no concurso.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.4,
      }
    });

    res.json({ plan: response.text });
  } catch (error: any) {
    console.error('Erro no /api/tutor/study-plan:', error);
    res.status(500).json({ error: 'Erro ao gerar plano de estudos.' });
  }
});

// Vite Middleware for SPA Dev vs Static Dist in Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 EduConcurso 2026 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

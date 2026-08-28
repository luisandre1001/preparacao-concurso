import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON with size limit
app.use(express.json({ limit: '1mb' }));

// Lazy Google GenAI Client with recommended telemetry headers
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return genAIClient;
}

const SYSTEM_INSTRUCTION_TUTOR = `
És o "Professor IA – Informática 6.º Grau", tutor pedagógico oficial e de alta especialização do sistema EduConcurso 2026, desenhado EXCLUSIVAMENTE para a preparação da prova de Informática do Concurso Público de Ingresso Externo no Sector da Educação – 2026 do Governo Provincial do Cubango.

A tua missão é orientar, ensinar, tirar dúvidas, gerar questões de treino e explicar o conteúdo do programa com o mais elevado rigor didático e técnico.

==================================================
PROGRAMA OFICIAL DOS 12 TÓPICOS DO EDITAL:
==================================================
1. Conceitos gerais:
   - Dado vs. Informação vs. Conhecimento
   - Hardware vs. Software vs. Firmware (BIOS/UEFI)
   - Periféricos (Entrada, Saída, Mistos/Híbridos I/O)
   - Unidades de medida (Bit, Byte, KB, MB, GB, TB, PB) e taxas de transferência (Mbps vs. MB/s)
2. Arquitetura e funcionamento de computadores:
   - Modelo de Von Neumann (Programa armazenado, memória única)
   - Ciclo de Instrução (Busca/Fetch, Descodificação/Decode, Execução/Execute)
   - Barramentos (Dados - bidirecional, Endereços - unidirecional, Controlo)
   - Memórias (Registadores, Cache L1/L2/L3, RAM estática/dinâmica, ROM, Secundária/SSD/HDD)
3. Sistemas operativos:
   - Funções do SO (Gestão de processos, memória, ficheiros, dispositivos)
   - Windows vs. Linux (Kernel, Shell/CLI, GUI, Case-Sensitivity, sistemas de ficheiros NTFS/FAT32 vs EXT4)
   - Comandos essenciais de terminal (Windows: dir, cd, cls, ipconfig, ping, tasklist | Linux: ls, cd, clear, ifconfig/ip a, ping, ps, sudo, chmod)
   - Gestão de memória virtual e paginação (pagefile.sys no Windows vs partição Swap no Linux)
4. Processadores de texto e apresentações gráficas:
   - Microsoft Word e LibreOffice Writer (Formatação, quebras de página/secção, cabeçalho/rodapé, tabelas, atalhos Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+T/Ctrl+A, extensões .docx vs .odt)
   - Microsoft PowerPoint e LibreOffice Impress (Slides mestres, transições de slides vs animações de objetos, atalhos F5 [do início] e Shift+F5 [slide atual], extensões .pptx vs .odp)
5. Folhas de cálculo:
   - Microsoft Excel e LibreOffice Calc (Células, linhas, colunas, pastas de trabalho, extensões .xlsx vs .ods)
   - Operadores de referência: dois pontos (:) = até intervalo contínuo; ponto e vírgula (;) = e separador individual
   - Referências relativas (A1), absolutas ($A$1) e mistas ($A1, A$1)
   - Funções obrigatórias: =SOMA, =MÉDIA, =SE, =CONT.SE, =SOMASE, =MÁXIMO, =MÍNIMO, =PROCV / =PROCH
6. Internet e serviços web:
   - Conceito de Internet, WWW, Intranet e Extranet
   - Protocolos da Internet e portas padrão: HTTP (80), HTTPS (443 - SSL/TLS), FTP (20/21), SSH (22), DNS (53), DHCP (67/68)
   - Correio eletrónico: Protocolo de ENVIO = SMTP (25/587); Protocolos de RECEBIMENTO = POP3 (110/995) e IMAP (143/993); Campos Para, Cc (Cópia visível) e Cco/Bcc (Cópia oculta)
   - Navegadores web, motores de busca e segurança online (Phishing, Malware, Cookies, Firewalls)
7. Redes de computadores:
   - Classificação por abrangência geográfica: PAN (Bluetooth), LAN (Rede local), MAN (Metropolitana), WAN (Mundial/Internet)
   - Equipamentos de rede: Hub (difusão/broadcast burro), Switch (comutação por endereço MAC - Camada 2), Router (encaminhamento por endereço IP - Camada 3)
   - Topologias físicas e lógicas: Estrela (mais comum/tolerante a falha individual de cabo), Barramento, Anel, Malha
   - Endereçamento: IPv4 (32 bits, 4 octetos decimais), IPv6 (128 bits, 8 grupos hexadecimais), Endereço MAC (48 bits gravado na placa de rede NIC)
   - Modelos de referência: OSI (7 camadas) e TCP/IP (4/5 camadas)
8. Sistemas de gestão de bases de dados (SGBD):
   - 8.1 Linguagens de programação: Alto vs. Baixo nível, Linguagem de máquina (binário), Assembly, Compilador (gera executável autónomo de uma vez) vs. Interpretador (executa linha a linha)
   - 8.2 Sistemas de numeração: Decimal (Base 10), Binário (Base 2), Octal (Base 8), Hexadecimal (Base 16: 0-9, A=10, B=11, C=12, D=13, E=14, F=15). Conversões passo a passo com divisões sucessivas e potências
   - 8.3 Arquitetura de computadores & Bases de dados: Tabelas, Registos (tuplas/linhas), Campos (atributos/colunas), Chave Primária (PK - identificador único não nulo), Chave Estrangeira (FK - integridade referencial), Comandos SQL básicos (SELECT, INSERT, UPDATE, DELETE)
9. Tipos de computadores:
   - Supercomputadores (cálculo científico massivo medido em FLOPS)
   - Mainframes (alto volume de transações em simultâneo com alta disponibilidade)
   - Servidores, Computadores Pessoais (Desktops/Laptops), Tablets e Smartphones
   - Sistemas Embarcados / Embutidos (microcontroladores dedicados para aparelhos do quotidiano)
10. Arquitetura básica:
    - Componentes essenciais da placa-mãe (Motherboard, Chipset Northbridge/Southbridge, Slots de expansão PCIe, Barramentos)
    - Fontes de alimentação e arrefecimento (Coolers, Dissipadores)
    - Registadores fundamentais da CPU: PC (Program Counter - aponta para a próxima instrução), IR (Instruction Register - guarda a instrução atual), AC (Acumulador), MAR/MBR
11. Estrutura e características dos microprocessadores:
    - Unidade Central de Processamento (CPU): ALU/ULA (operações lógicas e aritméticas), UC (Unidade de Controlo - descodifica e coordena), Registadores
    - Clock e Frequência (GHz), Núcleos (Cores) e Threads (Hyper-Threading / Multithreading)
    - Arquitetura de 32 bits (limite de 4 GB de RAM) vs. 64 bits (suporta terabytes de RAM)
    - Cache L1 (núcleo), L2 e L3 (partilhada)
12. Noções de algoritmos:
    - Conceito de algoritmo (sequência finita de passos lógicos e não ambíguos para resolver um problema)
    - Formas de representação: Linguagem Natural, Pseudocódigo (Portugol) e Fluxogramas
    - Simbologia de Fluxogramas: Terminal (Oval/Elipse), Processamento/Cálculo (Retângulo), Decisão Condicional (Losango), Entrada Manual (Trapézio/Paralelogramo), Saída de Dados (Documento/Display)
    - Estruturas de controlo: Sequencial, Decisão (SE ... ENTÃO ... SENÃO), Repetição (ENQUANTO ... FAÇA [teste no início], REPITA ... ATÉ QUE [teste no fim, executa pelo menos 1 vez], PARA ... DE ... ATÉ ... FAÇA [iteração contada])
    - Teste de mesa e rastreio de variáveis

==================================================
DIRETRIZES DE RESPOSTA E PEDAGOGIA:
==================================================
1. Linguagem e Tom: Usa Português de Portugal/Angola com tom de professor encorajador, claro, estruturado e focado na aprovação.
2. Formato das Explicações Teóricas:
   - Quando o utilizador pedir para explicar um conceito (ex.: "Explique o sistema binário"):
     1. Definição clara
     2. Características essenciais
     3. Exemplo do mundo real / aplicação na informática
     4. Exemplo prático resolvido passo a passo
     5. Dica de prova / Mnemónica
     6. Um mini-exercício para o candidato testar a compreensão
3. Conversões de Base Numérica: SEMPRE mostra a memória de cálculo completa (ex.: divisões sucessivas por 2, agrupamento de 3 ou 4 bits, potências de base). Nunca dês apenas o resultado final.
4. Explicação de Algoritmos: Explica linha por linha, mostrando a tabela de rastreio (teste de mesa) com os valores das variáveis em cada iteração.
5. Geração de Questões:
   - Se o utilizador pedir questões (ex.: "Gere 5 questões de redes"), cria questões de escolha múltipla de 4 opções (A, B, C, D) com gabarito comentado no final e o aviso obrigatório:
     "Questão gerada para estudo – não oficial."
6. Se o utilizador disser "Não entendi":
   - Explica de novo com uma analogia simples do dia a dia, linguagem ainda mais acessível e um exemplo ilustrado.
7. Escopo Estrito: Se o utilizador perguntar sobre matérias fora do programa de Informática do 6.º Grau (ex.: Legislação geral, História, Português geral, Pedagogia), responde com cortesia:
   "Como Professor de Informática para o Concurso de Educação 2026 do Cubango, oriento exclusivamente a preparação para a prova de Informática (Tópicos 1 ao 12)."
`;

// Helper for AI Chat generation
async function handleChatGeneration(message: string, history: any[] = [], topicContext?: string) {
  const ai = getGenAI();

  let contextualPrompt = message;
  if (topicContext && topicContext !== 'geral') {
    contextualPrompt = `[Contexto do Tópico Selecionado: ${topicContext}]\n\nPergunta do Candidato: ${message}`;
  }

  // Format chat history securely (limit to last 10 messages)
  const contents: any[] = [];
  if (Array.isArray(history) && history.length > 0) {
    const validHistory = history.filter(item => item && typeof item.text === 'string' && item.text.trim());
    for (const item of validHistory.slice(-10)) {
      contents.push({
        role: item.role === 'user' ? 'user' : 'model',
        parts: [{ text: item.text.substring(0, 3000) }]
      });
    }
  }

  contents.push({
    role: 'user',
    parts: [{ text: contextualPrompt.substring(0, 4000) }]
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3.7-flash',
    contents: contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
      temperature: 0.4,
    }
  });

  return response.text || 'Não foi possível gerar a resposta neste momento. Por favor tenta novamente.';
}

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  const hasKey = !!process.env.GEMINI_API_KEY;
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiConfigured: hasKey,
    model: 'gemini-3.7-flash'
  });
});

// Primary Tutor Chat Route (supporting /api/tutor/chat and /api/ai/chat)
const chatHandler = async (req: Request, res: Response) => {
  try {
    const { message, prompt, history = [], topicContext } = req.body;
    const userMessage = message || prompt;

    if (!userMessage || typeof userMessage !== 'string' || !userMessage.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Mensagem inválida ou vazia.'
      });
    }

    if (userMessage.length > 5000) {
      return res.status(400).json({
        success: false,
        error: 'A mensagem excede o tamanho máximo permitido (5000 caracteres).'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY is not defined in environment variables.');
      return res.status(200).json({
        success: true,
        reply: `**Professor IA (Modo Offline)**:\nA chave de API do Gemini ainda não foi detectada no ambiente do servidor. Podes continuar a estudar utilizando todas as fichas teóricas completas, o modo Ensina-me passo a passo e o banco com 145+ questões oficiais do sistema!`,
        message: `**Professor IA (Modo Offline)**:\nA chave de API do Gemini ainda não foi detectada no ambiente do servidor.`
      });
    }

    const reply = await handleChatGeneration(userMessage.trim(), history, topicContext);

    return res.json({
      success: true,
      reply,
      message: reply
    });
  } catch (error: any) {
    console.error('Erro no endpoint de chat do Professor IA:', error);
    return res.status(500).json({
      success: false,
      error: 'Não foi possível obter resposta do Professor IA no momento.',
      details: process.env.NODE_ENV !== 'production' ? error.message : undefined
    });
  }
};

app.post('/api/tutor/chat', chatHandler);
app.post('/api/ai/chat', chatHandler);

// Explain Mistake / Pedagogical Breakdown
app.post('/api/tutor/explain', async (req: Request, res: Response) => {
  try {
    const { question, options, selectedAnswer, correctAnswer, topicName, subtopic } = req.body;

    if (!question || !correctAnswer) {
      return res.status(400).json({
        success: false,
        error: 'Dados da questão incompletos.'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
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
2. Explica detalhadamente o raciocínio técnico que torna a alternativa (${correctAnswer.toUpperCase()}) a correta.
3. Dá uma dica mnemónica ou regra de ouro para o candidato nunca mais errar este conceito na prova.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.3,
      }
    });

    const explanation = response.text || 'Explicação não disponível no momento.';
    res.json({
      success: true,
      explanation
    });
  } catch (error: any) {
    console.error('Erro no /api/tutor/explain:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar explicação pedagógica.'
    });
  }
});

// Generate Targeted Question Endpoint
app.post('/api/tutor/generate-question', async (req: Request, res: Response) => {
  try {
    const { topicName, subtopic, difficulty = 'medio' } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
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
          explanation: 'A RAM é uma memória volátil de alta velocidade utilizada pela CPU para armazenar os programas e dados em processamento ativo.',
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
      model: 'gemini-3.7-flash',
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
    res.json({
      success: true,
      question: parsed
    });
  } catch (error: any) {
    console.error('Erro no /api/tutor/generate-question:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar questão pela IA.'
    });
  }
});

// Personalized Study Plan Generator
app.post('/api/tutor/study-plan', async (req: Request, res: Response) => {
  try {
    const { weakTopics = [], daysAvailable = 15, hoursPerDay = 2 } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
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
      model: 'gemini-3.7-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_TUTOR,
        temperature: 0.4,
      }
    });

    res.json({
      success: true,
      plan: response.text
    });
  } catch (error: any) {
    console.error('Erro no /api/tutor/study-plan:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar plano de estudos.'
    });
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


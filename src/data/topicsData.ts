import { TopicId, TopicInfo, StudyMaterial } from '../types';
import { TOPIC_1_THEORY } from './theory/topic1_theory';
import { TOPIC_2_THEORY } from './theory/topic2_theory';
import { TOPIC_3_THEORY } from './theory/topic3_theory';
import { TOPIC_4_THEORY } from './theory/topic4_theory';
import { TOPIC_5_THEORY } from './theory/topic5_theory';
import { TOPIC_6_THEORY } from './theory/topic6_theory';
import { TOPIC_7_THEORY } from './theory/topic7_theory';
import { TOPIC_8_THEORY } from './theory/topic8_theory';
import { TOPIC_9_THEORY, TOPIC_10_THEORY, TOPIC_11_THEORY, TOPIC_12_THEORY } from './theory/topic9_to_12_theory';

export const OFFICIAL_TOPICS: TopicInfo[] = [
  {
    id: 'topico-1',
    number: 1,
    title: 'Tópico 1 – Conceitos Gerais',
    shortTitle: 'Conceitos Gerais',
    description: 'Dados, Informação, Bit, Byte, Ficheiro, Pasta, Algoritmo, Hardware, Software, Firmware, Periféricos e Dispositivos de Entrada/Saída.',
    iconName: 'Cpu',
    subtopics: [
      'Dados vs. Informação',
      'Bit e Byte (Múltiplos e Unidades)',
      'Ficheiros e Pastas (Extensões e Diretórios)',
      'Hardware, Software e Firmware',
      'Periféricos e Dispositivos de Entrada (Input)',
      'Dispositivos de Saída (Output)',
      'Dispositivos Mistos de Entrada e Saída (I/O)',
      'Memórias e Unidades de Armazenamento'
    ]
  },
  {
    id: 'topico-2',
    number: 2,
    title: 'Tópico 2 – Arquitetura e Funcionamento de Computadores',
    shortTitle: 'Arquitetura e Funcionamento',
    description: 'Componentes essenciais, CPU, ciclo de processamento (Entrada → Processamento → Saída → Armazenamento) e barramentos.',
    iconName: 'Server',
    subtopics: [
      'Conceito de Computador e Modelo de Von Neumann',
      'Componentes Principais da Arquitetura',
      'Unidade Central de Processamento (CPU)',
      'Barramentos (Dados, Endereços, Controlo)',
      'Ciclo Básico de Processamento',
      'Interação entre Entrada, Processamento, Saída e Armazenamento'
    ]
  },
  {
    id: 'topico-3',
    number: 3,
    title: 'Tópico 3 – Sistemas Operativos',
    shortTitle: 'Sistemas Operativos',
    description: 'Funções fundamentais, gestão de ficheiros, processos e memória, Windows vs Linux, linha de comandos e segurança básica.',
    iconName: 'Layers',
    subtopics: [
      'Conceito e Funções do Sistema Operativo',
      'Tipos de Sistemas Operativos (Monotarefa, Multitarefa, Multiutilizador)',
      'Família Microsoft Windows e Estrutura',
      'Família Linux (Kernel, Shell, Distribuições)',
      'Gestão de Ficheiros, Pastas e Permissões',
      'Gestão de Processos e Memória Virtual',
      'Interface Gráfica (GUI) vs Linha de Comandos (CLI)',
      'Segurança Básica e Controlo de Acessos'
    ]
  },
  {
    id: 'topico-4',
    number: 4,
    title: 'Tópico 4 – Processadores de Texto e Apresentações Gráficas',
    shortTitle: 'Processadores de Texto e Apresentações',
    description: 'Microsoft Word, LibreOffice Writer, formatação, atalhos; Microsoft PowerPoint, LibreOffice Impress, diapositivos e transições.',
    iconName: 'FileText',
    subtopics: [
      'Processadores de Texto: MS Word e LibreOffice Writer',
      'Formatação de Texto, Parágrafos, Fontes e Alinhamento',
      'Tabelas, Cabeçalhos, Rodapés e Paginação',
      'Atalhos de Teclado Essenciais (Ctrl+C, Ctrl+V, Ctrl+Z, etc.)',
      'Apresentações: MS PowerPoint e LibreOffice Impress',
      'Criação de Diapositivos, Temas e Modelos',
      'Transições de Diapositivos vs Animações de Elementos',
      'Inserção de Elementos Gráficos, Tabelas e Multimédia'
    ]
  },
  {
    id: 'topico-5',
    number: 5,
    title: 'Tópico 5 – Folhas de Cálculo',
    shortTitle: 'Folhas de Cálculo',
    description: 'Microsoft Excel e LibreOffice Calc: células, fórmulas, referências relativas/absolutas ($), funções matemáticas, lógicas, estatísticas e filtros.',
    iconName: 'Table',
    subtopics: [
      'Conceito de Folha de Cálculo (Células, Linhas, Colunas, Folhas e Livros)',
      'Sintaxe de Fórmulas e Operadores (+, -, *, /, ^, %)',
      'Referências Relativas (A1) vs Referências Absolutas ($A$1)',
      'Funções Matemáticas e Estatísticas (SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONT.SE)',
      'Funções Lógicas (SE, E, OU)',
      'Funções de Texto e Data (CONCATENAR, HOJE, AGORA, DIA)',
      'Ordenação, Filtros e Formatação Condicional',
      'Criação e Interpretação de Gráficos'
    ]
  },
  {
    id: 'topico-6',
    number: 6,
    title: 'Tópico 6 – Internet e Serviços Web',
    shortTitle: 'Internet e Serviços Web',
    description: 'Web, browsers, motores de busca, IP, DNS, URL, HTTP/HTTPS, e-mail, computação em nuvem, phishing, malware e privacidade.',
    iconName: 'Globe',
    subtopics: [
      'Conceito de Internet vs World Wide Web (WWW)',
      'Navegadores (Browsers) e Motores de Pesquisa',
      'Estrutura de URL, Endereço IP e Protocolo DNS',
      'Protocolos Web: HTTP, HTTPS, FTP e Protocolos de E-mail (SMTP, POP3, IMAP)',
      'Computação em Nuvem (Cloud Computing: IaaS, PaaS, SaaS)',
      'Segurança na Internet: Malware, Phishing, Ransomware e Spyware',
      'Políticas de Palavras-passe, Autenticação de Dois Fatores (2FA)',
      'Privacidade, Redes Sociais e Boas Práticas Digitais'
    ]
  },
  {
    id: 'topico-7',
    number: 7,
    title: 'Tópico 7 – Redes de Computadores',
    shortTitle: 'Redes de Computadores',
    description: 'Classificação geográfica (LAN, MAN, WAN, PAN), topologias (estrela, barramento, anel, malha), dispositivos (router, switch) e TCP/IP.',
    iconName: 'Network',
    subtopics: [
      'Conceito e Classificação Geográfica (PAN, LAN, MAN, WAN)',
      'Topologias Físicas e Lógicas (Estrela, Barramento, Anel, Malha, Árvore)',
      'Dispositivos de Interconexão (Router, Switch, Hub, Modem, Access Point)',
      'Meios de Transmissão (Par Trançado, Fibra Óptica, Wi-Fi)',
      'Endereçamento IP (IPv4 vs IPv6) e Endereço Físico (MAC Address)',
      'Arquitetura TCP/IP e Protocolos de Comunicação',
      'Diferença entre Internet, Intranet e Extranet',
      'Segurança em Redes e Firewalls'
    ]
  },
  {
    id: 'topico-8',
    number: 8,
    title: 'Tópico 8 – Sistemas de Gestão de Bases de Dados e Subáreas',
    shortTitle: 'Bases de Dados e Subáreas',
    description: 'Estrutura com 3 subáreas obrigatórias: 8.1 Linguagens de Programação, 8.2 Sistemas de Numeração e 8.3 Arquitetura de Computadores.',
    iconName: 'Database',
    subtopics: [
      'Conceito de SGBD (DBMS) e Modelo Relacional',
      '8.1 Linguagens de Programação (Baixo vs Alto Nível, Compilador vs Interpretador)',
      '8.2 Sistemas de Numeração (Decimal, Binário, Octal, Hexadecimal e Conversões)',
      '8.3 Arquitetura de Computadores (ALU, UC, Registos, Ciclo de Instrução)'
    ]
  },
  {
    id: 'topico-8-1',
    number: 8,
    subNumber: '8.1',
    title: 'Tópico 8.1 – Linguagens de Programação',
    shortTitle: '8.1 Linguagens de Programação',
    description: 'Linguagens de baixo e alto nível, compiladores, interpretadores, código-fonte, variáveis, operadores e estruturas condicionais e de repetição.',
    iconName: 'Code',
    isSubareaOf: 'topico-8',
    subtopics: [
      'Linguagens de Máquina, Baixo Nível (Assembly) e Alto Nível',
      'Compilador vs Interpretador (Diferenças e Exemplos)',
      'Código-Fonte, Código Objeto e Executável',
      'Variáveis, Constantes e Tipos Primitivos de Dados',
      'Operadores Aritméticos, Relacionais e Lógicos',
      'Estruturas de Controlo: Condicionais (SE-ENTÃO-SENÃO) e Repetição (ENQUANTO, PARA)',
      'Conceito de Funções, Procedimentos e Modularização'
    ]
  },
  {
    id: 'topico-8-2',
    number: 8,
    subNumber: '8.2',
    title: 'Tópico 8.2 – Sistemas de Numeração',
    shortTitle: '8.2 Sistemas de Numeração',
    description: 'Estudo aprofundado e conversão prática entre Decimal, Binário (Base 2), Octal (Base 8) e Hexadecimal (Base 16), além de operações fundamentais.',
    iconName: 'Binary',
    isSubareaOf: 'topico-8',
    subtopics: [
      'Fundamentos das Bases Numéricas (Base 2, Base 8, Base 10, Base 16)',
      'Conversão Decimal ↔ Binário (Divisões sucessivas e Potências de 2)',
      'Conversão Decimal ↔ Octal e Decimal ↔ Hexadecimal',
      'Conversão Binário ↔ Octal (Agrupamento de 3 bits)',
      'Conversão Binário ↔ Hexadecimal (Agrupamento de 4 bits - Nibbles)',
      'Tabela de Equivalências Hexadecimal (0-9, A=10, B=11, C=12, D=13, E=14, F=15)',
      'Operações Aritméticas Básicas em Binário (Adição e Subtração)'
    ]
  },
  {
    id: 'topico-8-3',
    number: 8,
    subNumber: '8.3',
    title: 'Tópico 8.3 – Arquitetura dos Computadores',
    shortTitle: '8.3 Arquitetura de Computadores',
    description: 'CPU, ALU (Unidade Lógica e Aritmética), Unidade de Controlo (UC), Registos, Memória, Barramentos e Ciclo de Instrução.',
    iconName: 'Cpu',
    isSubareaOf: 'topico-8',
    subtopics: [
      'Estrutura Interna da CPU: ALU, UC e Registos',
      'Função da Unidade de Controlo (UC) e Ciclo Fetch-Decode-Execute',
      'Função da Unidade Lógica e Aritmética (ALU / ULA)',
      'Registos Internos (PC, IR, MAR, MBR, Acumulador)',
      'Hierarquia de Memória (Registos, Cache, RAM, Disco)',
      'Barramento de Sistema: Dados, Endereços e Controlo'
    ]
  },
  {
    id: 'topico-9',
    number: 9,
    title: 'Tópico 9 – Tipos de Computadores',
    shortTitle: 'Tipos de Computadores',
    description: 'Supercomputadores, mainframes, servidores, computadores pessoais (desktops, laptops), tablets, smartphones, estações de trabalho e sistemas embarcados.',
    iconName: 'Monitor',
    subtopics: [
      'Supercomputadores: Características, Poder de Cálculo (FLOPS) e Aplicações',
      'Mainframes: Processamento Massivo de Transações e Confiabilidade',
      'Servidores de Rede e Centros de Dados',
      'Estações de Trabalho (Workstations): Alto Desempenho Gráfico e Engenharia',
      'Computadores Pessoais: Desktops e Laptops/Notebooks',
      'Dispositivos Móveis: Tablets e Smartphones',
      'Sistemas Embarcados (Embedded Systems): Automóveis, Eletrodomésticos e Indústria'
    ]
  },
  {
    id: 'topico-10',
    number: 10,
    title: 'Tópico 10 – Arquitetura Básica',
    shortTitle: 'Arquitetura Básica',
    description: 'Relação detalhada entre CPU, ALU, UC, memória principal, dispositivos de entrada/saída, barramentos e fluxo do ciclo de execução.',
    iconName: 'Workflow',
    subtopics: [
      'Modelo Clássico de Von Neumann e Fluxo de Dados',
      'Interligação dos Módulos Principais via Barramento',
      'Ciclo de Execução de Instruções (Busca, Decodificação, Execução, Escrita)',
      'Comunicação da CPU com a Memória e Periféricos',
      'Gargalo de Von Neumann e Soluções Modernas',
      'Diagrama Estrutural da Arquitetura do Computador'
    ]
  },
  {
    id: 'topico-11',
    number: 11,
    title: 'Tópico 11 – Estrutura e Características dos Microprocessadores',
    shortTitle: 'Microprocessadores',
    description: 'Núcleos (Cores), frequência (Clock em GHz), memória cache (L1, L2, L3), arquiteturas de 32 vs 64 bits, consumo energético e dissipação térmica.',
    iconName: 'Zap',
    subtopics: [
      'Conceito e Evolução dos Microprocessadores',
      'Múltiplos Núcleos (Single-Core, Dual-Core, Quad-Core, Multi-Core)',
      'Frequência de Relógio (Clock Base e Boost em GHz)',
      'Memória Cache do Processador (L1, L2 e L3: Velocidade e Capacidade)',
      'Arquiteturas de 32 bits (x86) vs 64 bits (x64): Limites de Endereçamento',
      'Consumo Energético (TDP), Temperatura e Dissipação Térmica',
      'Métricas de Desempenho e Comparação Técnica'
    ]
  },
  {
    id: 'topico-12',
    number: 12,
    title: 'Tópico 12 – Noções de Algoritmos',
    shortTitle: 'Noções de Algoritmos',
    description: 'Conceito, características de finitude e clareza, pseudocódigo (portugol), fluxogramas com simbologia padrão, estruturas Se/Senão e laços de repetição.',
    iconName: 'GitBranch',
    subtopics: [
      'Conceito e Propriedades de um Algoritmo (Entrada, Finitude, Eficácia, Saída)',
      'Formas de Representação: Descrição Narrativa, Fluxograma e Pseudocódigo',
      'Simbologia Padrão de Fluxogramas (Início/Fim, Processamento, Decisão, E/S)',
      'Variáveis, Atribuição e Expressões Lógicas em Pseudocódigo',
      'Estruturas de Decisão Simples e Compostas (SE ... ENTÃO ... SENÃO)',
      'Estruturas de Repetição (ENQUANTO ... FAÇA, PARA ... DE ... ATÉ ... FAÇA)',
      'Rastreamento e Teste de Mesa de Algoritmos'
    ]
  }
];

export const STUDY_MATERIALS: Record<TopicId, StudyMaterial> = {
  'topico-1': TOPIC_1_THEORY,
  'topico-2': TOPIC_2_THEORY,
  'topico-3': TOPIC_3_THEORY,
  'topico-4': TOPIC_4_THEORY,
  'topico-5': TOPIC_5_THEORY,
  'topico-6': TOPIC_6_THEORY,
  'topico-7': TOPIC_7_THEORY,
  'topico-8': TOPIC_8_THEORY,
  'topico-8-1': { ...TOPIC_8_THEORY, topicId: 'topico-8-1' },
  'topico-8-2': { ...TOPIC_8_THEORY, topicId: 'topico-8-2' },
  'topico-8-3': { ...TOPIC_8_THEORY, topicId: 'topico-8-3' },
  'topico-9': TOPIC_9_THEORY,
  'topico-10': TOPIC_10_THEORY,
  'topico-11': TOPIC_11_THEORY,
  'topico-12': TOPIC_12_THEORY
};

// Export aliases and helper functions for components
export const TOPICS_DATA = OFFICIAL_TOPICS;

export const getTopicById = (id: string): TopicInfo | undefined => {
  return OFFICIAL_TOPICS.find(t => t.id === id);
};

export const getStudyMaterialByTopic = (topicId: string): StudyMaterial | undefined => {
  return STUDY_MATERIALS[topicId as TopicId];
};

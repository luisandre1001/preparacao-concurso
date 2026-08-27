import { TopicId, TopicInfo, StudyMaterial } from '../types';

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
  'topico-1': {
    topicId: 'topico-1',
    title: 'Tópico 1 – Conceitos Gerais da Informática',
    overview: 'Compreensão sólida dos alicerces conceituais da informática: a distinção indispensável entre dados brutos e informação tratada, as unidades fundamentais de medida de memória (Bit e Byte), as camadas de Hardware, Software e Firmware, e a classificação exata dos periféricos.',
    fundamentalConcepts: [
      {
        title: 'Dado vs. Informação',
        explanation: 'O Dado é um elemento bruto, sem contexto isolado (ex: "38", "Namibe"). A Informação é o resultado do processamento, organização e contextualização do dado, conferindo-lhe significado prático (ex: "A temperatura atual na província é de 38°C").'
      },
      {
        title: 'Bit e Byte',
        explanation: 'Bit (Binary Digit) é a menor unidade de informação num computador, assumindo apenas 0 ou 1. O Byte é um conjunto de 8 bits consecutivos, capaz de representar um caractere (letra, número ou símbolo).'
      },
      {
        title: 'Hardware, Software e Firmware',
        explanation: 'Hardware é a parte física tangível (placas, cabos, discos). Software é a parte lógica, o conjunto de programas e instruções. Firmware é o software gravado diretamente num chip de memória não-volátil (ROM/Flash) pelo fabricante, responsável pela inicialização básica (ex: BIOS/UEFI).'
      }
    ],
    detailedSections: [
      {
        title: '1. Hierarquia e Múltiplos de Capacidade de Armazenamento',
        content: 'No sistema binário padrão dos computadores:\n- 1 Byte (B) = 8 bits (b)\n- 1 Kilobyte (KB) = 1.024 Bytes (2¹⁰)\n- 1 Megabyte (MB) = 1.024 KB (2²⁰ Bytes)\n- 1 Gigabyte (GB) = 1.024 MB (2³⁰ Bytes)\n- 1 Terabyte (TB) = 1.024 GB (2⁴⁰ Bytes)\n\nCuidado nas provas: "b" minúsculo indica bits (usado em taxas de transmissão como 100 Mbps) e "B" maiúsculo indica Bytes (usado em capacidade de ficheiros como 100 MB).'
      },
      {
        title: '2. Ficheiros e Pastas (Diretórios)',
        content: 'Um Ficheiro é uma coleção organizada de dados gravada em suporte persistente, identificada por um nome e uma extensão (ex: edital.pdf, teste.docx, calculo.xlsx). A extensão indica o formato e a aplicação associada.\nUma Pasta (Diretório) é uma estrutura lógica utilizada pelo sistema operativo para organizar e agrupar múltiplos ficheiros e subpastas.'
      },
      {
        title: '3. Classificação Rigorosa dos Periféricos',
        content: '- Dispositivos de Entrada (Input): Introduzem dados do exterior para o computador (Teclado, Rato/Mouse, Scanner, Microfone, Leitor de Código de Barras, Webcam).\n- Dispositivos de Saída (Output): Apresentam ou emitem dados processados ao utilizador (Monitor, Impressora, Altifalantes/Colunas de som, Projetor de vídeo).\n- Dispositivos Mistos de Entrada/Saída (I/O Híbridos): Realizam ambas as funções simultaneamente (Ecrã Tátil/Touchscreen, Placa de Rede, Modem, Pen Drive/Disco Externo ao ler e escrever).'
      }
    ],
    practicalExamples: [
      {
        title: 'Cálculo de Capacidade em Bits',
        scenario: 'Um ficheiro de texto simples possui exatamente 4 Kilobytes. Quantos bits contém?',
        solution: '4 KB = 4 × 1.024 Bytes = 4.096 Bytes. Como cada Byte possui 8 bits: 4.096 × 8 = 32.768 bits.'
      },
      {
        title: 'Identificação de Firmware na Prática',
        scenario: 'Ao ligar um computador, qual elemento de software gravado na placa-mãe faz a verificação dos componentes de hardware antes de carregar o Windows ou Linux?',
        solution: 'A BIOS (Basic Input/Output System) ou UEFI, que é um Firmware clássico gravado na memória ROM/Flash.'
      }
    ],
    keyMemorizationPoints: [
      'Bit = 0 ou 1; Byte = 8 bits.',
      '1 KB = 1024 Bytes (e não 1000 Bytes nas contas binárias tradicionais).',
      'Firmware está entre o Hardware e o Software (software residente em memória ROM).',
      'Touchscreen é periférico Misto (Entrada ao tocar + Saída ao exibir imagem).',
      'Scanner é APENAS Entrada; Impressora comum é APENAS Saída; Impressora Multifunções é Mista.'
    ],
    summaryBulletPoints: [
      'Dados brutos viram informação após processamento.',
      'O computador opera internamente no sistema binário.',
      'Periféricos conectam a CPU ao mundo exterior.',
      'Ficheiros armazenam dados persistentes e pastas organizam a hierarquia.'
    ],
    commonMistakes: [
      {
        mistake: 'Achar que "b" e "B" são sinónimos em questões de concurso.',
        correction: '"b" minúsculo = bits (velocidade de rede). "B" maiúsculo = Bytes (tamanho de ficheiro).'
      },
      {
        mistake: 'Classificar o Monitor comum como dispositivo misto.',
        correction: 'O monitor padrão é exclusivamente de Saída (Output). Apenas ecrãs táteis (Touchscreens) são mistos.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual é a diferença fundamental entre Hardware e Firmware?',
        answer: 'Hardware é o equipamento físico; Firmware é o programa permanente gravado no chip de memória pelo fabricante para controlar as funções básicas desse equipamento.'
      },
      {
        question: 'Quantos Bytes existem em 2 Megabytes?',
        answer: '2 × 1.024 × 1.024 = 2.097.152 Bytes.'
      }
    ]
  },
  'topico-2': {
    topicId: 'topico-2',
    title: 'Tópico 2 – Arquitetura e Funcionamento de Computadores',
    overview: 'Estudo aprofundado do Modelo de Arquitetura de Von Neumann, componentes estruturais do computador e as quatro fases do ciclo de processamento de informação.',
    fundamentalConcepts: [
      {
        title: 'Modelo de Von Neumann',
        explanation: 'Proposto por John von Neumann em 1945, estabelece que os dados e as instruções de programas compartilham o mesmo espaço de memória principal e são processados sequencialmente pela CPU.'
      },
      {
        title: 'Ciclo de Processamento de Informação',
        explanation: 'Compreende quatro etapas lógicas essenciais: 1. Entrada de dados → 2. Processamento lógico/aritmético pela CPU → 3. Saída de resultados → 4. Armazenamento temporário ou persistente.'
      },
      {
        title: 'Os Três Barramentos do Sistema',
        explanation: 'Barramento de Dados (bidirecional, trafega informação), Barramento de Endereços (unidirecional da CPU, define o endereço de memória a aceder), Barramento de Controlo (sinais de leitura/escrita, clock e sincronização).'
      }
    ],
    detailedSections: [
      {
        title: '1. A CPU e seus Três Pilares',
        content: 'A CPU (Central Processing Unit) é o cérebro do computador, dividida em:\n- ALU / ULA (Unidade Lógica e Aritmética): Executa contas matemáticas (+, -, *, /) e comparações lógicas (>, <, =, E, OU, NÃO).\n- UC (Unidade de Controlo): Interpreta as instruções do programa, gera sinais de sincronização e orquestra o fluxo de dados.\n- Registos (Registers): Memórias ultra-rápidas localizadas dentro do próprio processador para armazenar temporariamente operandos e estados imediatos.'
      },
      {
        title: '2. Funcionamento do Ciclo de Instrução (Fetch-Decode-Execute)',
        content: '1. Busca (Fetch): O processador lê a próxima instrução da memória RAM apontada pelo contador de programa (PC).\n2. Decodificação (Decode): A Unidade de Controlo descobre que operação deve ser executada.\n3. Execução (Execute): A ALU executa o cálculo ou operação.\n4. Armazenamento/Escrita (Writeback): O resultado é gravado num registo ou na memória.'
      }
    ],
    practicalExamples: [
      {
        scenario: 'Um utilizador digita dois números (5 e 7) no teclado para somar.',
        title: 'Fluxo no Ciclo de Processamento',
        solution: '1. Entrada: Teclado envia os códigos dos números 5 e 7.\n2. Processamento: A CPU (ALU) soma 5 + 7 = 12.\n3. Saída: O número 12 é exibido no monitor.\n4. Armazenamento: O valor 12 pode ser guardado na RAM ou no disco.'
      }
    ],
    keyMemorizationPoints: [
      'A CPU não armazena ficheiros permanentemente; para isso usa o armazenamento secundário (Disco/SSD).',
      'Barramento de endereços determina a quantidade máxima de memória RAM que o sistema consegue endereçar.',
      'O ciclo de instrução clássico é Busca (Fetch) → Decodificação (Decode) → Execução (Execute).'
    ],
    summaryBulletPoints: [
      'Arquitetura baseia-se em CPU, Memória e Dispositivos de E/S interligados por barramentos.',
      'A Unidade de Controlo coordena; a ALU calcula.',
      'A memória RAM é volátil (apaga ao desligar a energia).'
    ],
    commonMistakes: [
      {
        mistake: 'Confundir Unidade de Controlo com a Unidade Lógica e Aritmética.',
        correction: 'A UC apenas decodifica e comanda. Quem faz operações matemáticas e lógicas é a ALU/ULA.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual barramento é responsável por determinar a célula de memória que será lida?',
        answer: 'O Barramento de Endereços (Address Bus).'
      }
    ]
  },
  'topico-3': {
    topicId: 'topico-3',
    title: 'Tópico 3 – Sistemas Operativos',
    overview: 'O Sistema Operativo (SO) como intermediário entre o utilizador/aplicações e o hardware. Estudo das arquiteturas Windows e Linux, gestão de processos, memória virtual, sistemas de ficheiros e permissões.',
    fundamentalConcepts: [
      {
        title: 'Conceito e Funções do SO',
        explanation: 'É o software de base essencial que gere os recursos de hardware (CPU, memória, discos, periféricos) e fornece uma plataforma estável para a execução de programas do utilizador.'
      },
      {
        title: 'Classificação de Sistemas Operativos',
        explanation: 'Monotarefa (executa uma tarefa de cada vez, ex: MS-DOS) vs. Multitarefa (executa múltiplos processos partilhando a CPU por time-sharing); Monoutilizador vs. Multiutilizador (suporta múltiplas contas isoladas simultaneamente).'
      },
      {
        title: 'Kernel vs. Shell',
        explanation: 'Kernel é o núcleo do SO, operando em modo privilegiado em contacto direto com o hardware. Shell é a interface (seja gráfica como Windows Explorer/GNOME, seja em linha de comandos como PowerShell/Bash) através da qual o utilizador comanda o SO.'
      }
    ],
    detailedSections: [
      {
        title: '1. Comparativo Windows vs. Linux',
        content: '- Windows: Código proprietário (fechado), uso predominante do sistema de ficheiros NTFS, identificação de unidades por letras (C:, D:), interface gráfica padronizada.\n- Linux: Kernel de código aberto (Open Source), licença GPL, sistema de ficheiros em árvore única a partir da raiz (/), sensível a maiúsculas/minúsculas (Case Sensitive), distribuições populares: Ubuntu, Debian, Red Hat, Fedora.'
      },
      {
        title: '2. Gestão de Ficheiros, Pastas e Permissões',
        content: 'No Linux, cada ficheiro tem 3 níveis de permissão: Leitura (r = 4), Escrita (w = 2), Execução (x = 1) para Utilizador (u), Grupo (g) e Outros (o).\nNo Windows, as permissões são geridas por Listas de Controlo de Acesso (ACLs) do NTFS.'
      },
      {
        title: '3. Gestão de Memória e Memória Virtual',
        content: 'Quando a memória física RAM fica cheia, o SO recorre à Memória Virtual (ficheiro de paginação pagefile.sys no Windows ou partição Swap no Linux) para transferir temporariamente blocos de memória inativos para o disco.'
      }
    ],
    practicalExamples: [
      {
        title: 'Distinção de Ficheiros no Linux (Case Sensitive)',
        scenario: 'Numa pasta do Linux, podemos ter simultaneamente os ficheiros "Documento.txt", "documento.txt" e "DOCUMENTO.TXT"?',
        solution: 'Sim! O Linux diferencia rigorosamente maiúsculas de minúsculas, tratando-os como três ficheiros completamente distintos. No Windows comum (NTFS padrão), eles colidiriam.'
      }
    ],
    keyMemorizationPoints: [
      'O Kernel é o coração do sistema operativo.',
      'Memória Virtual compensa a falta de RAM transferindo páginas para o disco rígido/SSD.',
      'Linux é Case Sensitive; a raiz do sistema é designada por "/".',
      'No Windows, a extensão do ficheiro determina o programa padrão que o abre.'
    ],
    summaryBulletPoints: [
      'Sistemas operativos modernos são multitarefa e multiutilizador.',
      'Gere CPU, processos, memória RAM, armazenamento secundário e periféricos.',
      'Fornece segurança e isolamento entre aplicações.'
    ],
    commonMistakes: [
      {
        mistake: 'Achar que a memória virtual é mais rápida do que a memória RAM.',
        correction: 'A memória virtual usa o disco secundário, sendo ordens de magnitude mais lenta que a RAM física.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual é o termo técnico para a troca de páginas entre a RAM e a memória virtual no disco?',
        answer: 'Paginação (Paging / Swapping).'
      }
    ]
  },
  'topico-4': {
    topicId: 'topico-4',
    title: 'Tópico 4 – Processadores de Texto e Apresentações Gráficas',
    overview: 'Domínio das ferramentas de produtividade de escritório: Microsoft Word e LibreOffice Writer para processamento de texto; Microsoft PowerPoint e LibreOffice Impress para apresentações.',
    fundamentalConcepts: [
      {
        title: 'Processadores de Texto (Word vs. Writer)',
        explanation: 'Aplicações para redação, formatação, estruturação e paginação de documentos. Formatam ao nível de Caractere (tipo de letra, tamanho, negrito, itálico), Parágrafo (alinhamento, avanço, espaçamento) e Página (margens, orientação retrato/paisagem, cabeçalhos e rodapés).'
      },
      {
        title: 'Apresentações Gráficas (PowerPoint vs. Impress)',
        explanation: 'Aplicações para suporte visual estruturado em Diapositivos (Slides). Utilizam Temas/Modelos para consistência estética, Transições para a passagem entre diapositivos e Animações para entrada/ênfase/saída de elementos específicos.'
      },
      {
        title: 'Transição vs. Animação',
        explanation: 'Transição é o efeito visual ao mudar de um diapositivo inteiro para o próximo. Animação é o efeito aplicado a um objeto interno individual (texto, imagem, gráfico) dentro do mesmo diapositivo.'
      }
    ],
    detailedSections: [
      {
        title: '1. Tabela Comparativa de Atalhos de Teclado (PT-PT)',
        content: '- Copiar: Ctrl + C\n- Cortar: Ctrl + X\n- Colar: Ctrl + V\n- Desfazer: Ctrl + Z\n- Refazer: Ctrl + Y\n- Guardar/Salvar: Ctrl + S (ou Ctrl + G no Word em português)\n- Imprimir: Ctrl + P\n- Selecionar Tudo: Ctrl + A (ou Ctrl + T)\n- Negrito: Ctrl + B (ou Ctrl + N em versões pt)\n- Itálico: Ctrl + I\n- Sublinhado: Ctrl + U (ou Ctrl + S)'
      },
      {
        title: '2. Elementos Estruturais no Word/Writer',
        content: '- Quebras de Página vs Quebras de Secção: Uma quebra de secção permite ter margens, cabeçalhos, rodapés ou numeração de páginas diferentes dentro do mesmo documento.\n- Cabeçalho e Rodapé: Zonas de repetição automática no topo e na base de cada página impressa.'
      }
    ],
    practicalExamples: [
      {
        title: 'Diferença entre Transição e Animação em Concurso',
        scenario: 'Uma questão de prova pergunta: "O efeito de esvanecer aplicado a uma fotografia ao surgir no diapositivo 3 é uma...?"',
        solution: 'É uma Animação (efeito em objeto individual). Se fosse o efeito entre o diapositivo 2 e o diapositivo 3, seria uma Transição.'
      }
    ],
    keyMemorizationPoints: [
      'Transição = entre diapositivos inteiros.',
      'Animação = em objetos dentro do diapositivo.',
      'Quebras de secção são obrigatórias para mudar a orientação de uma página isolada (ex: Retrato para Paisagem) num documento longo.',
      'Formatos padrão: Word (.docx), Writer (.odt), PowerPoint (.pptx), Impress (.odp).'
    ],
    summaryBulletPoints: [
      'Word e Writer compartilham lógica de formatação de caracteres, parágrafos e secções.',
      'PowerPoint e Impress estruturam o discurso através de diapositivos sequenciais.',
      'Atalhos de teclado poupam tempo e são frequentes nas provas de concurso.'
    ],
    commonMistakes: [
      {
        mistake: 'Confundir o efeito de transição de diapositivo com animação de texto.',
        correction: 'A transição atua no diapositivo como um todo; a animação atua em elementos internos.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual recurso do processador de texto permite criar cabeçalhos e números de página independentes em diferentes partes do mesmo documento?',
        answer: 'Quebras de Secção.'
      }
    ]
  },
  'topico-5': {
    topicId: 'topico-5',
    title: 'Tópico 5 – Folhas de Cálculo (Excel e Calc)',
    overview: 'Estudo profundo das folhas de cálculo (Microsoft Excel e LibreOffice Calc). Estrutura de grelha, operadores, referências relativas e absolutas ($), e funções matemáticas, estatísticas, lógicas, de texto e de datas.',
    fundamentalConcepts: [
      {
        title: 'Estrutura da Folha de Cálculo',
        explanation: 'O Livro de Trabalho contém Folhas (Planilhas). Cada folha é composta por Linhas (numeradas 1, 2, 3...) e Colunas (identificadas por letras A, B, C...). O ponto de intersecção é a Célula (ex: B4).'
      },
      {
        title: 'Referências Relativas vs. Absolutas ($)',
        explanation: 'Relativa (A1): Ao copiar a fórmula para outra célula, as linhas e colunas ajustam-se automaticamente.\nAbsoluta ($A$1): O cifrão ($) fixa a coluna ou linha. Ao arrastar ou copiar, a referência permanece inalterada ($A1 fixa coluna A; A$1 fixa linha 1; $A$1 fixa ambos).'
      },
      {
        title: 'Regra de Início de Fórmulas',
        explanation: 'Todas as fórmulas ou chamadas a funções numa folha de cálculo devem obrigatoriamente iniciar com o sinal de igualdade (=).'
      }
    ],
    detailedSections: [
      {
        title: '1. Funções Matemáticas e Estatísticas Essenciais',
        content: '- =SOMA(A1:A5) → Soma todos os valores no intervalo contínuo de A1 até A5.\n- =MÉDIA(A1:A5) → Calcula a média aritmética dos valores.\n- =MÁXIMO(A1:A5) → Retorna o maior valor do intervalo.\n- =MÍNIMO(A1:A5) → Retorna o menor valor do intervalo.\n- =CONT.SE(A1:A10; ">50") → Conta quantas células satisfazem o critério.\n- =SOMAR.SE(A1:A10; "Aprovado"; B1:B10) → Soma valores condicionados a um critério.'
      },
      {
        title: '2. Funções Lógicas (SE, E, OU)',
        content: '- =SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)\nExemplo: =SE(B2>=10; "Aprovado"; "Reprovado")\n- Funções aninhadas: =SE(B2>=14; "Excelente"; SE(B2>=10; "Suficiente"; "Insuficiente"))\n- Operadores lógicos: E(teste1; teste2) exige que todos sejam verdadeiros; OU(teste1; teste2) basta que um seja verdadeiro.'
      },
      {
        title: '3. Operadores Aritméticos e Ordem de Precedência',
        content: '1. Parênteses: ()\n2. Exponenciação: ^\n3. Multiplicação (*) e Divisão (/)\n4. Adição (+) e Subtração (-)\nExemplo de pegadinha de concurso: =2 + 3 * 4 resulta em 14 (e não 20).'
      }
    ],
    practicalExamples: [
      {
        title: 'Interpretação de Referência Absoluta com Cifrão ($)',
        scenario: 'A célula C1 contém a fórmula =$A$1+B1. Se esta fórmula for copiada para a célula C2, como ficará a fórmula resultante em C2?',
        solution: 'Ficará =$A$1+B2. Note que $A$1 permaneceu fixo (por ter os cifrões na coluna e na linha), enquanto B1 (relativo) deslocou-se uma linha para baixo virando B2.'
      },
      {
        title: 'Diferença entre Dois Pontos (:) e Ponto e Vírgula (;)',
        scenario: 'Qual é a diferença entre =SOMA(A1:A3) e =SOMA(A1;A3)?',
        solution: '=SOMA(A1:A3) calcula o intervalo contínuo (A1 + A2 + A3). =SOMA(A1;A3) soma apenas as duas células isoladas A1 e A3.'
      }
    ],
    keyMemorizationPoints: [
      'Dois pontos (:) indica INTERVALO ATÉ (de A1 até A5).',
      'Ponto e vírgula (;) indica E (apenas as células listadas separadamente).',
      'O símbolo $ fixa a referência ao arrastar a fórmula.',
      '=SE(condição; verdadeiro; falso) tem 3 argumentos separados por ponto e vírgula.',
      'Multiplicação e divisão têm prioridade sobre soma e subtração.'
    ],
    summaryBulletPoints: [
      'Folhas de cálculo automatizam cálculos através de fórmulas e funções.',
      'Saber ler referências relativas e absolutas é cobrado em quase todas as provas.',
      'Formatação condicional altera a cor da célula com base no seu valor.'
    ],
    commonMistakes: [
      {
        mistake: 'Esquecer de colocar o sinal de igual (=) no início da fórmula.',
        correction: 'Sem o "=", o Excel trata o texto como texto comum e não efetua o cálculo.'
      },
      {
        mistake: 'Confundir o papel de ":" e ";".',
        correction: '":" representa intervalo ("até"); ";" é separador de argumentos ("e").'
      }
    ],
    reviewQuestions: [
      {
        question: 'Dada a fórmula =MÉDIA(10; 20; 30), qual o valor retornado?',
        answer: '20 (média aritmética: (10 + 20 + 30) / 3 = 60 / 3 = 20).'
      }
    ]
  },
  'topico-6': {
    topicId: 'topico-6',
    title: 'Tópico 6 – Internet e Serviços Web',
    overview: 'Fundamentos da Internet e da Web, protocolos de rede de aplicação (HTTP, HTTPS, DNS, SMTP, POP3, IMAP), arquitetura de URLs, Cloud Computing e cibersegurança.',
    fundamentalConcepts: [
      {
        title: 'Internet vs. Web (WWW)',
        explanation: 'A Internet é a infraestrutura física global de redes interconectadas. A World Wide Web (WWW) é um serviço que funciona sobre a Internet para partilha de documentos em hipertexto (HTML).'
      },
      {
        title: 'URL e DNS',
        explanation: 'URL (Uniform Resource Locator) é o endereço completo de um recurso na web (ex: https://governo.gov.ao/concurso). O DNS (Domain Name System) atua como a lista telefónica da Internet, traduzindo nomes de domínio legíveis para endereços IP numéricos.'
      },
      {
        title: 'HTTP vs. HTTPS',
        explanation: 'HTTP (Hypertext Transfer Protocol) trafega dados em texto claro. HTTPS (HTTP Secure) utiliza criptografia SSL/TLS para proteger a integridade e confidencialidade da comunicação contra interceptações.'
      }
    ],
    detailedSections: [
      {
        title: '1. Protocolos de Correio Eletrónico (E-mail)',
        content: '- SMTP (Simple Mail Transfer Protocol): Utilizado para ENVIAR mensagens de e-mail.\n- POP3 (Post Office Protocol 3): Utilizado para RECEBER/DESCARREGAR e-mails, tipicamente descarregando para a máquina local e removendo do servidor.\n- IMAP (Internet Message Access Protocol): Utilizado para RECEBER e-mails com sincronização contínua entre múltiplos dispositivos no servidor.'
      },
      {
        title: '2. Modelos de Computação em Nuvem (Cloud)',
        content: '- IaaS (Infraestrutura como Serviço): Fornece servidores virtuais, armazenamento e rede (ex: AWS EC2, Google Compute Engine).\n- PaaS (Plataforma como Serviço): Fornece ambiente de desenvolvimento e execução (ex: Firebase, Heroku).\n- SaaS (Software como Serviço): Aplicações completas prontas a utilizar no navegador (ex: Gmail, Google Docs, Office 365).'
      },
      {
        title: '3. Ameaças de Cibersegurança Mais Cobradas',
        content: '- Phishing: Técnica de engenharia social através de e-mails/páginas falsas para enganar o utilizador e roubar credenciais ou dados bancários.\n- Malware: Termo genérico para software malicioso (Vírus, Worm, Trojan/Cavalo de Troia, Spyware, Ransomware).\n- Ransomware: Malware que sequestra e criptografa os ficheiros da vítima exigindo resgate.'
      }
    ],
    practicalExamples: [
      {
        title: 'Análise de uma URL',
        scenario: 'No endereço "https://concurso.educacao.gov.ao:443/inscricao.html":',
        solution: '- Protocolo: HTTPS\n- Subdomínio: concurso\n- Domínio principal: educacao.gov.ao\n- Porta padrão HTTPS: 443 (HTTP usa a porta 80)\n- Recurso/Caminho: inscricao.html'
      }
    ],
    keyMemorizationPoints: [
      'SMTP Envia; POP3 e IMAP Recebem.',
      'DNS traduz nomes de domínio para endereços IP.',
      'Porta 80 = HTTP; Porta 443 = HTTPS.',
      'Autenticação de Dois Fatores (2FA) adiciona uma segunda camada além da palavra-passe.'
    ],
    summaryBulletPoints: [
      'A Web utiliza o protocolo HTTP/HTTPS sobre a infraestrutura da Internet.',
      'Cloud Computing divide-se em IaaS, PaaS e SaaS.',
      'Boas práticas de segurança incluem palavras-passe fortes e não clicar em links suspeitos.'
    ],
    commonMistakes: [
      {
        mistake: 'Dizer que SMTP é usado para receber e-mails.',
        correction: 'SMTP é exclusivamente para envio (transmissão). Recebimento usa POP3 ou IMAP.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual serviço da Internet converte www.exemplo.com no endereço IP 192.0.2.1?',
        answer: 'O servidor DNS (Domain Name System).'
      }
    ]
  },
  'topico-7': {
    topicId: 'topico-7',
    title: 'Tópico 7 – Redes de Computadores',
    overview: 'Conceitos de redes, classificação por alcance geográfico (PAN, LAN, MAN, WAN), topologias físicas (estrela, barramento, anel, malha), equipamentos de rede e pilha de protocolos TCP/IP.',
    fundamentalConcepts: [
      {
        title: 'Classificação por Âmbito Geográfico',
        explanation: '- PAN (Personal Area Network): Alcance de poucos metros em torno do indivíduo (ex: Bluetooth).\n- LAN (Local Area Network): Rede local num edifício, escola ou sala de aula.\n- MAN (Metropolitan Area Network): Rede no perímetro de uma cidade ou campus alargado.\n- WAN (Wide Area Network): Rede de longa distância abrangendo províncias, países ou continentes (a própria Internet é a maior WAN).'
      },
      {
        title: 'Topologias de Rede',
        explanation: '- Estrela: Todos os nós conectam-se a um concentrador central (Switch). Se um cabo falhar, apenas esse computador fica isolado.\n- Barramento (Bus): Todos os nós partilham um único cabo dorsal contínuo com terminadores nas pontas.\n- Anel (Ring): Os computadores ligam-se em círculo fechado, os dados circulam num único sentido.\n- Malha (Mesh): Múltiplos caminhos redundantes entre todos os dispositivos (alta tolerância a falhas).'
      },
      {
        title: 'Dispositivos de Interconexão (Switch vs. Hub vs. Router)',
        explanation: '- Hub: Dispositivo simples da camada física que replica o sinal recebido para TODAS as portas (Broadcast cego, gera muitas colisões).\n- Switch: Dispositivo inteligente da camada de ligação que envia os pacotes APENAS para a porta do destinatário com base na tabela de endereços MAC.\n- Router: Encaminha pacotes entre redes DIFERENTES com base no endereço IP.'
      }
    ],
    detailedSections: [
      {
        title: '1. Endereço IP vs Endereço MAC',
        content: '- Endereço MAC (Media Access Control): Endereço físico e único gravado na placa de rede na fábrica, composto por 48 bits (6 pares hexadecimais, ex: 00:1A:2B:3C:4D:5E).\n- Endereço IPv4: Endereço lógico composto por 32 bits (4 octetos decimais de 0 a 255, ex: 192.168.1.1).\n- Endereço IPv6: Desenvolvido para resolver o esgotamento do IPv4, possui 128 bits expressos em hexadecimal.'
      },
      {
        title: '2. Internet, Intranet e Extranet',
        content: '- Internet: Rede pública e aberta mundial.\n- Intranet: Rede privada de uma organização, restrita exclusivamente aos seus funcionários internos.\n- Extranet: Extensão segura da intranet acessível a parceiros externos ou colaboradores autorizados.'
      }
    ],
    practicalExamples: [
      {
        title: 'Topologia mais utilizada nas escolas e escritórios modernos',
        scenario: 'Qual a topologia dominante nas redes locais Ethernet atuais e por que razão?',
        solution: 'Topologia em Estrela (com Switch central), pois a avaria num cabo isola apenas uma estação e não derruba toda a rede.'
      }
    ],
    keyMemorizationPoints: [
      'Switch segmenta o tráfego usando endereço MAC; Hub gera tráfego em broadcast para todos.',
      'Router liga redes diferentes usando endereço IP.',
      'IPv4 = 32 bits; IPv6 = 128 bits; MAC = 48 bits.',
      'Topologia em estrela é a mais resistente a falhas em cabos individuais.'
    ],
    summaryBulletPoints: [
      'Redes permitem a partilha de dados, periféricos e serviços.',
      'A classificação geográfica vai de PAN a WAN.',
      'O modelo TCP/IP é a base da comunicação na Internet.'
    ],
    commonMistakes: [
      {
        mistake: 'Afirmar que o Switch envia pacotes para todos os computadores da rede.',
        correction: 'Quem faz isso é o Hub. O Switch envia direcionado exclusivamente ao endereço MAC de destino.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Quantos bits possui um endereço IPv4 e um endereço IPv6?',
        answer: 'IPv4 possui 32 bits; IPv6 possui 128 bits.'
      }
    ]
  },
  'topico-8': {
    topicId: 'topico-8',
    title: 'Tópico 8 – Sistemas de Gestão de Bases de Dados e Subáreas',
    overview: 'Visão geral do Tópico 8, integrando o conceito fundamental de SGBD (Sistemas de Gestão de Bases de Dados) com as três subáreas obrigatórias do concurso: 8.1 Linguagens de Programação, 8.2 Sistemas de Numeração e 8.3 Arquitetura de Computadores.',
    fundamentalConcepts: [
      {
        title: 'Conceito de SGBD (DBMS)',
        explanation: 'Um SGBD é um conjunto de programas responsáveis por gerir a criação, consulta, atualização e segurança de bases de dados relacionais (ex: MySQL, PostgreSQL, Oracle, SQLite).'
      },
      {
        title: 'Tabelas, Campos e Registos',
        explanation: 'Numa base de dados relacional, os dados organizam-se em Tabelas. As Colunas representam os Campos (atributos) e as Linhas representam os Registos (tuplas/instâncias individuais).'
      },
      {
        title: 'Chave Primária (Primary Key)',
        explanation: 'É um campo (ou conjunto de campos) cujo valor identifica de forma única e inequívoca cada registo da tabela, não podendo conter valores nulos nem duplicados.'
      }
    ],
    detailedSections: [
      {
        title: 'As 3 Subáreas Obrigatórias do Tópico 8',
        content: 'Para um estudo rigoroso e eficiente para o Concurso Público 2026, o Tópico 8 está subdividido em 3 módulos autónomos na aplicação:\n- 8.1: Linguagens de Programação (compiladores, variáveis, estruturas condicionais e de repetição)\n- 8.2: Sistemas de Numeração (bases 2, 8, 10 e 16, com métodos práticos de conversão)\n- 8.3: Arquitetura dos Computadores (CPU, ALU, UC, registos e barramentos)'
      }
    ],
    practicalExamples: [
      {
        title: 'Exemplo de Chave Primária num Concurso de Professores',
        scenario: 'Numa tabela de Candidatos com os campos [ID_Candidato, Nome, Telefone, Bilhete_Identidade], qual campo pode servir como Chave Primária?',
        solution: 'ID_Candidato ou o Número do Bilhete de Identidade (BI), pois são únicos para cada indivíduo.'
      }
    ],
    keyMemorizationPoints: [
      'Chave Primária identifica univocamente um registo.',
      'SGBD garante a integridade e reduz redundâncias de dados.',
      'O Tópico 8 possui três subáreas que podem e devem ser estudadas separadamente.'
    ],
    summaryBulletPoints: [
      'Bases de dados relacionais organizam dados em tabelas estruturadas.',
      'SQL é a linguagem padrão para consulta e manipulação de dados.',
      'As subáreas 8.1, 8.2 e 8.3 complementam o conhecimento de computação.'
    ],
    commonMistakes: [
      {
        mistake: 'Permitir valores duplicados num campo de Chave Primária.',
        correction: 'A Chave Primária NUNCA pode ter valores repetidos nem ser nula.'
      }
    ],
    reviewQuestions: [
      {
        question: 'O que define uma Chave Primária numa tabela relacional?',
        answer: 'É um identificador exclusivo para cada linha/registo da tabela que não aceita valores nulos nem duplicados.'
      }
    ]
  },
  'topico-8-1': {
    topicId: 'topico-8-1',
    title: 'Tópico 8.1 – Linguagens de Programação',
    overview: 'Conceitos fundamentais de programação: níveis de linguagem (baixo e alto nível), processo de compilação vs interpretação, código-fonte, variáveis, operadores e estruturas de controlo de fluxo.',
    fundamentalConcepts: [
      {
        title: 'Níveis de Linguagem de Programação',
        explanation: '- Baixo Nível: Próximo da linguagem da máquina (ex: Código Binário de máquina, Assembly). Execução rápida, porém de difícil leitura e dependente do hardware.\n- Alto Nível: Próximo da linguagem humana e lógica matemática (ex: Python, C, Java, JavaScript, Pascal). Portável e de fácil manutenção.'
      },
      {
        title: 'Compilador vs. Interpretador',
        explanation: '- Compilador: Traduz todo o código-fonte de uma só vez para código de máquina executável (.exe) antes da execução (ex: C, C++, Rust).\n- Interpretador: Lê, traduz e executa o código-fonte linha a linha em tempo real (ex: Python, JavaScript, PHP).'
      },
      {
        title: 'Variáveis e Tipos de Dados',
        explanation: 'Variável é uma posição nomeada na memória RAM para guardar dados durante a execução do programa. Tipos primitivos: Inteiro (ex: 15), Real/Ponto Flutuante (ex: 18.5), Caractere/Texto (ex: "Cubango"), Booleano/Lógico (Verdadeiro ou Falso).'
      }
    ],
    detailedSections: [
      {
        title: '1. Estruturas Condicionais (Decisão)',
        content: 'Permitem escolher caminhos diferentes de execução com base numa condição lógica:\n- Simples: SE (condição) ENTÃO ... FIM_SE\n- Composta: SE (condição) ENTÃO ... SENÃO ... FIM_SE\n- Múltipla escolha: CASO / ESCOLHA (variável) CASO 1: ... CASO 2: ...'
      },
      {
        title: '2. Estruturas de Repetição (Laços / Loops)',
        content: '- ENQUANTO (condição) FAÇA: Testa a condição NO INÍCIO antes de executar o bloco. Se for falsa logo de início, não executa nenhuma vez.\n- REPITA ... ATÉ_QUE (condição): Executa o bloco e testa NO FIM (executa pelo menos uma vez).\n- PARA i DE 1 ATÉ N PASSO 1 FAÇA: Utilizado quando o número de iterações é previamente conhecido.'
      }
    ],
    practicalExamples: [
      {
        title: 'Diferença Prática entre Compilação e Interpretação',
        scenario: 'Se um programa compilado tiver um erro de sintaxe na linha 50, o ficheiro executável é gerado?',
        solution: 'Não. O compilador aborta o processo e não gera o executável até que todos os erros sejam corrigidos. O interpretador, por outro lado, executaria as linhas de 1 a 49 e só pararia ao atingir a linha 50.'
      }
    ],
    keyMemorizationPoints: [
      'Compilador traduz o programa inteiro antes; Interpretador traduz linha a linha.',
      'Assembly é linguagem de baixo nível; Python/C/Java são de alto nível.',
      'O laço ENQUANTO pode executar 0 vezes; o laço REPITA executa no mínimo 1 vez.'
    ],
    summaryBulletPoints: [
      'Linguagens de programação comunicam instruções ao computador.',
      'Variáveis guardam dados de tipos específicos.',
      'Estruturas de controlo decidem ramificações e repetições de código.'
    ],
    commonMistakes: [
      {
        mistake: 'Achar que linguagem de baixo nível significa "linguagem de baixa qualidade".',
        correction: '"Baixo nível" refere-se à proximidade física com o hardware da máquina, não à qualidade.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual a principal diferença entre um compilador e um interpretador?',
        answer: 'O compilador traduz todo o código-fonte em código de máquina de uma só vez gerando um executável; o interpretador traduz e executa o código linha a linha em tempo real.'
      }
    ]
  },
  'topico-8-2': {
    topicId: 'topico-8-2',
    title: 'Tópico 8.2 – Sistemas de Numeração e Conversões',
    overview: 'Dominar com precisão matemática absoluta as quatro bases numéricas mais importantes da computação: Decimal (Base 10), Binário (Base 2), Octal (Base 8) e Hexadecimal (Base 16), com métodos passo a passo de conversão.',
    fundamentalConcepts: [
      {
        title: 'As Quatro Bases Numéricas',
        explanation: '- Decimal (Base 10): Dígitos de 0 a 9.\n- Binário (Base 2): Dígitos 0 e 1.\n- Octal (Base 8): Dígitos de 0 a 7.\n- Hexadecimal (Base 16): Dígitos de 0 a 9 e Letras de A a F (A=10, B=11, C=12, D=13, E=14, F=15).'
      },
      {
        title: 'Tabela de Correspondência Hexadecimal',
        explanation: '0=0000, 1=0001, 2=0010, 3=0011, 4=0100, 5=0101, 6=0110, 7=0111, 8=1000, 9=1001, A=1010 (10), B=1011 (11), C=1100 (12), D=1101 (13), E=1110 (14), F=1111 (15).'
      }
    ],
    detailedSections: [
      {
        title: '1. Método de Conversão Decimal → Binário (Divisões Sucessivas por 2)',
        content: 'Divide-se o número decimal por 2 sucessivamente até o quociente ser 0. O resultado em binário é lido pegando no ÚLTIMO quociente/resto e subindo pelos restos de baixo para cima.\nExemplo para o número 25:\n- 25 ÷ 2 = 12 (Resto 1)\n- 12 ÷ 2 = 6 (Resto 0)\n- 6 ÷ 2 = 3 (Resto 0)\n- 3 ÷ 2 = 1 (Resto 1)\n- 1 ÷ 2 = 0 (Resto 1)\nLendo de baixo para cima: 11001₂.'
      },
      {
        title: '2. Método de Conversão Binário → Decimal (Soma de Potências de 2)',
        content: 'Multiplica-se cada bit pelo peso da sua posição (2⁰, 2¹, 2², 2³, 2⁴, 2⁵... da direita para a esquerda):\nPara 11001₂:\n= (1 × 2⁴) + (1 × 2³) + (0 × 2²) + (0 × 2¹) + (1 × 2⁰)\n= 16 + 8 + 0 + 0 + 1 = 25₁₀.'
      },
      {
        title: '3. Conversão Rápida Binário ↔ Hexadecimal (Regra dos 4 Bits / Nibble)',
        content: 'Como 16 = 2⁴, cada dígito hexadecimal equivale exatamente a 4 bits binários.\n- Binário para Hex: Agrupa-se de 4 em 4 bits da direita para a esquerda e substitui-se pelo caractere correspondente.\nExemplo: 11111010₂ → (1111) (1010) → F A → FA₁₆.\n- Hex para Binário: Converte-se cada caractere diretamente para 4 bits.\nExemplo: 3C₁₆ → 3 (0011) e C (1100) → 00111100₂.'
      },
      {
        title: '4. Conversão Rápida Binário ↔ Octal (Regra dos 3 Bits)',
        content: 'Como 8 = 2³, cada dígito octal equivale a 3 bits binários.\nExemplo: 101110₂ → (101) (110) → 5 6 → 56₈.'
      }
    ],
    practicalExamples: [
      {
        title: 'Exercício Resolvido: Decimal 197 para Hexadecimal',
        scenario: 'Converter 197₁₀ para a base 16:',
        solution: '1. 197 ÷ 16 = 12 com Resto 5.\n2. O número 12 em Hexadecimal é a letra C.\n3. Lendo o quociente (12 = C) e o resto (5): C5₁₆.\nVerificação: (12 × 16¹) + (5 × 16⁰) = 192 + 5 = 197.'
      }
    ],
    keyMemorizationPoints: [
      'Em Hexadecimal: A=10, B=11, C=12, D=13, E=14, F=15.',
      '1 dígito Octal = exatamente 3 bits binários.',
      '1 dígito Hexadecimal = exatamente 4 bits binários (1 nibble).',
      'Na divisão sucessiva, lê-se os restos de baixo para cima.'
    ],
    summaryBulletPoints: [
      'Bases numéricas são representações posicionais de quantidades.',
      'A base binária é a linguagem nativa do hardware dos computadores.',
      'Octal e Hexadecimal são formas compactas de representar sequências binárias.'
    ],
    commonMistakes: [
      {
        mistake: 'Esquecer que A=10 e achar que A=1 na base hexadecimal.',
        correction: 'Em hexadecimal: A=10, B=11, C=12, D=13, E=14, F=15.'
      },
      {
        mistake: 'Ler os restos das divisões de cima para baixo.',
        correction: 'A ordem correta do número binário resultante é do ÚLTIMO resto até o PRIMEIRO (de baixo para cima).'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual é o valor decimal do número binário 10101₂?',
        answer: '16 + 0 + 4 + 0 + 1 = 21.'
      },
      {
        question: 'Qual é a representação binária do caractere hexadecimal "E"?',
        answer: 'E = 14 em decimal → 1110 em binário.'
      }
    ]
  },
  'topico-8-3': {
    topicId: 'topico-8-3',
    title: 'Tópico 8.3 – Arquitetura dos Computadores',
    overview: 'Estrutura interna pormenorizada da CPU, Unidade Lógica e Aritmética (ALU), Unidade de Controlo (UC), conjunto de Registos, barramentos de sistema e o ciclo de instrução de máquina.',
    fundamentalConcepts: [
      {
        title: 'Unidade Lógica e Aritmética (ALU / ULA)',
        explanation: 'Circuito digital responsável por realizar operações matemáticas (adição, subtração, multiplicação) e operações booleanas lógicas (AND, OR, NOT, comparações de magnitude).'
      },
      {
        title: 'Unidade de Controlo (UC)',
        explanation: 'Módulo que orquestra todo o funcionamento do computador: busca instruções na memória principal, decodifica os códigos de operação e envia pulsos de controlo para os demais componentes.'
      },
      {
        title: 'Registos Principais da CPU',
        explanation: '- PC (Program Counter): Guarda o endereço da próxima instrução a ser buscada.\n- IR (Instruction Register): Armazena a instrução que está a ser executada no momento.\n- MAR (Memory Address Register): Guarda o endereço de memória a ser acedido.\n- MBR / MDR (Memory Buffer Register): Guarda o dado lido ou a ser escrito na memória.\n- ACC (Acumulador): Armazena os resultados temporários da ALU.'
      }
    ],
    detailedSections: [
      {
        title: 'O Ciclo de Instrução Passo a Passo',
        content: '1. Busca (Fetch): O endereço no PC é enviado para o MAR. O conteúdo da memória é transferido para o MBR e depois para o IR. O PC é incrementado para apontar para a instrução seguinte.\n2. Decodificação (Decode): A UC decodifica o código contido no IR.\n3. Execução (Execute): A ALU e a UC atuam sobre os dados.\n4. Armazenamento (Store): O resultado é guardado no Acumulador ou enviado para a RAM.'
      }
    ],
    practicalExamples: [
      {
        title: 'Papel do Program Counter (PC)',
        scenario: 'Se um programa está a executar a instrução na posição 100 da memória, o que acontece com o registo PC?',
        solution: 'Durante a busca, o PC é atualizado para 101, preparando automaticamente a próxima instrução sequencial (salvo se houver um desvio/salto condicional).'
      }
    ],
    keyMemorizationPoints: [
      'PC aponta para a PRÓXIMA instrução.',
      'IR guarda a instrução ATUAL.',
      'ALU executa as contas e comparações.',
      'UC coordena e gera os sinais de comando.'
    ],
    summaryBulletPoints: [
      'A CPU é composta por ALU, UC e Registos.',
      'Os registos são as memórias mais rápidas do sistema computacional.',
      'O ciclo de instrução repete-se biliões de vezes por segundo (medido em GHz).'
    ],
    commonMistakes: [
      {
        mistake: 'Confundir o papel do PC com o do IR.',
        correction: 'O PC contém o endereço da PRÓXIMA instrução; o IR contém a instrução ATUAL.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual registador da CPU contém o endereço da próxima instrução a ser executada?',
        answer: 'Program Counter (PC) / Contador de Programa.'
      }
    ]
  },
  'topico-9': {
    topicId: 'topico-9',
    title: 'Tópico 9 – Tipos de Computadores',
    overview: 'Classificação, dimensões, capacidade de processamento, vantagens e aplicações práticas dos diversos tipos de computadores existentes.',
    fundamentalConcepts: [
      {
        title: 'Supercomputadores vs. Mainframes',
        explanation: '- Supercomputadores: Focados em velocidade máxima para cálculos científicos complexos (previsão meteorológica, simulação nuclear, física quântica). Desempenho medido em FLOPS (operações de ponto flutuante por segundo).\n- Mainframes: Focados em processamento massivo e simultâneo de milhões de transações comerciais com alta segurança e disponibilidade (bancos, companhias aéreas, sistemas governamentais).'
      },
      {
        title: 'Servidores e Estações de Trabalho (Workstations)',
        explanation: '- Servidores: Máquinas dedicadas a prestar serviços e recursos a múltiplos clientes numa rede (servidores web, de ficheiros, de e-mail).\n- Workstations: Computadores individuais de alto desempenho dedicados a tarefas pesadas de engenharia, arquitetura (CAD), renderização 3D e edição de vídeo.'
      },
      {
        title: 'Computadores Pessoais, Móveis e Embarcados',
        explanation: '- Desktops e Laptops: Computadores pessoais para uso geral.\n- Tablets e Smartphones: Dispositivos móveis com ecrã tátil e baixo consumo.\n- Sistemas Embarcados (Embedded Systems): Microcomputadores dedicados integrados dentro de outros aparelhos (automóveis, TVs, máquinas de lavar, semáforos).'
      }
    ],
    detailedSections: [
      {
        title: 'Quadro Resumo de Aplicações Típicas',
        content: '1. Supercomputador: Previsão do tempo, simulações de astrofísica.\n2. Mainframe: Transações bancárias e controlo de tráfego aéreo.\n3. Servidor: Hospedagem de páginas web e base de dados escolar.\n4. Workstation: Projeto de engenharia e modelação 3D.\n5. PC Desktop: Escritórios, escolas e trabalho de secretariado.\n6. Sistema Embarcado: Controlo de travões ABS em veículos e micro-ondas.'
      }
    ],
    practicalExamples: [
      {
        title: 'Identificação de Sistema Embarcado',
        scenario: 'O processador existente no interior de uma impressora multifunções para gerir o motor e a digitalização é um...?',
        solution: 'Um Sistema Embarcado (Embedded System).'
      }
    ],
    keyMemorizationPoints: [
      'Supercomputadores priorizam cálculos brutos (FLOPS).',
      'Mainframes priorizam volume de transações e tolerância a falhas.',
      'Sistemas embarcados desempenham uma função específica dentro de outro equipamento.'
    ],
    summaryBulletPoints: [
      'Computadores variam em tamanho, poder de processamento e finalidade.',
      'Os microcomputadores revolucionaram o acesso pessoal à tecnologia.',
      'Sistemas embarcados estão presentes em quase todos os aparelhos modernos.'
    ],
    commonMistakes: [
      {
        mistake: 'Dizer que Supercomputador e Mainframe são a mesma coisa.',
        correction: 'Supercomputadores focam em velocidade de cálculo único; Mainframes focam em gerir milhares de transações simultâneas de clientes.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual categoria de computadores é projetada para executar uma tarefa específica no interior de eletrodomésticos ou automóveis?',
        answer: 'Sistemas Embarcados (Embedded Systems).'
      }
    ]
  },
  'topico-10': {
    topicId: 'topico-10',
    title: 'Tópico 10 – Arquitetura Básica',
    overview: 'Integração detalhada e diagramas conceituais da arquitetura básica de computadores, relacionamento entre memória principal, CPU, subsistema de Entrada/Saída e barramentos.',
    fundamentalConcepts: [
      {
        title: 'O Modelo de Arquitetura de Barramento Comum',
        explanation: 'A CPU, a Memória Principal e os controladores de E/S comunicam através do barramento de sistema compartilhado, que engloba as linhas de dados, endereços e controlo.'
      },
      {
        title: 'O Gargalo de Von Neumann (Von Neumann Bottleneck)',
        explanation: 'A limitação de desempenho causada pelo facto de a velocidade de transferência do barramento entre a CPU e a Memória RAM ser muito inferior à velocidade interna de processamento da CPU. É mitigado pela utilização de memórias Cache rápidas.'
      }
    ],
    detailedSections: [
      {
        title: 'Relação Entre os Componentes Estruturais',
        content: '1. A CPU envia o endereço de memória pelo Barramento de Endereços.\n2. A Unidade de Controlo ativa o sinal "Ler" no Barramento de Controlo.\n3. A Memória Principal disponibiliza os dados no Barramento de Dados.\n4. A CPU recebe o dado e processa-o na ALU.'
      }
    ],
    practicalExamples: [
      {
        title: 'Papel da Memória Cache na Arquitetura',
        scenario: 'Por que motivo os processadores modernos possuem memórias Cache L1, L2 e L3?',
        solution: 'Para reduzir o atraso de acesso à memória RAM lenta, guardando cópias das instruções e dados usados mais frequentemente junto aos núcleos da CPU.'
      }
    ],
    keyMemorizationPoints: [
      'Gargalo de Von Neumann = limitação na velocidade entre CPU e Memória RAM.',
      'A memória Cache serve de ponte de alta velocidade.',
      'Os barramentos conectam todos os subsistemas da máquina.'
    ],
    summaryBulletPoints: [
      'A arquitetura define como os componentes interagem e transmitem dados.',
      'A memória RAM guarda instruções e dados simultaneamente no modelo Von Neumann.',
      'Diagramas conceituais ajudam a visualizar o caminho das informações.'
    ],
    commonMistakes: [
      {
        mistake: 'Supor que a memória RAM é tão rápida quanto a CPU.',
        correction: 'A CPU é centenas de vezes mais rápida que a RAM, necessitando da Cache para não ficar ociosa.'
      }
    ],
    reviewQuestions: [
      {
        question: 'O que é o chamado Gargalo de Von Neumann?',
        answer: 'É a limitação de transferência de dados no barramento que conecta a CPU rápida à memória RAM mais lenta.'
      }
    ]
  },
  'topico-11': {
    topicId: 'topico-11',
    title: 'Tópico 11 – Estrutura e Características dos Microprocessadores',
    overview: 'Características técnicas dos microprocessadores modernos: núcleos físicos vs lógicos, frequência de relógio (Clock em GHz), níveis de cache (L1, L2, L3), arquiteturas de 32 bits vs 64 bits, consumo (TDP) e dissipação de calor.',
    fundamentalConcepts: [
      {
        title: 'Frequência de Relógio (Clock)',
        explanation: 'Mede o número de ciclos de instrução que o processador consegue realizar por segundo. Mede-se em Gigahertz (1 GHz = 1 bilião de ciclos por segundo).'
      },
      {
        title: 'Processadores Multi-Core',
        explanation: 'Integração de dois ou mais núcleos independentes de processamento no mesmo chip (Dual-Core = 2, Quad-Core = 4, Octa-Core = 8), permitindo verdadeiro processamento paralelo de tarefas.'
      },
      {
        title: 'Hierarquia de Cache (L1, L2, L3)',
        explanation: '- Cache L1: A mais rápida, menor capacidade (KB), dividida em dados e instruções, interna a cada núcleo.\n- Cache L2: Um pouco maior e ligeiramente mais lenta que a L1.\n- Cache L3: Maior capacidade (vários MB), normalmente partilhada entre todos os núcleos do processador.'
      }
    ],
    detailedSections: [
      {
        title: '1. Comparativo: Processadores de 32 bits vs. 64 bits',
        content: '- 32 bits (x86): Consegue endereçar diretamente no máximo 2³² endereços = 4 Gigabytes (GB) de memória RAM.\n- 64 bits (x64): Consegue endereçar teoricamente 2⁶⁴ bytes (16 Exabytes), permitindo o uso eficiente de 8 GB, 16 GB, 64 GB ou mais de RAM, além de processar inteiros maiores num único ciclo.'
      },
      {
        title: '2. TDP, Consumo Energético e Arrefecimento',
        content: 'TDP (Thermal Design Power) indica a quantidade máxima de calor gerada pelo processador que o sistema de refrigeração (cooler/ventoinha) precisa dissipar em condições reais de funcionamento.'
      }
    ],
    practicalExamples: [
      {
        title: 'Por que um computador com 16 GB de RAM exige SO de 64 bits?',
        scenario: 'Se instalarmos um Windows de 32 bits num computador com 16 GB de RAM, quanta memória será reconhecida e utilizável?',
        solution: 'Apenas cerca de 3,5 a 4 GB, porque sistemas de 32 bits são limitados matematicamente pelo teto de endereçamento de 2³² bytes.'
      }
    ],
    keyMemorizationPoints: [
      '32 bits = limite de 4 GB de RAM.',
      '64 bits = ultrapassa o limite de 4 GB de RAM.',
      'Cache L1 é a mais rápida; Cache L3 é partilhada entre os núcleos.',
      'Clock mede-se em GHz (ciclos por segundo).'
    ],
    summaryBulletPoints: [
      'Microprocessadores evoluíram de mono-core para multi-core.',
      'O clock e o número de núcleos determinam o poder de processamento bruto.',
      'A gestão térmica e o TDP são fundamentais para a estabilidade do sistema.'
    ],
    commonMistakes: [
      {
        mistake: 'Achar que um processador com maior clock em GHz é sempre mais rápido que um com múltiplos núcleos.',
        correction: 'O desempenho real depende da combinação da arquitetura interna, quantidade de núcleos, tamanho da cache e clock.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual é o limite máximo teórico de memória RAM diretamente endereçável por uma arquitetura de 32 bits?',
        answer: '4 Gigabytes (2³² bytes).'
      }
    ]
  },
  'topico-12': {
    topicId: 'topico-12',
    title: 'Tópico 12 – Noções de Algoritmos',
    overview: 'Conceito formal de algoritmo, propriedades de finitude, clareza e determinação, representação por pseudocódigo (portugol) e fluxogramas com simbologia padrão, estruturas condicionais e de repetição.',
    fundamentalConcepts: [
      {
        title: 'O que é um Algoritmo?',
        explanation: 'É uma sequência finita, ordenada e não ambígua de instruções ou passos lógicos bem definidos que, quando executados, resolvem um determinado problema ou realizam uma tarefa.'
      },
      {
        title: 'Propriedades Fundamentais',
        explanation: '- Finitude: O algoritmo deve sempre terminar após um número finito de passos.\n- Não Ambiguidade / Clareza: Cada instrução deve ter uma interpretação única e precisa.\n- Entrada e Saída: Recebe zero ou mais entradas e produz pelo menos uma saída útil.'
      },
      {
        title: 'Simbologia Padrão de Fluxogramas (Norma ISO)',
        explanation: '- Oval / Retângulo com cantos arredondados: Início / Fim do algoritmo.\n- Retângulo: Processamento ou atribuição de valor (ex: soma ← a + b).\n- Losango: Decisão / Condição lógica (possui duas saídas: Sim/Verdadeiro e Não/Falso).\n- Paralelogramo: Entrada ou Saída de dados (Ler valor / Escrever resultado).\n- Setas: Indicam a direção do fluxo de execução.'
      }
    ],
    detailedSections: [
      {
        title: '1. Pseudocódigo e Teste de Mesa',
        content: 'Exemplo de Algoritmo em Pseudocódigo:\n\nALGORITMO MediaAprovacao\nVAR\n  nota1, nota2, media: REAL\nINICIO\n  ESCREVA("Digite a primeira nota:")\n  LEIA(nota1)\n  ESCREVA("Digite a segunda nota:")\n  LEIA(nota2)\n  media <- (nota1 + nota2) / 2\n  SE (media >= 10) ENTAO\n    ESCREVA("Aprovado com media: ", media)\n  SENAO\n    ESCREVA("Reprovado com media: ", media)\n  FIM_SE\nFIM_ALGORITMO'
      },
      {
        title: '2. Rastreio de Laço de Repetição',
        content: 'Dado o trecho:\nsoma <- 0\nPARA i DE 1 ATE 4 FACA\n  soma <- soma + i\nFIM_PARA\n\nRastreio:\n- i=1: soma = 0 + 1 = 1\n- i=2: soma = 1 + 2 = 3\n- i=3: soma = 3 + 3 = 6\n- i=4: soma = 6 + 4 = 10\nValor final de soma = 10.'
      }
    ],
    practicalExamples: [
      {
        title: 'Interpretação de Decisão em Losango no Fluxograma',
        scenario: 'Num fluxograma, qual símbolo é utilizado para testar se "idade >= 18"?',
        solution: 'O Losango (símbolo de Decisão), com saída "Sim" para maioridade e "Não" para menoridade.'
      }
    ],
    keyMemorizationPoints: [
      'Losango no fluxograma = Decisão (SE / Condição).',
      'Retângulo = Processamento / Cálculo.',
      'Oval = Início e Fim.',
      'Algoritmos devem ser SEMPRE finitos e claros.'
    ],
    summaryBulletPoints: [
      'Algoritmos são a base lógica de qualquer programa de computador.',
      'Podem ser expressos em linguagem natural, fluxogramas ou pseudocódigo.',
      'O teste de mesa é a técnica manual de validar a lógica antes de programar.'
    ],
    commonMistakes: [
      {
        mistake: 'Criar um laço infinito esquecendo de atualizar a variável de controlo da condição.',
        correction: 'Em laços ENQUANTO, a condição deve eventualmente tornar-se falsa para garantir a finitude do algoritmo.'
      }
    ],
    reviewQuestions: [
      {
        question: 'Qual símbolo de fluxograma representa uma tomada de decisão condicional?',
        answer: 'O Losango.'
      },
      {
        question: 'Qual o valor final da variável "cont" após executar: cont <- 0; ENQUANTO (cont < 3) FACA cont <- cont + 1; FIM_ENQUANTO ?',
        answer: '3.'
      }
    ]
  }
};

// Export aliases and helper functions for components
export const TOPICS_DATA = OFFICIAL_TOPICS;

export const getTopicById = (id: string): TopicInfo | undefined => {
  return OFFICIAL_TOPICS.find(t => t.id === id);
};

export const getStudyMaterialByTopic = (topicId: string): StudyMaterial | undefined => {
  return STUDY_MATERIALS[topicId as TopicId];
};

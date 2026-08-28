import { StudyMaterial } from '../../types';

export const TOPIC_2_THEORY: StudyMaterial = {
  topicId: 'topico-2',
  title: 'Tópico 2 – Arquitetura e Funcionamento dos Computadores',
  overview: 'Organização estrutural do computador segundo o modelo de Von Neumann, CPU (ALU, UC, Registos), hierarquia de memórias, barramentos e o ciclo completo de processamento.',
  introduction: `A arquitetura de computadores estuda os blocos funcionais e a interconexão lógica que permitem a uma máquina executar programas e processar dados com extrema rapidez. 

A quase totalidade dos computadores atuais baseia-se no **Modelo de Von Neumann** (proposto em 1945), caracterizado por uma Unidade Central de Processamento (CPU), uma Memória Principal única compartilhada para programas e dados, Unidades de Entrada e Saída, e barramentos que transportam sinais elétricos.

Neste tópico, o candidato compreenderá o caminho percorrido por uma instrução desde a sua leitura na memória até à sua execução física pelos transístores da ALU, a hierarquia de memórias e a função da Motherboard e Fonte de Alimentação.`,
  learningObjectives: [
    'Compreender o conceito e a arquitetura clássica de Von Neumann.',
    'Identificar as três componentes vitais da CPU: Unidade de Controlo (UC), Unidade Lógica e Aritmética (ALU/ULA) e Registos.',
    'Dominar a hierarquia de memórias (Registos -> Cache L1/L2/L3 -> RAM -> SSD/HDD) em termos de velocidade, custo e capacidade.',
    'Explicar as diferenças construtivas e de desempenho entre discos magnéticos (HDD) e unidades de estado sólido (SSD).',
    'Conhecer os três tipos de barramentos do sistema: Dados, Endereços e Controlo.',
    'Descrever detalhadamente o ciclo completo de processamento de dados (Entrada -> Processamento -> Saída -> Armazenamento).'
  ],
  subtopics: [
    {
      subtopicId: '2.1',
      title: '2.1 O Modelo de Von Neumann e a CPU',
      whatIs: 'A CPU (Central Processing Unit ou Unidade Central de Processamento) é o "cérebro" do computador, responsável por buscar, descodificar e executar todas as instruções de software e coordenar todos os demais componentes.',
      purpose: 'Realizar os cálculos matemáticos, tomadas de decisão lógica e controlo temporal do fluxo de dados.',
      howItWorks: 'A CPU opera através de pulsos de relógio (clock) gerados por um cristal de quartzo. A cada ciclo de clock, a CPU executa uma micro-operação.',
      keyCharacteristics: [
        'Unidade de Controlo (UC): É a "maestrina". Busca as instruções na memória, descodifica o que deve ser feito e emite sinais elétricos de controlo para os outros componentes.',
        'Unidade Lógica e Aritmética (ALU / ULA): É a "calculadora". Realiza operações aritméticas (adição, subtração, multiplicação) e operações lógicas relacionais (E, OU, NÃO, comparações de maior/menor/igual).',
        'Registos (Registradores): Pequenas células de memória ultrarrápida localizadas dentro do próprio núcleo da CPU (ex: PC, IR, Acumulador, MAR, MBR), que armazenam dados e instruções que estão a ser processados no milésimo de segundo atual.'
      ],
      practicalExamples: [
        'Quando clica num botão que calcula a média: a UC lê a fórmula, a ALU faz as somas e divisões numéricas, e os Registos guardam as variáveis intermediárias.'
      ],
      comparisonNotes: 'A UC nunca faz cálculos matemáticos (isso é papel da ALU); a UC apenas comanda e distribui ordens.',
      whatToMemorize: [
        'Componentes fundamentais da CPU = Unidade de Controlo (UC) + Unidade Lógica e Aritmética (ALU) + Registos.',
        'Registos são a memória mais rápida e de menor capacidade de todo o computador.'
      ]
    },
    {
      subtopicId: '2.2',
      title: '2.2 Hierarquia e Tipos de Memória (RAM, ROM e Cache)',
      whatIs: 'A hierarquia de memória é uma pirâmide estruturada em função da velocidade, custo por byte e capacidade de armazenamento.',
      purpose: 'Evitar que a CPU rápida fique parada à espera de dados provenientes de memórias mais lentas (gargalo de Von Neumann).',
      howItWorks: 'Os dados frequentemente requisitados pela CPU são copiados de memórias mais lentas para níveis cada vez mais rápidos e próximos do núcleo.',
      keyCharacteristics: [
        'Registos: Topo da pirâmide, dentro da CPU, velocidade em frações de nanossegundos, capacidade na ordem de bytes/kilobytes.',
        'Memória Cache: Memória estática ultrarrápida (SRAM) integrada no chip do processador, dividida em níveis L1 (mais rápida e menor), L2 e L3 (maior e partilhada). Guarda cópias das instruções mais repetidas.',
        'Memória RAM (Random Access Memory): Memória dinâmica principal (DRAM), volátil, leitura e escrita aleatória, onde os programas em execução ficam carregados.',
        'Memória ROM (Read-Only Memory): Não-volátil, apenas de leitura, contém o firmware básico (POST e BIOS/UEFI).',
        'Armazenamento Secundário (SSD/HDD): Base da pirâmide, não-volátil, capacidade de centenas de gigabytes/terabytes, muito mais lenta que a RAM.'
      ],
      practicalExamples: [
        'Ao abrir um vídeo, ele sai do SSD (lento), vai para a RAM (rápido), passa para a Cache L3/L2/L1 e finalmente os frames são descodificados nos Registos da CPU.'
      ],
      comparisonNotes: 'Cache é mais rápida que RAM; RAM é mais rápida que SSD; SSD é mais rápido que HDD mecânico.',
      whatToMemorize: [
        'Ordem decrescente de velocidade: Registos > Cache L1 > Cache L2 > Cache L3 > RAM > SSD > HDD.',
        'RAM e Cache são voláteis; ROM, SSD e HDD são não-voláteis.'
      ]
    },
    {
      subtopicId: '2.3',
      title: '2.3 Armazenamento Secundário: HDD vs SSD',
      whatIs: 'Dispositivos não-voláteis destinados a guardar permanentemente o sistema operativo, aplicações e ficheiros do utilizador.',
      purpose: 'Garantir que os dados permanecem intactos quando o computador é desligado da corrente elétrica.',
      howItWorks: 'O HDD (Hard Disk Drive) utiliza pratos magnéticos giratórios e cabeças mecânicas de leitura/escrita. O SSD (Solid State Drive) utiliza circuitos integrados de memória flash não-volátil (sem partes móveis).',
      keyCharacteristics: [
        'HDD: Mecânico, sensível a choques físicos, velocidades de leitura/escrita típicas de 80 a 180 MB/s, tempo de acesso de 10 a 15 milissegundos, menor custo por terabyte.',
        'SSD: Eletrónico (chips Flash NAND), totalmente silencioso, resistente a quedas, velocidades de 500 MB/s (SATA) até 7.000 MB/s (NVMe PCIe), tempo de acesso inferior a 0,1 milissegundos.'
      ],
      practicalExamples: [
        'Um computador com HDD demora cerca de 45 a 90 segundos a arrancar o Windows; com SSD arranca em cerca de 8 a 15 segundos.'
      ],
      comparisonNotes: 'O SSD não possui agulhas nem discos giratórios, eliminando a fragmentação mecânica e o ruído.',
      whatToMemorize: [
        'SSD utiliza chips de memória Flash (sem peças mecânicas móveis).',
        'SSD consome menos energia e é substancialmente mais rápido que o HDD tradicional.'
      ]
    },
    {
      subtopicId: '2.4',
      title: '2.4 Placa-Mãe (Motherboard), Barramentos e Fonte de Alimentação',
      whatIs: 'A Motherboard é a placa de circuito impresso principal onde todos os componentes se conectam. Os barramentos (Buses) são conjuntos de trilhas elétricas condutoras que transportam sinais digitais entre CPU, memória e periféricos. A Fonte de Alimentação converte a corrente alternada (AC 220V) em corrente contínua estável (DC 12V, 5V, 3.3V).',
      purpose: 'Integrar, comunicar e energizar todos os componentes do sistema.',
      howItWorks: 'A CPU comunica com o exterior através de 3 tipos de barramentos que operam em paralelo.',
      keyCharacteristics: [
        'Barramento de Dados: Bidirecional. Transporta os dados efetivos que estão a ser lidos ou gravados.',
        'Barramento de Endereços: Unidirecional (emitido pela CPU). Especifica a posição física de memória (endereço) onde o dado deve ser lido ou guardado.',
        'Barramento de Controlo: Misto/Bidirecional. Transporta sinais de sincronismo, temporização e comandos de leitura/escrita (Read/Write, Interrupções).',
        'Chipset: Conjunto de circuitos da placa-mãe que gere a comunicação rápida (ponte norte/PCIe direto) e periféricos lentos (ponte sul/SATA/USB).'
      ],
      practicalExamples: [
        'Para ler o valor da célula de memória 0x10FF, a CPU coloca "0x10FF" no Barramento de Endereços, ativa o sinal "READ" no Barramento de Controlo, e a memória responde enviando o conteúdo pelo Barramento de Dados.'
      ],
      comparisonNotes: 'A largura do Barramento de Endereços determina o limite máximo de memória RAM que o computador consegue endereçar (ex: barramento de 32 bits endereça até 4 GB; de 64 bits endereça até 16 Exabytes!).',
      whatToMemorize: [
        'Os 3 barramentos do sistema são: Dados, Endereços e Controlo.',
        'O Barramento de Endereços define a capacidade máxima de endereçamento da memória RAM.'
      ]
    },
    {
      subtopicId: '2.5',
      title: '2.5 O Ciclo Completo de Processamento de Dados',
      whatIs: 'O ciclo de vida contínuo pelo qual a informação flui através do computador: Entrada (Input) -> Processamento -> Armazenamento -> Saída (Output).',
      purpose: 'Transformar dados brutos em resultados úteis para os utilizadores.',
      howItWorks: '1. Entrada: Periféricos capturam dados. 2. Processamento: CPU processa na RAM segundo as instruções. 3. Armazenamento: Resultados são persistidos em disco. 4. Saída: Resultados são exibidos em ecrã ou impressos.',
      keyCharacteristics: [
        'Etapa 1 (Entrada): Digitação de notas de alunos pelo teclado.',
        'Etapa 2 (Processamento): CPU calcula a média aritmética e aplica a regra de aprovação (Nota >= 10).',
        'Etapa 3 (Armazenamento): O software grava a pauta final na base de dados no SSD.',
        'Etapa 4 (Saída): A pauta é exibida no ecrã e enviada para a impressora.'
      ],
      practicalExamples: [
        'Leitura de impressão digital na entrada do concurso (Entrada) -> Validação da biometria no servidor (Processamento) -> Registo da presença (Armazenamento) -> Ecrã verde "Candidato Presente" (Saída).'
      ],
      comparisonNotes: 'Nenhum processamento ocorre diretamente no disco; todos os dados precisam de ser carregados para a memória RAM para que a CPU os possa manipular.',
      whatToMemorize: [
        'A sequência imutável do processamento é: Entrada -> Processamento -> Saída (com suporte de Armazenamento).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Clock (Relógio do Processador)', explanation: 'Sinal de pulso elétrico oscilante (medido em Gigahertz - GHz) que sincroniza e dita o ritmo em que as instruções são executadas na CPU. Um processador de 3.5 GHz realiza 3,5 mil milhões de ciclos de relógio por segundo.' },
    { title: 'Overclocking', explanation: 'Técnica de aumentar manualmente a frequência de clock do processador acima dos valores de fábrica para obter maior desempenho, gerando mais calor e consumo.' },
    { title: 'Gargalo de Von Neumann (Bottleneck)', explanation: 'A limitação de desempenho causada pelo facto de a velocidade de transferência entre a CPU e a memória RAM ser muito inferior à velocidade interna de processamento do chip da CPU.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: HDD (Disco Rígido) vs SSD (Unidade de Estado Sólido)',
      headers: ['Característica', 'HDD (Disco Mecânico)', 'SSD (Estado Sólido)'],
      rows: [
        ['Tecnologia', 'Pratos magnéticos giratórios e agulhas', 'Chips de memória Flash NAND (sem peças móveis)'],
        ['Velocidade de Leitura', '80 a 180 MB/s', '500 MB/s (SATA) a 7.000 MB/s (NVMe)'],
        ['Tempo de Acesso', '10 a 15 milissegundos (ms)', '0,05 a 0,1 milissegundos (ms)'],
        ['Ruído e Vibração', 'Gera ruído e vibrações mecânicas', 'Completamente silencioso'],
        ['Resistência a Quedas', 'Muito frágil (agulha pode riscar o disco)', 'Alta resistência a choques e impactos'],
        ['Consumo Elétrico', 'Mais elevado (motor para girar pratos)', 'Muito baixo (ideal para portáteis)']
      ]
    },
    {
      title: 'Tabela Comparativa: Memórias do Computador',
      headers: ['Tipo de Memória', 'Localização', 'Volatilidade', 'Velocidade Relativa', 'Capacidade Típica'],
      rows: [
        ['Registos', 'Dentro do núcleo da CPU', 'Volátil', 'Máxima (nanossegundos)', 'Bytes / Kilobytes'],
        ['Cache L1/L2/L3', 'No chip do processador', 'Volátil', 'Extremamente alta', '512 KB a 64 MB'],
        ['RAM (Principal)', 'Slots da Motherboard', 'Volátil', 'Alta', '8 GB a 64 GB'],
        ['ROM (BIOS/UEFI)', 'Chip soldado na Motherboard', 'Não-Volátil', 'Média/Baixa', '16 MB a 64 MB'],
        ['SSD / HDD', 'Conectores SATA/M.2/PCIe', 'Não-Volátil', 'Mais lenta que a RAM', '256 GB a 4 TB']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Esquema do Ciclo de Instrução (Fetch, Decode, Execute)',
      content: `Cada instrução executada pela CPU passa rigorosamente por três fases cíclicas:
1. BUSCA (FETCH): A Unidade de Controlo consulta o registo Program Counter (PC) para saber o endereço da próxima instrução na RAM, busca a instrução através do barramento de dados e coloca-a no Instruction Register (IR). O PC é incrementado para apontar para a instrução seguinte.
2. DESCODIFICAÇÃO (DECODE): A Unidade de Controlo descodifica o código de operação (OpCode) contido no IR, identificando que operação deve ser feita (ex: soma, comparação, salto) e quais operandos são necessários.
3. EXECUÇÃO (EXECUTE): A ALU executa o cálculo aritmético/lógico ou a instrução move dados entre registos e memória. O resultado é armazenado no Acumulador ou gravado de volta na memória RAM.`,
      codeOrFormula: 'Ciclo: FETCH (Busca na RAM) -> DECODE (Descodificação pela UC) -> EXECUTE (Cálculo na ALU) -> WRITEBACK (Gravação do resultado)'
    }
  ],
  practicalExamples: [
    {
      title: 'Rastreio do Processamento de uma Operação Aritmética',
      scenario: 'Um programa de folha salarial executa a instrução: SALARIO_TOTAL = SALARIO_BASE + SUBSIDIO (Valores: 100.000 + 25.000).',
      solution: '1. A UC busca a instrução de adição na RAM.\n2. A UC descodifica a instrução e carrega o valor 100.000 no registador R1 e 25.000 no registador R2.\n3. A ALU recebe o comando de SOMA e realiza a adição binária nos seus circuitos somadores.\n4. O resultado (125.000) é colocado no registo de saída e gravado na posição de memória da variável SALARIO_TOTAL.'
    }
  ],
  keyMemorizationPoints: [
    '1. A arquitetura de Von Neumann partilha a mesma memória física para dados e instruções.',
    '2. A CPU é composta por: Unidade de Controlo (UC), Unidade Lógica e Aritmética (ALU) e Registos.',
    '3. A UC coordena e descodifica; a ALU realiza operações matemáticas e lógicas.',
    '4. Os Registos são as memórias mais rápidas e caras do computador.',
    '5. A memória Cache reduz o tempo de acesso da CPU aos dados frequentemente usados da RAM.',
    '6. A memória RAM é volátil (perde dados sem energia); SSD e HDD são não-voláteis.',
    '7. Os 3 barramentos do sistema são: Dados (bidirecional), Endereços (unidirecional) e Controlo (sinais de comando).',
    '8. O SSD utiliza chips de memória Flash sem partes móveis mecânicas, sendo muito mais rápido que o HDD.',
    '9. A Motherboard interliga todos os componentes através de barramentos e chipsets.',
    '10. As fases do ciclo de instrução são: Busca (Fetch), Descodificação (Decode) e Execução (Execute).'
  ],
  summaryBulletPoints: [
    'O processador é o centro de comando e cálculo de qualquer sistema computacional.',
    'A hierarquia de memórias equilibra velocidade versus capacidade versus custo económico.',
    'Os barramentos transmitem eletricamente dados, endereços de memória e sinais de controlo.',
    'Dispositivos de armazenamento secundário garantem a persistência de longo prazo dos dados.'
  ],
  commonMistakes: [
    {
      mistake: 'Dizer que a Unidade de Controlo (UC) faz as operações matemáticas.',
      correction: 'Quem realiza operações aritméticas e lógicas é a ALU (Unidade Lógica e Aritmética); a UC apenas comanda e descodifica as instruções.'
    },
    {
      mistake: 'Achar que a memória RAM é mais rápida do que a memória Cache.',
      correction: 'A memória Cache (L1, L2, L3) é construída em tecnologia SRAM e fica no próprio chip da CPU, sendo muito mais rápida do que a memória RAM (DRAM).'
    },
    {
      mistake: 'Acreditar que o Barramento de Endereços é bidirecional.',
      correction: 'O Barramento de Endereços é UNIDIRECIONAL, pois é emitido unicamente pela CPU para indicar o endereço que deseja aceder na memória ou dispositivo.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Quais são as três componentes funcionais da CPU e que papel desempenha cada uma?',
      answer: 'Unidade de Controlo (UC) - comanda o sistema e descodifica instruções; Unidade Lógica e Aritmética (ALU) - realiza cálculos matemáticos e testes lógicos; Registos - armazenam temporariamente dados e instruções em processamento imediato.'
    },
    {
      question: 'Ordene por velocidade decrescente: Disco Rígido (HDD), Memória RAM, Registos da CPU e Memória Cache.',
      answer: '1. Registos da CPU > 2. Memória Cache > 3. Memória RAM > 4. Disco Rígido (HDD).'
    },
    {
      question: 'Por que razão um SSD é muito mais rápido e resistente do que um HDD mecânico?',
      answer: 'Porque o SSD armazena dados em chips de memória Flash semicondutora sem nenhuma peça móvel ou mecânica, permitindo leitura elétrica quase instantânea e alta resistência a quedas.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-2-1',
      title: 'Exercício 1: Identificação de Componentes no Ciclo de Instrução',
      statement: 'Durante a execução de um programa, qual o registador responsável por guardar o endereço de memória da próxima instrução a ser executada pela CPU?',
      stepByStepSolution: [
        '1. Analisar as funções dos registadores da CPU.',
        '2. O IR (Instruction Register) guarda a instrução corrente.',
        '3. O Acumulador guarda resultados da ALU.',
        '4. O Program Counter (PC) ou Contador de Programa é o registador que armazena especificamente o endereço da PRÓXIMA instrução a ser buscada.'
      ],
      finalAnswer: 'Program Counter (PC) / Contador de Programa',
      pedagogicalTip: 'Em provas da educação de Angola e Portugal, a sigla PC pode aparecer como Program Counter ou Contador de Programa.'
    }
  ],
  keywords: ['Von Neumann', 'CPU', 'ALU', 'Unidade de Controlo', 'Registos', 'Program Counter', 'Memória RAM', 'Memória Cache', 'Memória ROM', 'HDD', 'SSD', 'Barramentos', 'Motherboard', 'Fonte de Alimentação', 'Clock', 'Ciclo de Instrução']
};

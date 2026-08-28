import { StudyMaterial } from '../../types';

export const TOPIC_9_THEORY: StudyMaterial = {
  topicId: 'topico-9',
  title: 'Tópico 9 – Tipos de Computadores',
  overview: 'Classificação dos sistemas computacionais por porte, capacidade de processamento e finalidade: Supercomputadores, Mainframes, Servidores, Estações de Trabalho, Computadores Pessoais e Sistemas Embarcados.',
  introduction: `Os computadores não são todos iguais. Conforme a complexidade dos cálculos, o volume de utilizadores simultâneos e o ambiente de operação, a engenharia informática desenvolveu diferentes categorias de máquinas, que vão desde supercomputadores com milhares de processadores até minúsculos microcontroladores embutidos em eletrodomésticos.

Neste tópico, o candidato compreenderá as especificações, custos relativos, capacidades e cenários de utilização de cada classe de computadores: Supercomputadores, Mainframes (computadores de grande porte), Servidores, Estações de Trabalho (Workstations), Computadores Pessoais (Desktops e Laptops), Dispositivos Móveis (Tablets e Smartphones) e Computadores Embarcados (Sistemas Embutidos / IoT).`,
  learningObjectives: [
    'Classificar os computadores quanto ao tamanho, capacidade de cálculo, custo e número de utilizadores suportados.',
    'Caracterizar Supercomputadores e as suas aplicações em previsão meteorológica, física nuclear e biotecnologia.',
    'Diferenciar Mainframes (focados em transações bancárias e alta disponibilidade) de Supercomputadores (focados em cálculos científicos pesados).',
    'Compreender o papel dos Servidores na disponibilização ininterrupta de recursos e ficheiros em rede.',
    'Identificar as características de Estações de Trabalho (Workstations) para desenho 3D, engenharia e arquitetura.',
    'Comparar Computadores Pessoais (Desktops e Laptops) e Dispositivos Móveis (Tablets e Smartphones).',
    'Reconhecer Computadores Embarcados (Sistemas Embutidos / IoT) em automóveis, semáforos, eletrodomésticos e equipamentos médicos.'
  ],
  subtopics: [
    {
      subtopicId: '9.1',
      title: '9.1 Supercomputadores e Mainframes',
      whatIs: 'Supercomputadores são os computadores mais rápidos e potentes do planeta, medindo a sua velocidade em PetaFLOPS ou ExaFLOPS (operações de ponto flutuante por segundo). Mainframes são computadores de grande porte desenhados para processar milhões de transações simultâneas de dados com tolerância a falhas quase perfeita (disponibilidade 99,999%).',
      purpose: 'Supercomputadores resolvem equações científicas gigantescas; Mainframes sustentam sistemas bancários, companhias aéreas e a administração fiscal governamental.',
      howItWorks: 'Supercomputadores interligam dezenas de milhares de processadores em paralelo com arrefecimento líquido; Mainframes possuem canais massivos de entrada e saída (I/O) redundantes.',
      keyCharacteristics: [
        'Supercomputadores: Custo de dezenas de milhões de dólares, ocupam salas inteiras, altíssimo consumo de energia. Aplicações: Simulação climática e furacões, astrofísica, genoma humano, pesquisa farmacêutica.',
        'Mainframes: Focados em volume e fiabilidade transacional (I/O massivo). Aplicações: Transações de caixas eletrónicos (Multicaixa), reservas de voos internacionais, base de dados do Bilhete de Identidade nacional.'
      ],
      practicalExamples: [
        'O sistema central da EMIS/Multicaixa que processa levantamentos e transferências bancárias em Angola em tempo real baseia-se em tecnologia de Mainframe.'
      ],
      comparisonNotes: 'Supercomputador = cálculo numérico científico puro; Mainframe = gigantesco volume de transações e gestão de dados comerciais simultâneos.',
      whatToMemorize: [
        'Supercomputadores realizam cálculos matemáticos complexos (PetaFLOPS).',
        'Mainframes processam grandes volumes de transações de dados comerciais e bancários.'
      ]
    },
    {
      subtopicId: '9.2',
      title: '9.2 Servidores e Estações de Trabalho (Workstations)',
      whatIs: 'Servidores são computadores dedicados a fornecer serviços, dados ou aplicações a outros computadores clientes através de uma rede. Estações de Trabalho (Workstations) são computadores individuais de altíssimo desempenho com hardware profissional para tarefas pesadas.',
      purpose: 'Centralizar recursos e prestar serviços na rede (Servidores) ou oferecer máxima capacidade de renderização gráfica a profissionais (Workstations).',
      howItWorks: 'Servidores operam 24 horas por dia, 7 dias por semana, com memórias ECC (com correção de erros) e discos RAID espelhados.',
      keyCharacteristics: [
        'Servidores: Podem ser servidores de ficheiros, de impressão, web, de e-mail ou de bases de dados. Geralmente montados em armários de bastidor (Racks).',
        'Workstations: Possuem placas gráficas profissionais (ex: NVIDIA Quadro/RTX Ada), processadores com múltiplos núcleos e dezenas de gigabytes de RAM para edição de vídeo 4K/8K, modelação 3D, cálculos estruturais de engenharia civil e diagnósticos médicos por imagem.'
      ],
      practicalExamples: [
        'O computador da escola onde ficam guardadas todas as pautas de notas e que todos os professores acedem via rede é um Servidor de Ficheiros.'
      ],
      comparisonNotes: 'Um servidor partilha recursos com muitos utilizadores na rede; uma estação de trabalho é usada diretamente por um operador profissional para tarefas intensivas.',
      whatToMemorize: [
        'Servidores operam em regime ininterrupto 24/7 atendendo clientes em rede.',
        'Workstations são voltadas para renderização gráfica, CAD, engenharia e vídeo de alta fidelidade.'
      ]
    },
    {
      subtopicId: '9.3',
      title: '9.3 Computadores Pessoais (Desktops e Laptops) e Dispositivos Móveis',
      whatIs: 'Sistemas computacionais de uso geral concebidos para utilização individual em tarefas quotidianas de escritório, navegação, estudo e entretenimento.',
      purpose: 'Democratizar o acesso à informática para trabalho individual e comunicação móvel.',
      howItWorks: 'Integram ecrã, teclado, processador e baterias recarregáveis em formatos modulares ou compactos.',
      keyCharacteristics: [
        'Desktop (Computador de Mesa): Modular (torre, monitor e periféricos separados), fácil de atualizar peças e fazer manutenção, melhor relação desempenho/preço, necessita de alimentação elétrica contínua da tomada.',
        'Laptop / Notebook (Computador Portátil): Compacto, bateria recarregável interna para autonomia de várias horas, touchpad e ecrã integrados. Menor facilidade de upgrade de peças.',
        'Tablets e Smartphones: Computadores de bolso ultracompactos com ecrã táctil (touchscreen), sistemas operativos móveis (Android, iOS) e conexão móvel contínua (4G/5G/Wi-Fi).'
      ],
      practicalExamples: [
        'O computador com monitor e torre na secretária da direção escolar é um Desktop; o portátil que o professor leva para as reuniões é um Laptop.'
      ],
      comparisonNotes: 'Desktops oferecem maior facilidade de upgrade de peças; Laptops oferecem mobilidade e autonomia de bateria.',
      whatToMemorize: [
        'Desktop = Computador de secretária modular.',
        'Laptop = Portátil com bateria integrada.',
        'Smartphones e Tablets utilizam ecrãs tácteis e arquiteturas SoC de baixo consumo.'
      ]
    },
    {
      subtopicId: '9.4',
      title: '9.4 Computadores Embarcados (Sistemas Embutidos / IoT)',
      whatIs: 'Microcomputadores ou microcontroladores dedicados a executar uma função específica e repetitiva dentro de um dispositivo maior.',
      purpose: 'Automatizar máquinas, sensores, veículos e eletrodomésticos com alta fiabilidade e baixo custo.',
      howItWorks: 'O software (firmware) fica gravado permanentemente em chip ROM e não pode ser alterado pelo utilizador comum.',
      keyCharacteristics: [
        'Recursos limitados: Pouca memória e processador simples, mas com baixíssimo consumo elétrico.',
        'Operação em Tempo Real: Reagem a estímulos de sensores em milissegundos.',
        'Exemplos no quotidiano: Centrais eletrónicas de injeção e travões ABS de automóveis, micro-ondas, máquinas de lavar roupa, televisores Smart TV, semáforos de trânsito inteligentes, aparelhos de ar condicionado, relógios inteligentes e robôs industriais.'
      ],
      practicalExamples: [
        'O chip dentro da máquina de lavar roupa que controla os tempos de lavagem, enxaguamento e centrifugação é um computador embarcado.'
      ],
      comparisonNotes: 'Um computador pessoal executa qualquer programa que o utilizador instale; um computador embarcado executa APENAS a função única para a qual foi programado na fábrica.',
      whatToMemorize: [
        'Sistemas Embarcados realizam uma função dedicada e pré-programada de fábrica.',
        'Estão presentes em automóveis, eletrodomésticos, semáforos e equipamentos médicos.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Tabela de FLOPS (Floating Point Operations Per Second)', explanation: 'Unidade de medida que quantifica a capacidade de processamento de supercomputadores em cálculos matemáticos com números decimais. 1 TeraFLOPS = 1 trilião de operações/s; 1 PetaFLOPS = 1 quadrilião de operações/s; 1 ExaFLOPS = 1 quintilião de operações/s.' },
    { title: 'Internet das Coisas (IoT - Internet of Things)', explanation: 'Interconexão digital de objetos do dia a dia (eletrodomésticos, lâmpadas, câmaras de segurança, veículos) à Internet através de computadores embarcados e sensores.' },
    { title: 'Redundância e Tolerância a Falhas', explanation: 'Princípio de engenharia em que componentes críticos (fontes de energia, discos, placas de rede) existem em duplicado para que o sistema continue a funcionar se um queimar.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Classes de Computadores',
      headers: ['Tipo de Computador', 'Utilizadores Simultâneos', 'Foco Principal', 'Custo Relativo', 'Exemplos Típicos'],
      rows: [
        ['Supercomputador', 'Milhares (via cluster)', 'Velocidade extrema de cálculo científico', 'Extremamente Alto ($10M - $500M)', 'Previsão do tempo, simulação nuclear, genoma'],
        ['Mainframe', 'Milhares a Milhões', 'Processamento massivo de transações e I/O', 'Muito Alto ($500k - $5M)', 'Bancos, companhias aéreas, segurança social'],
        ['Servidor', 'Dezenas a Milhares', 'Disponibilizar serviços e ficheiros em rede', 'Médio a Alto ($2k - $50k)', 'Servidor web, servidor de pautas escolares, e-mail'],
        ['Estação de Trabalho', '1 (Individual)', 'Desempenho gráfico e de engenharia', 'Médio/Alto ($2k - $10k)', 'Projetos CAD, arquitetura, edição de vídeo 4K'],
        ['Computador Pessoal (PC)', '1 (Individual)', 'Tarefas gerais de escritório e estudo', 'Acessível ($300 - $1.500)', 'Desktop de secretária, Laptop/Notebook portátil'],
        ['Computador Embarcado', 'Nenhum direto (autónomo)', 'Função específica dedicada de controlo', 'Muito Baixo ($1 - $100)', 'Semáforos, travões ABS, ar condicionado, Smart TV']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Critérios de Escolha de Equipamento Informático no Setor da Educação',
      content: `Ao estruturar um laboratório ou secretaria escolar, aplicam-se os seguintes princípios:
1. Laboratório de Alunos: Desktops com boa durabilidade física, fácil substituição de teclados e ratos avariados, ou Laptops com armários de carregamento seguro.
2. Secretaria e Direção: Desktops com discos SSD e ligação a servidor central com backups automatizados.
3. Sala de Servidores: Servidor em bastidor (rack) com sistema de alimentação ininterrupta (UPS/No-Break) para garantir a integridade da base de dados dos estudantes.`,
      codeOrFormula: 'Capacidade: Supercomputador > Mainframe > Servidor > Workstation > PC > Dispositivo Móvel > Embarcado'
    }
  ],
  practicalExamples: [
    {
      title: 'Classificação de Cenários de Utilização',
      scenario: 'Identifique o tipo ideal de computador para: (1) O sistema de travagem de emergência de um autocarro escolar; (2) O processamento da previsão de cheias no rio Cubango; (3) A elaboração de projetos arquitetónicos da nova escola provincial.',
      solution: '(1) Sistema de travagem: Computador Embarcado (Sistema Embutido em tempo real).\n(2) Previsão de cheias e simulação hidrológica: Supercomputador.\n(3) Projetos arquitetónicos 3D em software CAD: Estação de Trabalho (Workstation).'
    }
  ],
  keyMemorizationPoints: [
    '1. Supercomputadores são os mais rápidos do mundo para cálculos científicos e meteorologia.',
    '2. Mainframes são computadores de grande porte desenhados para processar milhões de transações comerciais e bancárias.',
    '3. Servidores partilham recursos, dados e aplicações continuamente em rede.',
    '4. Estações de Trabalho (Workstations) são computadores de secretária de alto desempenho para engenharia e computação gráfica.',
    '5. Desktops são modulares e fáceis de atualizar; Laptops integram bateria e mobilidade.',
    '6. Computadores Embarcados executam uma tarefa única dedicada em eletrodomésticos, automóveis e sensores.',
    '7. A velocidade de supercomputadores mede-se em FLOPS (ex: PetaFLOPS, ExaFLOPS).',
    '8. Memória ECC (com correção de erros) é utilizada em servidores e workstations para evitar paragens.',
    '9. A Internet das Coisas (IoT) conecta sistemas embarcados à Internet.',
    '10. Tablets e Smartphones utilizam ecrãs tácteis capacitivos e processadores móveis de baixo consumo.'
  ],
  summaryBulletPoints: [
    'A classificação de computadores atende a critérios de escala, uso e potência.',
    'Sistemas críticos dependem da tolerância a falhas de Mainframes e Servidores.',
    'A proliferação de sistemas embarcados torna a computação invisível e ubíqua no quotidiano.'
  ],
  commonMistakes: [
    {
      mistake: 'Pensar que Supercomputador e Mainframe são sinónimos idênticos.',
      correction: 'Supercomputadores focam-se em velocidade bruta de cálculos matemáticos para ciência; Mainframes focam-se em processar volumes massivos de transações simultâneas de dados (bancos e empresas).'
    },
    {
      mistake: 'Classificar um computador portátil comum como uma Estação de Trabalho (Workstation).',
      correction: 'Uma Workstation possui componentes profissionais específicos (processadores de alta densidade de núcleos, placas gráficas para cálculo de precisão e memória ECC) muito superiores a um portátil comum de escritório.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Onde encontramos computadores embarcados no nosso quotidiano?',
      answer: 'Encontramos em aparelhos como máquinas de lavar roupa, fornos micro-ondas, sistemas de injeção eletrónica e travões ABS de veículos, semáforos inteligentes, relógios digitais e sistemas de alarme.'
    },
    {
      question: 'Qual a principal métrica utilizada para medir a velocidade de um Supercomputador?',
      answer: 'A métrica padrão é o FLOPS (Floating Point Operations Per Second - Operações de Ponto Flutuante por Segundo), habitualmente em PetaFLOPS ou ExaFLOPS.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-9-1',
      title: 'Exercício 1: Identificação de Tipos de Computadores',
      statement: 'Um sistema bancário nacional necessita de processar dezenas de milhões de transações diárias de cartões de débito com disponibilidade ininterrupta (24 horas por dia) e alta tolerância a falhas. Que tipo de computador é o mais indicado?\nA) Computador Embarcado\nB) Mainframe\nC) Estação de Trabalho\nD) Computador Pessoal Desktop',
      stepByStepSolution: [
        '1. Computador embarcado realiza apenas uma função simples em aparelhos.',
        '2. Desktop e Estação de Trabalho são computadores individuais.',
        '3. Mainframes são especificamente desenhados para processamento massivo de transações bancárias com disponibilidade contínua.',
        '4. Resposta correta: Opção B.'
      ],
      finalAnswer: 'Opção B (Mainframe)',
      pedagogicalTip: 'Associe sempre Transações Bancárias Massivas a Mainframe.'
    }
  ],
  keywords: ['Supercomputadores', 'Mainframes', 'Servidores', 'Estações de Trabalho', 'Workstations', 'Computadores Pessoais', 'Desktop', 'Laptop', 'Tablets', 'Smartphones', 'Computadores Embarcados', 'Sistemas Embutidos', 'IoT', 'FLOPS', 'Tolerância a Falhas']
};

export const TOPIC_10_THEORY: StudyMaterial = {
  topicId: 'topico-10',
  title: 'Tópico 10 – Arquitetura Básica do Computador e Ciclo de Instrução',
  overview: 'Aprofundamento dos circuitos da CPU, funcionamento dos registadores especiais (PC, IR, MAR, MBR, AC), barramentos de interconexão e decomposição microscópica do ciclo de instrução.',
  introduction: `Enquanto o Tópico 2 apresenta a visão geral do modelo de Von Neumann, o Tópico 10 disseca o funcionamento interno microscópico dos registadores da CPU e o percurso passo a passo de cada sinal elétrico durante a execução de uma instrução.

Neste tópico, o candidato aprenderá a função exata de cada registo especializado (Program Counter, Instruction Register, Memory Address Register, Memory Buffer Register, Acumulador e Flags de Estado), a sincronização do clock e a interação temporal entre a Unidade de Controlo e a Memória Principal.`,
  learningObjectives: [
    'Compreender o papel dos registadores dedicados da CPU: PC, IR, MAR, MBR e AC.',
    'Descrever detalhadamente as etapas do ciclo de instrução: Busca (Fetch), Descodificação (Decode), Execução (Execute) e Escrita do Resultado (Writeback).',
    'Explicar o fluxo de sinais elétricos pelos barramentos de Dados, Endereços e Controlo durante a leitura de memória.',
    'Diferenciar instruções aritméticas, lógicas, de transferência de dados e de desvio de fluxo (Jumps).',
    'Identificar o impacto dos pulsos de Clock e dos estados de espera (Wait States) no desempenho.'
  ],
  subtopics: [
    {
      subtopicId: '10.1',
      title: '10.1 Os Registadores Especiais da CPU',
      whatIs: 'Células de memória de altíssima velocidade e pequena capacidade situadas no coração do processador para controlar a execução de instruções.',
      purpose: 'Armazenar temporariamente endereços, instruções e dados no ciclo de cálculo imediato.',
      howItWorks: 'Funcionam com circuitos lógicos baseados em flip-flops acionados pelos pulsos de relógio.',
      keyCharacteristics: [
        'PC (Program Counter / Contador de Programa): Registo que guarda SEMPRE o endereço de memória da PRÓXIMA instrução que a CPU vai buscar e executar. É automaticamente incrementado a cada instrução.',
        'IR (Instruction Register / Registo de Instrução): Guarda a instrução que está ATUALMENTE a ser descodificada e executada.',
        'MAR (Memory Address Register / Registo de Endereço de Memória): Guarda o endereço de memória que a CPU pretende aceder (para ler ou escrever), ligado diretamente ao Barramento de Endereços.',
        'MBR / MDR (Memory Buffer Register / Memory Data Register): Guarda o dado ou instrução que acabou de ser lido da memória ou o dado que está pronto para ser gravado, ligado diretamente ao Barramento de Dados.',
        'AC (Acumulador): Registo de uso geral onde a ALU guarda temporariamente os resultados intermediários de operações aritméticas e lógicas.',
        'Flags / Registo de Estado: Bits indicadores que sinalizam condições como resultado zero (Z), resultado negativo (N), overflow/transbordo (V) ou transporte/carry (C).'
      ],
      practicalExamples: [
        'Ao somar 5 + 3: O valor 5 vai para o Acumulador, a ALU soma com o 3, e o Acumulador passa a valer 8. A flag Z (Zero) fica a 0 porque o resultado não é zero.'
      ],
      comparisonNotes: 'PC aponta para a instrução futura; IR contém a instrução presente.',
      whatToMemorize: [
        'PC (Contador de Programa) = Endereço da PRÓXIMA instrução.',
        'IR (Registo de Instrução) = Instrução EM EXECUÇÃO.',
        'MAR liga-se ao barramento de endereços; MBR liga-se ao barramento de dados.'
      ]
    },
    {
      subtopicId: '10.2',
      title: '10.2 O Ciclo de Busca, Descodificação e Execução em Detalhe',
      whatIs: 'A sequência rigorosa e ininterrupta de micro-operações elétricas que o processador realiza para cada linha de código de máquina.',
      purpose: 'Converter o código binário de um programa em ações elétricas concretas.',
      howItWorks: 'O ciclo divide-se em duas fases principais: o Ciclo de Busca (Fetch Cycle) e o Ciclo de Execução (Execution Cycle).',
      keyCharacteristics: [
        '1. Fase de Busca (Fetch):\n   • O conteúdo do PC é copiado para o MAR.\n   • A Unidade de Controlo emite o sinal de LEITURA no Barramento de Controlo.\n   • A memória devolve a instrução através do Barramento de Dados para o MBR.\n   • A instrução passa do MBR para o IR.\n   • O PC é incrementado para apontar para a instrução seguinte.',
        '2. Fase de Descodificação (Decode):\n   • A Unidade de Controlo analisa o OpCode (código de operação) presente no IR e determina quais circuitos internos devem ser ativados.',
        '3. Fase de Execução (Execute):\n   • Se a operação for matemática/lógica, a ALU processa os dados.\n   • Se for gravação, o resultado é enviado para o MBR e depois para a RAM (Writeback).\n   • Se for instrução de Salto (JUMP), o PC é atualizado com o novo endereço de destino.'
      ],
      practicalExamples: [
        'Uma instrução "SE nota < 10 ENTÃO SALTA PARA RECUPERAÇÃO": A ALU compara os valores; se for menor, o endereço da rotina de recuperação é forçado para dentro do registador PC.'
      ],
      comparisonNotes: 'A busca é sempre idêntica para todas as instruções; a execução varia conforme o tipo da instrução.',
      whatToMemorize: [
        'Sequência exata: Busca (Fetch) -> Descodificação (Decode) -> Execução (Execute) -> Gravação (Writeback).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'OpCode e Operando', explanation: 'Uma instrução em linguagem de máquina é composta por duas partes: OpCode (Operation Code - o código que diz o que fazer, ex: SOMAR) e Operando (os endereços ou valores sobre os quais a operação vai atuar).' },
    { title: 'Interrupção de Hardware (IRQ)', explanation: 'Sinal elétrico enviado por um dispositivo periférico (como um clique de rato ou teclado) que força a CPU a interromper temporariamente o programa atual para atender a requisição imediatamente.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela de Registadores Especializados da CPU',
      headers: ['Registo', 'Nome Completo', 'Função Nuclear'],
      rows: [
        ['PC', 'Program Counter (Contador de Programa)', 'Guarda o endereço de memória da PRÓXIMA instrução a buscar'],
        ['IR', 'Instruction Register (Registo de Instrução)', 'Armazena a instrução binária ATUALMENTE em execução'],
        ['MAR', 'Memory Address Register', 'Contém o endereço físico de memória a ser acedido via barramento'],
        ['MBR / MDR', 'Memory Buffer / Data Register', 'Contém os dados ou instruções transferidos de/para a memória'],
        ['AC', 'Accumulator (Acumulador)', 'Armazena operandos e resultados intermediários da ALU'],
        ['Flags', 'Status Register (Registo de Estado)', 'Guarda bits de estado (Zero, Negativo, Overflow, Carry)']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Exemplo Microscópico de Ciclo de Instrução',
      content: `Suponha a instrução: "SOMAR 15" localizada no endereço de memória 100:
1. MAR <- PC (MAR recebe 100).
2. MBR <- Memória[MAR] (A instrução SOMAR 15 é lida da RAM para o MBR).
3. IR <- MBR (A instrução vai para o IR).
4. PC <- PC + 1 (PC passa a valer 101, pronto para a próxima).
5. UC descodifica SOMAR 15: identifica que deve buscar o dado no endereço 15 e enviar para a ALU.
6. ALU soma o valor ao Acumulador e atualiza as Flags de estado.`,
      codeOrFormula: 'MAR <- PC -> MBR <- Memória -> IR <- MBR -> PC <- PC+1'
    }
  ],
  practicalExamples: [
    {
      title: 'Rastreio do Program Counter (PC)',
      scenario: 'Se um programa está a executar a instrução presente no endereço 2048, que valor está contido no registador PC no final da fase de busca?',
      solution: 'Como a instrução no endereço 2048 já foi buscada, o Program Counter é incrementado automaticamente em 1 durante o ciclo de busca, passando a conter o endereço da próxima instrução: 2049.'
    }
  ],
  keyMemorizationPoints: [
    '1. O Program Counter (PC) aponta para a PRÓXIMA instrução a ser buscada.',
    '2. O Instruction Register (IR) guarda a instrução ATUALMENTE a ser descodificada.',
    '3. O MAR liga-se ao barramento de endereços; o MBR liga-se ao barramento de dados.',
    '4. O Acumulador (AC) recebe os resultados de operações aritméticas da ALU.',
    '5. O ciclo de instrução básico compõe-se de: Busca (Fetch), Descodificação (Decode) e Execução (Execute).',
    '6. O OpCode define a operação a ser realizada; os operandos definem os dados envolvidos.',
    '7. O registo de Flags guarda os indicadores de estado (Zero, Sinal, Transporte/Carry e Transbordo/Overflow).'
  ],
  summaryBulletPoints: [
    'A arquitetura interna da CPU orquestra a execução ordenada de micro-operações.',
    'Os registadores especiais atuam como elos de ligação entre o processador e os barramentos.',
    'O ciclo de instrução é o motor perpétuo que anima o funcionamento do software.'
  ],
  commonMistakes: [
    {
      mistake: 'Dizer que o Program Counter (PC) guarda o resultado das operações.',
      correction: 'Quem guarda o resultado das operações é o Acumulador (AC); o PC guarda o endereço da próxima instrução na memória.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a diferença entre a função do registador PC e do registador IR?',
      answer: 'O Program Counter (PC) armazena o endereço da próxima instrução a ser executada, enquanto o Instruction Register (IR) armazena a instrução corrente que está a ser descodificada e executada no momento.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-10-1',
      title: 'Exercício 1: Identificação de Registadores',
      statement: 'Qual registador da CPU estabelece a ligação direta com o Barramento de Endereços durante uma operação de leitura de memória?\nA) Program Counter (PC)\nB) Memory Address Register (MAR)\nC) Memory Buffer Register (MBR)\nD) Acumulador (AC)',
      stepByStepSolution: [
        '1. O Barramento de Endereços transporta coordenadas de memória.',
        '2. O registador especializado que coloca os endereços no barramento é o MAR (Memory Address Register).',
        '3. Resposta correta: Opção B.'
      ],
      finalAnswer: 'Opção B (MAR)',
      pedagogicalTip: 'MAR = Endereços (Address); MBR = Dados (Buffer/Data).'
    }
  ],
  keywords: ['Arquitetura Básica', 'CPU', 'Program Counter', 'PC', 'Instruction Register', 'IR', 'MAR', 'MBR', 'Acumulador', 'Flags', 'Ciclo de Instrução', 'Fetch', 'Decode', 'Execute', 'Writeback', 'OpCode']
};

export const TOPIC_11_THEORY: StudyMaterial = {
  topicId: 'topico-11',
  title: 'Tópico 11 – Microprocessadores',
  overview: 'Evolução e engenharia dos microprocessadores modernos: núcleos (Cores), threads virtuais, frequência de clock (GHz), memórias cache L1, L2 e L3, arquitetura 32 bits vs 64 bits, consumo térmico (TDP) e comparações de desempenho.',
  introduction: `O microprocessador é a concretização física da CPU num único circuito integrado de silício contendo milhares de milhões de transístores microscópicos.

Desde os pioneiros chips de 4 bits (como o Intel 4004 em 1971) até aos modernos processadores multinúcleo de 64 bits com arquiteturas híbridas de alto desempenho e alta eficiência, a evolução dos microprocessadores dita a velocidade de toda a tecnologia moderna.

Neste tópico, o candidato estudará a diferença entre núcleos físicos e threads lógicas (Hyper-Threading / SMT), os níveis de memória Cache (L1, L2, L3), as vantagens incontestáveis da arquitetura de 64 bits sobre a de 32 bits, e as dinâmicas de consumo de energia e dissipação térmica (TDP).`,
  learningObjectives: [
    'Compreender o conceito de microprocessador e a sua evolução tecnológica.',
    'Diferenciar Núcleos Físicos (Cores) de Núcleos Lógicos / Threads (Hyper-Threading / SMT).',
    'Explicar o papel e as características dos três níveis de Memória Cache (L1, L2 e L3).',
    'Comparar detalhadamente a arquitetura de 32 bits (x86) com a de 64 bits (x64), com destaque para o limite de endereçamento de memória RAM.',
    'Compreender os conceitos de Frequência de Relógio (Clock Base e Boost em GHz), IPC (Instruções Por Ciclo) e TDP (Thermal Design Power).',
    'Analisar comparações essenciais de prova: Single-core vs Multi-core, 32-bit vs 64-bit, RAM vs Cache, HDD vs SSD.'
  ],
  subtopics: [
    {
      subtopicId: '11.1',
      title: '11.1 Estrutura Interna, Núcleos (Cores) e Threads',
      whatIs: 'Um Núcleo (Core) é uma unidade de processamento completa e independente gravada no interior do chip do microprocessador, contendo a sua própria ALU, UC e registos. Uma Thread lógica é uma linha de execução virtual gerida pelo hardware.',
      purpose: 'Permitir a execução verdadeiramente paralela e simultânea de múltiplos programas e processos pesados.',
      howItWorks: 'Processadores Multi-core (Dual-core, Quad-core, Octa-core) possuem 2, 4, 8 ou mais núcleos físicos. Tecnologias como Hyper-Threading (Intel) ou SMT (AMD) permitem que 1 núcleo físico execute 2 threads em simultâneo.',
      keyCharacteristics: [
        'Single-core: Apenas 1 núcleo físico. Só pode executar uma instrução por vez (simula multitarefa alternando rapidamente).',
        'Multi-core: Múltiplos núcleos físicos reais no mesmo chip de silício. Executa tarefas em paralelo autêntico.',
        'Núcleos vs Threads: Um processador Octa-Core com Hyper-Threading possui 8 núcleos físicos e 16 threads lógicas vistas pelo sistema operativo.'
      ],
      practicalExamples: [
        'Um computador com processador Quad-core consegue jogar um jogo pesado no núcleo 1 e 2, gravar a transmissão de vídeo no núcleo 3 e fazer a verificação de antivírus no núcleo 4 sem nenhuma lentidão.'
      ],
      comparisonNotes: 'Mais núcleos significam melhor capacidade multitarefa; clock mais alto significa maior velocidade em tarefas individuais que usam apenas 1 núcleo.',
      whatToMemorize: [
        'Multi-core = múltiplos núcleos físicos no mesmo circuito integrado.',
        'Hyper-Threading / SMT duplica o número de threads lógicas por núcleo físico.'
      ]
    },
    {
      subtopicId: '11.2',
      title: '11.2 Frequência de Clock, Cache L1/L2/L3 e TDP',
      whatIs: 'Parâmetros vitais que medem a velocidade e o consumo elétrico do processador.',
      purpose: 'Quantificar o desempenho e dimensionar sistemas de arrefecimento (Coolers e ventoinhas).',
      howItWorks: 'O clock dita a taxa de ciclos elétricos; a cache retém dados imediatos; o TDP dimensiona a dissipação de calor.',
      keyCharacteristics: [
        'Clock (Frequência em GHz): 1 GHz = 1 mil milhões de ciclos de relógio por segundo. Clock Turbo/Boost aumenta dinamicamente a frequência quando uma aplicação exige mais força.',
        'Cache L1 (Nível 1): A mais rápida e menor de todas (dividida em L1 Dados e L1 Instruções). Fica colada ao núcleo (típico: 32 a 64 KB por núcleo).',
        'Cache L2 (Nível 2): Intermediária em velocidade e tamanho (típico: 512 KB a 2 MB por núcleo).',
        'Cache L3 (Nível 3): Maior e ligeiramente mais lenta que a L2, habitualmente partilhada entre todos os núcleos do processador (típico: 8 MB a 64 MB).',
        'TDP (Thermal Design Power): Quantidade máxima de calor gerada pelo processador sob carga máxima de trabalho, medida em Watts (W). Define o tamanho do dissipador e ventilador necessários.'
      ],
      practicalExamples: [
        'Um processador portátil tem TDP de 15W para poupar bateria e não aquecer; um processador de desktop de alta performance tem TDP de 125W e exige um cooler robusto.'
      ],
      comparisonNotes: 'Hierarquia de Cache por velocidade: L1 > L2 > L3. Hierarquia por capacidade: L3 > L2 > L1.',
      whatToMemorize: [
        'Cache L1 é a mais rápida e de menor capacidade; L3 é a maior e partilhada.',
        'TDP mede a potência térmica máxima dissipada em Watts (W).'
      ]
    },
    {
      subtopicId: '11.3',
      title: '11.3 Arquitetura de 32 bits vs Arquitetura de 64 bits',
      whatIs: 'A largura dos registadores internos do processador e a capacidade dos seus barramentos de endereçamento de memória.',
      purpose: 'Determinar a precisão numérica dos cálculos e a quantidade máxima de memória RAM que o computador consegue reconhecer e utilizar.',
      howItWorks: 'Um processador de 32 bits trabalha com palavras binárias de 32 bits (2³² endereços); um de 64 bits trabalha com 64 bits (2⁶⁴ endereços).',
      keyCharacteristics: [
        'Processadores de 32 bits (x86): Consegue endereçar no máximo 2³² Bytes = 4.294.967.296 Bytes = EXATAMENTE 4 GB de memória RAM. Mesmo que instale 16 GB de RAM, o sistema de 32 bits só reconhece cerca de 3,2 a 3,5 GB.',
        'Processadores de 64 bits (x64 / AMD64 / ARM64): Consegue endereçar teoricamente 2⁶⁴ Bytes = 16 Exabytes (16 mil milhões de Gigabytes) de RAM. Permite utilizar 8 GB, 16 GB, 64 GB, 128 GB ou mais sem nenhuma limitação.',
        'Compatibilidade: Sistemas e processadores de 64 bits conseguem executar programas de 32 bits e de 64 bits; sistemas de 32 bits NÃO conseguem executar programas de 64 bits.'
      ],
      practicalExamples: [
        'Uma escola compra computadores modernos com 8 GB de RAM. Se instalar o Windows em versão de 32 bits, o computador desperdiça metade da memória, reconhecendo apenas 3,5 GB. Deve instalar obrigatoriamente a versão de 64 bits para usar os 8 GB.'
      ],
      comparisonNotes: 'O limite crítico inegociável da arquitetura de 32 bits é 4 GB de RAM.',
      whatToMemorize: [
        '32 bits (x86) = Limite máximo de 4 GB de memória RAM.',
        '64 bits (x64) = Suporta até 16 Exabytes de RAM e processa números maiores por ciclo.',
        'Sistemas de 64 bits são retrocompatíveis com programas de 32 bits.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Litografia (Nanómetros - nm)', explanation: 'A escala de fabrico dos transístores no chip (ex: 7 nm, 5 nm, 3 nm). Quanto menor a litografia, mais transístores cabem no mesmo espaço, menor é o consumo de energia e maior o desempenho.' },
    { title: 'Estrangulamento Térmico (Thermal Throttling)', explanation: 'Mecanismo de proteção automática em que o processador reduz imediatamente a sua frequência de clock para evitar queimar quando atinge temperaturas perigosas (geralmente acima de 90°C a 100°C).' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: 32 bits vs 64 bits',
      headers: ['Característica', 'Arquitetura de 32 bits (x86)', 'Arquitetura de 64 bits (x64)'],
      rows: [
        ['Limite Máximo de RAM', '4 GB (aprox. 3,2 a 3,5 GB utilizáveis)', '16 Exabytes (na prática até vários Terabytes)'],
        ['Tamanho dos Registos', '32 bits (4 Bytes)', '64 bits (8 Bytes)'],
        ['Capacidade de Cálculo', 'Menor precisão e velocidade em números grandes', 'Altíssima precisão e velocidade em cálculos pesados'],
        ['Compatibilidade de Software', 'Executa apenas programas de 32 bits', 'Executa programas de 32 bits e de 64 bits']
      ]
    },
    {
      title: 'Tabela Comparativa: Single-Core vs Multi-Core',
      headers: ['Critério', 'Single-Core (1 Núcleo)', 'Multi-Core (2, 4, 8 ou mais Núcleos)'],
      rows: [
        ['Execução Paralela', 'Falsa (alternância rápida de tempo / escalonamento)', 'Real (múltiplas instruções executadas no mesmo instante elétrico)'],
        ['Desempenho Multitarefa', 'Lento quando vários programas pesados abrem', 'Fluido e estável mesmo sob carga pesada'],
        ['Consumo e Eficiência', 'Menor consumo absoluto, mas ineficiente no tempo', 'Melhor desempenho por Watt consumido']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Cálculo Teórico do Limite de Endereçamento de 32 bits',
      content: `Por que o limite de 32 bits é de 4 GB?
• Com 32 bits de endereço, o número total de combinações possíveis é 2³².
• 2³² = 4.294.967.296 combinações (endereços).
• Como cada endereço aponta para 1 Byte na memória principal:
  Total = 4.294.967.296 Bytes.
• Dividindo por 1.024 (para obter KB) = 4.194.304 KB.
• Dividindo por 1.024 (para obter MB) = 4.096 MB.
• Dividindo por 1.024 (para obter GB) = 4 GB exatos!`,
      codeOrFormula: '2^32 Bytes = 4.294.967.296 B ÷ 1024³ = 4 GB'
    }
  ],
  practicalExamples: [
    {
      title: 'Upgrade de Memória e Requisitos de Sistema',
      scenario: 'Um técnico de informática instala 16 GB de memória RAM num computador com processador de 64 bits, mas após ligar a máquina, o sistema operativo Windows só mostra 3,4 GB disponíveis.',
      solution: '1. Causa: Foi instalada a versão de 32 bits do Sistema Operativo Windows, que está limitada a 4 GB (com reserva para hardware).\n2. Solução: Formatar a máquina e instalar a versão de 64 bits do Windows. Todos os 16 GB de RAM passarão a estar 100% disponíveis.'
    }
  ],
  keyMemorizationPoints: [
    '1. Um processador de 32 bits suporta no máximo 4 GB de memória RAM.',
    '2. Processadores de 64 bits conseguem utilizar praticamente qualquer quantidade de RAM atual.',
    '3. Multi-core integra vários núcleos físicos de processamento no mesmo chip de silício.',
    '4. A tecnologia Hyper-Threading/SMT duplica o número de threads lógicas por núcleo físico.',
    '5. Cache L1 é a mais rápida; Cache L3 é a maior e partilhada entre os núcleos.',
    '6. O clock mede-se em Gigahertz (GHz) e dita o número de ciclos por segundo.',
    '7. O TDP (Thermal Design Power) mede o calor máximo dissipado pelo processador em Watts.',
    '8. Thermal Throttling é a redução automática de clock para evitar superaquecimento.',
    '9. Processadores de 64 bits executam aplicações de 32 e 64 bits com total compatibilidade.'
  ],
  summaryBulletPoints: [
    'Microprocessadores modernos apostam em arquitetura multinúcleo e eficiência energética.',
    'A transição para 64 bits superou a barreira histórica dos 4 GB de RAM.',
    'Memórias cache hierarquizadas aceleram o acesso a dados críticos mantendo o fluxo do processador.'
  ],
  commonMistakes: [
    {
      mistake: 'Achar que um processador Octa-Core (8 núcleos) com Hyper-Threading possui 16 núcleos físicos.',
      correction: 'Possui 8 núcleos FÍSICOS reais e 16 threads LÓGICAS virtuais.'
    },
    {
      mistake: 'Acreditar que um sistema operativo de 32 bits consegue usar 16 GB de RAM com programas especiais.',
      correction: 'A limitação de 4 GB do sistema de 32 bits é uma barreira matemática da largura do barramento de endereçamento (2³² Bytes).'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a principal limitação técnica de um sistema computacional baseado em arquitetura de 32 bits?',
      answer: 'A principal limitação é a impossibilidade de endereçar mais do que 4 GB de memória RAM física (2³² bytes = 4 GB).'
    },
    {
      question: 'Qual o papel dos três níveis de memória Cache (L1, L2, L3) num microprocessador?',
      answer: 'Armazenar cópias das instruções e dados frequentemente utilizados pela CPU para reduzir a latência de acesso à memória RAM principal. A Cache L1 é a mais rápida e menor; a L2 é intermediária; e a L3 é a maior e partilhada entre todos os núcleos.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-11-1',
      title: 'Exercício 1: Cálculo de Endereçamento de 32 bits',
      statement: 'Quantos gigabytes de memória RAM podem ser endereçados diretamente por um processador com barramento de endereços de 32 bits?\nA) 2 GB\nB) 4 GB\nC) 8 GB\nD) 16 GB',
      stepByStepSolution: [
        '1. Calcular 2³² = 4.294.967.296 bytes.',
        '2. Converter bytes para GB dividindo por 1024 três vezes: 4.294.967.296 ÷ (1024 × 1024 × 1024) = 4 GB.',
        '3. Resposta correta: Opção B.'
      ],
      finalAnswer: 'Opção B (4 GB)',
      pedagogicalTip: 'Memorize que 2³² bytes = 4 GB. Este valor cai com frequência garantida em concursos públicos.'
    }
  ],
  keywords: ['Microprocessador', 'Núcleos', 'Cores', 'Threads', 'Hyper-Threading', 'SMT', 'Frequência de Clock', 'GHz', 'Cache L1', 'Cache L2', 'Cache L3', '32 bits', '64 bits', 'x86', 'x64', 'TDP', 'Thermal Throttling', 'Litografia']
};

export const TOPIC_12_THEORY: StudyMaterial = {
  topicId: 'topico-12',
  title: 'Tópico 12 – Noções de Algoritmos',
  overview: 'Raciocínio lógico estruturado, representação por Pseudocódigo (Portugol) e Fluxogramas, variáveis, operadores, estruturas de controlo condicional (SE, SE...SENÃO) e estruturas de repetição (PARA, ENQUANTO, REPITA) com testes de mesa progressivos.',
  introduction: `Um algoritmo é a alma lógica de qualquer software. Antes de escrever uma linha em qualquer linguagem de programação, o programador ou técnico de informática deve saber estruturar o raciocínio em passos lógicos, finitos e não ambíguos para resolver um problema.

Neste tópico, que recebe atenção prioritária no edital de Informática do 6.º Grau, o candidato aprenderá a formular algoritmos do nível elementar ao avançado.

Dominaremos as três formas clássicas de representação (Descrição Narrativa, Fluxograma com simbologia padrão ISO e Pseudocódigo/Portugol), a declaração de variáveis e tipos de dados, operadores relacionais e lógicos, estruturas de decisão simples e compostas (**SE, SE...SENÃO, CASO/ESCOLHA**) e laços de repetição (**PARA / REPITA-ATÉ / ENQUANTO-FAÇA**), acompanhados de Testes de Mesa (Dry Run) com rastreio manual de variáveis.`,
  learningObjectives: [
    'Definir o conceito formal de algoritmo e as suas propriedades fundamentais: Finitude, Clareza/Não-Ambiguidade, Entrada, Processamento e Saída.',
    'Dominar a simbologia padrão de Fluxogramas: Terminal (Início/Fim), Processamento/Ação (Retângulo), Decisão/Condição (Losango), Entrada Manual de Dados (Trapézio/Paralelogramo), Exibição/Saída (Ecrã/Documento) e Setas de Fluxo.',
    'Manipular Variáveis, Constantes e Tipos Primitivos de Dados: Inteiro, Real (Decimal), Caractere/Texto (String) e Lógico (Booleano: Verdadeiro/Falso).',
    'Construir e interpretar expressões lógicas com operadores relacionais (=, <>, >, <, >=, <=) e lógicos (E, OU, NÃO).',
    'Dominar Estruturas de Seleção/Decisão: SE ... ENTÃO ... FIM_SE e SE ... ENTÃO ... SENÃO ... FIM_SE.',
    'Dominar Estruturas de Repetição: Laço Contado PARA ... DE ... ATÉ ... FACA, Laço com Teste no Início ENQUANTO ... FACA, e Laço com Teste no Fim REPITA ... ATE_QUE.',
    'Executar com precisão Testes de Mesa (rastreamento de variáveis passo a passo) para prever saídas de algoritmos e detectar erros lógicos.'
  ],
  subtopics: [
    {
      subtopicId: '12.1',
      title: '12.1 Conceito, Propriedades e Formas de Representação de Algoritmos',
      whatIs: 'Um algoritmo é uma sequência finita, ordenada e não ambígua de instruções ou regras lógicas que, quando executadas, conduzem à solução de um determinado problema ou à realização de uma tarefa.',
      purpose: 'Modelar e padronizar o raciocínio lógico antes da codificação em linguagens de programação.',
      howItWorks: 'Recebe dados de entrada (Input), processa-os através de passos matemáticos e lógicos, e gera dados de saída (Output).',
      keyCharacteristics: [
        'Finitude: O algoritmo DEVE obrigatoriamente terminar após um número finito de passos (não pode entrar em loop infinito eterno).',
        'Não-ambiguidade (Clareza): Cada instrução deve ter apenas uma interpretação possível e precisa.',
        'Entrada e Saída: Pode receber zero ou mais dados de entrada e deve produzir pelo menos um resultado de saída útil.',
        'Formas de Representação:\n  1. Descrição Narrativa: Em linguagem natural (ex: receita de culinária, manual de instruções).\n  2. Fluxograma: Representação gráfica através de formas geométricas padronizadas.\n  3. Pseudocódigo (Portugol): Linguagem estruturada próxima do código real de programação mas em português.'
      ],
      practicalExamples: [
        'Algoritmo para calcular a média de duas notas:\n1. Ler Nota1 e Nota2\n2. Media = (Nota1 + Nota2) / 2\n3. Escrever Media\n4. Fim'
      ],
      comparisonNotes: 'Fluxograma é visual e intuitivo; Pseudocódigo é formal, rigoroso e facilita a conversão direta para C, Pascal ou Python.',
      whatToMemorize: [
        'Propriedades fundamentais: Finitude, Não-Ambiguidade, Entrada, Processamento e Saída.',
        'Formas de representação: Narrativa, Fluxograma e Pseudocódigo.'
      ]
    },
    {
      subtopicId: '12.2',
      title: '12.2 Simbologia Padrão de Fluxogramas',
      whatIs: 'Conjunto universal de símbolos gráficos utilizados para representar o fluxo de controlo de um algoritmo.',
      purpose: 'Visualizar graficamente caminhos, decisões e laços lógicos de um programa.',
      howItWorks: 'O fluxo segue a direção das setas conectando os blocos geométricos.',
      keyCharacteristics: [
        '1. Oval / Elipse / Retângulo Arredondado: Representa o INÍCIO ou o FIM do algoritmo.',
        '2. Retângulo: Representa uma operação de PROCESSAMENTO ou cálculo interno (ex: Media <- (N1+N2)/2 ou X <- X + 1).',
        '3. Losango: Representa uma DECISÃO / CONDIÇÃO (ex: Nota >= 10?). Possui obrigatoriamente duas saídas: "Sim / Verdadeiro" e "Não / Falso".',
        '4. Paralelogramo / Trapézio: Representa a ENTRADA MANUAL de dados pelo teclado (ex: Ler Nome, Idade).',
        '5. Símbolo de Ecrã / Documento (com base ondulada): Representa a SAÍDA de dados para o utilizador (ex: Escrever "Aprovado").',
        '6. Setas / Linhas de Fluxo: Indicam a direção e ordem de execução das instruções.'
      ],
      practicalExamples: [
        'Um losango com a pergunta "Idade >= 18?" que sai com seta "Sim" para o bloco "Pode votar" e seta "Não" para o bloco "Não pode votar".'
      ],
      comparisonNotes: 'Retângulo faz contas; Losango faz perguntas e divide o caminho em dois.',
      whatToMemorize: [
        'Losango = Decisão / Condição (tem saídas Sim/Não).',
        'Retângulo = Processamento / Atribuição.',
        'Oval = Início / Fim.',
        'Paralelogramo = Entrada de dados.'
      ]
    },
    {
      subtopicId: '12.3',
      title: '12.3 Variáveis, Constantes, Tipos de Dados e Operadores',
      whatIs: 'Elementos de armazenamento e manipulação de valores na memória.',
      purpose: 'Guardar informações durante a execução do programa e realizar operações lógicas e aritméticas.',
      howItWorks: 'Uma variável é um espaço nomeado na memória RAM cujo valor pode variar ao longo da execução; uma constante mantém o mesmo valor do início ao fim.',
      keyCharacteristics: [
        'Tipos de Dados Primitivos:\n  • Inteiro: Números inteiros sem casas decimais (ex: 5, -12, 0, 2026).\n  • Real: Números com vírgula/ponto flutuante (ex: 14.5, -0.75, 3.14159).\n  • Caractere / Texto (String): Sequência de letras, palavras ou símbolos entre aspas (ex: "Educação", "Menongue").\n  • Lógico (Booleano): Assume apenas dois valores: VERDADEIRO ou FALSO.',
        'Operador de Atribuição (<- ou := ou =): Atribui um valor à variável (ex: X <- 10).',
        'Operadores Relacionais: = (igual), <> ou != (diferente), > (maior), < (menor), >= (maior ou igual), <= (menor ou igual).',
        'Operadores Lógicos: E (conjunção), OU (disjunção), NÃO (negação/inversão).'
      ],
      practicalExamples: [
        'Constante PI <- 3.14159;\nVariável Inteiro: Idade <- 25;\nVariável Real: Salario <- 150000.50;\nVariável Lógico: Aprovado <- VERDADEIRO;'
      ],
      comparisonNotes: 'Uma variável pode ter o seu valor alterado mil vezes durante a execução; uma constante gera erro se o programa tentar alterá-la.',
      whatToMemorize: [
        'Os 4 tipos fundamentais são: Inteiro, Real, Caractere e Lógico.',
        '<- é o operador padrão de atribuição em Pseudocódigo.'
      ]
    },
    {
      subtopicId: '12.4',
      title: '12.4 Estruturas de Controlo Condicional (Decisão)',
      whatIs: 'Comandos que permitem ao algoritmo escolher que bloco de instruções executar com base no resultado verdadeiro ou falso de uma condição lógica.',
      purpose: 'Permitir que o computador tome decisões dinâmicas.',
      howItWorks: 'Avalia a expressão lógica do teste condicional.',
      keyCharacteristics: [
        'Estrutura Condicional Simples:\n  SE (condição) ENTÃO\n    // instruções executadas apenas se for VERDADEIRO\n  FIM_SE',
        'Estrutura Condicional Composta:\n  SE (condição) ENTÃO\n    // instruções executadas se for VERDADEIRO\n  SENÃO\n    // instruções executadas se for FALSO\n  FIM_SE',
        'Estrutura de Seleção Múltipla (CASO / ESCOLHA):\n  ESCOLHA (opcao)\n    CASO 1: Escrever "Matemática"\n    CASO 2: Escrever "Informática"\n    OUTROCASO: Escrever "Opção Inválida"\n  FIM_ESCOLHA'
      ],
      practicalExamples: [
        'SE (media >= 10) ENTÃO\n  Escrever "Aprovado"\nSENÃO\n  Escrever "Reprovado"\nFIM_SE'
      ],
      comparisonNotes: 'No SE...SENÃO apenas um dos dois blocos é executado, NUNCA ambos simultaneamente.',
      whatToMemorize: [
        'SE simples executa se verdadeiro e segue em frente; SE...SENÃO tem caminho alternativo para falso.',
        'Toda estrutura SE deve ser fechada por um FIM_SE.'
      ]
    },
    {
      subtopicId: '12.5',
      title: '12.5 Estruturas de Repetição (Laços / Loops: PARA, ENQUANTO, REPITA)',
      whatIs: 'Comandos que permitem executar um mesmo bloco de instruções várias vezes consecutivas até que uma condição seja satisfeita.',
      purpose: 'Evitar a duplicação desnecessária de código para tarefas repetitivas (somar 100 notas, processar uma lista de candidatos).',
      howItWorks: 'Controlados por uma variável contadora ou por uma condição sentinela.',
      keyCharacteristics: [
        '1. Laço PARA (For - Laço Contado):\n  Usado quando se SABE PREVIAMENTE o número exato de repetições.\n  Sintaxe:\n  PARA i DE 1 ATÉ 10 PASSO 1 FAÇA\n    Escrever i\n  FIM_PARA\n  Executa exatamente 10 vezes.',
        '2. Laço ENQUANTO (While - Teste no Início):\n  Usado quando NÃO se sabe o número de repetições. Testa a condição ANTES de entrar no laço. Se a condição for falsa logo no início, o laço NUNCA é executado (executa de 0 a N vezes).\n  Sintaxe:\n  ENQUANTO (saldo > 0) FAÇA\n    saldo <- saldo - 100\n  FIM_ENQUANTO',
        '3. Laço REPITA... ATÉ QUE (Do...While / Repeat-Until - Teste no Fim):\n  Testa a condição NO FINAL. Garante que o bloco de instruções é executado PELO MENOS UMA VEZ obrigatoriamente antes de testar a condição.\n  Sintaxe:\n  REPITA\n    Ler senha\n  ATÉ QUE (senha = 1234)'
      ],
      practicalExamples: [
        'Calcular a soma dos números de 1 a 5 com o laço PARA:\nsoma <- 0\nPARA i DE 1 ATÉ 5 FAÇA\n  soma <- soma + i\nFIM_PARA\nResultado final de soma: 15 (1+2+3+4+5).'
      ],
      comparisonNotes: 'O laço ENQUANTO pode executar 0 vezes; o laço REPITA executa no mínimo 1 vez.',
      whatToMemorize: [
        'PARA = repetição contada com número pré-determinado de iterações.',
        'ENQUANTO = testa no INÍCIO (pode executar 0 vezes).',
        'REPITA...ATÉ = testa no FIM (executa no mínimo 1 vez).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Teste de Mesa (Dry Run)', explanation: 'Técnica manual de rastreamento no papel onde o estudante anota o valor de cada variável linha a linha do algoritmo para descobrir o resultado final ou encontrar erros lógicos (bugs).' },
    { title: 'Loop Infinito', explanation: 'Erro de programação grave em que a condição de parada do laço de repetição nunca se torna verdadeira/falsa, fazendo o programa executar eternamente e bloquear a máquina.' },
    { title: 'Variável Contadora vs Acumuladora', explanation: 'Contadora: incrementa de valor fixo, normalmente +1 (ex: cont <- cont + 1) para contar ocorrências. Acumuladora: soma valores variáveis (ex: soma <- soma + nota) para calcular totais.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Estruturas de Repetição',
      headers: ['Estrutura', 'Momento do Teste da Condição', 'Execuções Mínimas Garantidas', 'Quando Usar Preferencialmente'],
      rows: [
        ['PARA (For)', 'Controlo automático pelo contador', '0 ou mais (conforme limites)', 'Quando o número de repetições é previamente CONHECIDO'],
        ['ENQUANTO (While)', 'No INÍCIO (antes de entrar no bloco)', '0 (zero) vezes', 'Quando o número de repetições é DESCONHECIDO e pode nem começar'],
        ['REPITA... ATÉ (Do...While)', 'No FIM (depois de executar o bloco)', '1 (pelo menos uma vez garantida)', 'Quando o bloco DEVE ser executado pelo menos uma vez (ex: menus)']
      ]
    },
    {
      title: 'Tabela de Simbologia de Fluxogramas',
      headers: ['Forma Geométrica', 'Significado Padrão ISO', 'Exemplo de Uso'],
      rows: [
        ['Oval / Elipse', 'Terminal de Início e Fim', '[Início], [Fim]'],
        ['Retângulo', 'Processamento / Ação / Cálculo', 'Area <- Base * Altura'],
        ['Losango', 'Decisão / Teste Condicional', 'Nota >= 10? (Sim/Não)'],
        ['Paralelogramo', 'Entrada Manual de Dados', 'Ler Nota1, Nota2'],
        ['Ecrã / Documento Ondulado', 'Exibição / Saída de Dados', 'Escrever "Aprovado"'],
        ['Seta de Linha de Fluxo', 'Sentido e ordem de execução', 'Conecta um bloco ao seguinte']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Guia de Resolução Progressiva de Algoritmos (Níveis 1 a 4)',
      content: `NÍVEL 1: Algoritmo Sequencial Simples
Algoritmo DobroDoNumero
Variáveis
  num, dobro: Inteiro
Início
  Ler num
  dobro <- num * 2
  Escrever dobro
Fim

NÍVEL 2: Algoritmo com Decisão Composta (SE...SENÃO)
Algoritmo SituacaoEscolar
Variáveis
  n1, n2, media: Real
Início
  Ler n1, n2
  media <- (n1 + n2) / 2
  SE (media >= 10.0) ENTÃO
    Escrever "Aprovado"
  SENÃO
    Escrever "Recurso"
  FIM_SE
Fim

NÍVEL 3: Algoritmo com Repetição Contada (PARA)
Algoritmo Tabuada
Variáveis
  n, i, res: Inteiro
Início
  Ler n
  PARA i DE 1 ATÉ 10 FAÇA
    res <- n * i
    Escrever n, " x ", i, " = ", res
  FIM_PARA
Fim

NÍVEL 4: Algoritmo Misto (Repetição com Condição Interna)
Algoritmo ContarPares
Variáveis
  i, contPares: Inteiro
Início
  contPares <- 0
  PARA i DE 1 ATÉ 10 FAÇA
    SE (i MOD 2 = 0) ENTÃO
      contPares <- contPares + 1
    FIM_SE
  FIM_PARA
  Escrever "Total de pares: ", contPares
Fim`,
      codeOrFormula: 'MOD = Resto da divisão inteira (ex: 7 MOD 2 = 1; 8 MOD 2 = 0)'
    }
  ],
  practicalExamples: [
    {
      title: 'Teste de Mesa Completo Passo a Passo',
      scenario: 'Rastrear o seguinte algoritmo e determinar o valor final impresso:\nVariáveis: a, b, i: Inteiro\nInício\n  a <- 2\n  b <- 1\n  PARA i DE 1 ATÉ 3 FAÇA\n    a <- a + b\n    b <- b * 2\n  FIM_PARA\n  Escrever a\nFim',
      solution: 'Tabela do Teste de Mesa:\n• Estado Inicial: a = 2, b = 1\n• Iteração 1 (i = 1):\n  a <- 2 + 1 = 3\n  b <- 1 * 2 = 2\n• Iteração 2 (i = 2):\n  a <- 3 + 2 = 5\n  b <- 2 * 2 = 4\n• Iteração 3 (i = 3):\n  a <- 5 + 4 = 9\n  b <- 4 * 2 = 8\n• Fim do laço. O comando Escrever imprime o valor de a.\nResultado final impresso: 9.'
    }
  ],
  keyMemorizationPoints: [
    '1. Um algoritmo é uma sequência finita, ordenada e clara de passos para resolver um problema.',
    '2. Simbologia: Oval (Início/Fim), Retângulo (Processamento), Losango (Decisão), Paralelogramo (Entrada).',
    '3. Os tipos de dados primitivos são: Inteiro, Real, Caractere e Lógico (Booleano).',
    '4. <- é o operador de atribuição de valor a uma variável.',
    '5. O comando SE...SENÃO escolhe entre dois caminhos exclusivos.',
    '6. O laço PARA é ideal quando se sabe previamente o número de repetições.',
    '7. O laço ENQUANTO testa a condição no início (pode executar zero vezes).',
    '8. O laço REPITA testa a condição no fim (executa no mínimo uma vez).',
    '9. O operador MOD retorna o resto da divisão inteira (ex: 10 MOD 3 = 1).',
    '10. O Teste de Mesa rastreia manualmente as variáveis linha a linha para conferir o resultado.'
  ],
  summaryBulletPoints: [
    'A lógica algorítmica é a fundação de todo o pensamento computacional.',
    'Fluxogramas e Pseudocódigo estruturam problemas complexos em passos simples.',
    'Laços de repetição e decisões condicionais conferem inteligência e automação aos programas.'
  ],
  commonMistakes: [
    {
      mistake: 'Esquecer de incrementar a variável dentro de um laço ENQUANTO, gerando loop infinito.',
      correction: 'No laço ENQUANTO, deve haver sempre uma instrução que altere a variável da condição (ex: cont <- cont + 1), caso contrário a condição nunca mudará e o programa travará em loop infinito.'
    },
    {
      mistake: 'Confundir o operador de comparação (= ou ==) com o operador de atribuição (<-).',
      correction: '<- atribui um novo valor à variável; = compara se dois valores são iguais.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a diferença essencial entre o laço ENQUANTO e o laço REPITA... ATÉ QUE?',
      answer: 'O laço ENQUANTO avalia a condição lógica no INÍCIO, podendo não executar nenhuma vez se a condição for falsa de entrada. O laço REPITA avalia a condição no FIM, garantindo que o bloco de comandos seja executado pelo menos uma vez.'
    },
    {
      question: 'No fluxograma, qual a forma geométrica que representa uma tomada de decisão?',
      answer: 'O Losango, que possui uma entrada e duas saídas alternativas (Verdadeiro/Falso ou Sim/Não).'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-12-1',
      title: 'Exercício 1: Interpretação de Algoritmo com Laço ENQUANTO',
      statement: 'Dado o algoritmo:\ncont <- 1\nsoma <- 0\nENQUANTO (cont <= 4) FAÇA\n  soma <- soma + cont\n  cont <- cont + 1\nFIM_ENQUANTO\nEscrever soma\nQual valor será impresso no final?',
      stepByStepSolution: [
        '1. Início: cont = 1, soma = 0',
        '2. Passo 1 (cont=1 <= 4? Sim):\n   soma = 0 + 1 = 1\n   cont = 1 + 1 = 2',
        '3. Passo 2 (cont=2 <= 4? Sim):\n   soma = 1 + 2 = 3\n   cont = 2 + 1 = 3',
        '4. Passo 3 (cont=3 <= 4? Sim):\n   soma = 3 + 3 = 6\n   cont = 3 + 1 = 4',
        '5. Passo 4 (cont=4 <= 4? Sim):\n   soma = 6 + 4 = 10\n   cont = 4 + 1 = 5',
        '6. Passo 5 (cont=5 <= 4? Não):\n   Sai do laço e imprime soma.',
        '7. Valor final impresso: 10.'
      ],
      finalAnswer: '10',
      pedagogicalTip: 'O algoritmo realizou a soma sequencial dos primeiros 4 números inteiros: 1 + 2 + 3 + 4 = 10.'
    }
  ],
  keywords: ['Algoritmo', 'Pseudocódigo', 'Portugol', 'Fluxograma', 'Losango', 'Retângulo', 'Variável', 'Constante', 'Inteiro', 'Real', 'Caractere', 'Booleano', 'SE ENTÃO SENÃO', 'PARA', 'ENQUANTO', 'REPITA ATÉ', 'Teste de Mesa', 'Loop Infinito', 'Operadores Relacionais', 'Operador MOD']
};

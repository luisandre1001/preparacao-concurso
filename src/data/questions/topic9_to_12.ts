import { Question } from '../../types';

export const TOPIC_9_TO_12_QUESTIONS: Question[] = [
  // TÓPICO 9 – Tipos de Computadores (10+ questões)
  {
    id: 'q-t9-01',
    topicId: 'topico-9',
    subtopic: 'Supercomputadores vs Mainframes',
    question: 'A principal distinção funcional entre um Supercomputador e um Mainframe é que:',
    options: {
      a: 'Supercomputadores são focados em velocidade máxima de cálculo numérico para problemas científicos complexos (medidos em FLOPS), enquanto Mainframes são focados em processamento transacional seguro e massivo de milhões de utilizadores em simultâneo.',
      b: 'Mainframes são utilizados apenas para jogos e entretenimento doméstico.',
      c: 'Supercomputadores só funcionam com pilhas e baterias solares.',
      d: 'Não há diferença técnica; ambos os termos são estritamente sinónimos.'
    },
    correctAnswer: 'a',
    explanation: 'Supercomputadores priorizam cálculo bruto de alta performance para simulações meteorológicas e físicas. Mainframes priorizam volume, alta disponibilidade e integridade em transações de grandes instituições e bancos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['supercomputador', 'mainframe', 'tipos-computadores']
  },
  {
    id: 'q-t9-02',
    topicId: 'topico-9',
    subtopic: 'Sistemas Embarcados (Embedded Systems)',
    question: 'Um microcomputador com processador dedicado e software fixo integrado no interior de um sistema de travagem ABS de um automóvel ou num micro-ondas classifica-se como:',
    options: {
      a: 'Supercomputador',
      b: 'Sistema Embarcado / Embutido (Embedded System)',
      c: 'Estação de Trabalho (Workstation)',
      d: 'Mainframe de rede'
    },
    correctAnswer: 'b',
    explanation: 'Sistemas embarcados são computadores especializados integrados no interior de aparelhos e máquinas para controlar funções específicas em tempo real.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['sistemas-embarcados', 'embedded', 'automacao']
  },
  {
    id: 'q-t9-03',
    topicId: 'topico-9',
    subtopic: 'Estações de Trabalho (Workstations)',
    question: 'Qual categoria de computadores pessoais destaca-se por possuir componentes de alta gama (processadores com múltiplos núcleos, muita RAM com ECC e placas gráficas dedicadas profissionais) para engenharia, renderização 3D e edição de vídeo profissional?',
    options: {
      a: 'Workstations (Estações de Trabalho)',
      b: 'Tablets básicos',
      c: 'Smartphones de entrada',
      d: 'Terminais burros (Dumb terminals)'
    },
    correctAnswer: 'a',
    explanation: 'Workstations são computadores orientados para tarefas profissionais pesadas que exigem poder de computação gráfica e cálculo matemático muito acima de um desktop convencional.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['workstation', 'desempenho', 'computadores']
  },
  {
    id: 'q-t9-04',
    topicId: 'topico-9',
    subtopic: 'Servidores de Rede',
    question: 'Um computador concebido para operar ininterruptamente (24/7), fornecendo serviços como hospedagem de websites, gestão de bases de dados e arquivos para múltiplos clientes numa rede, é um:',
    options: {
      a: 'Laptop ultraportátil',
      b: 'Servidor (Server)',
      c: 'Tablet educacional',
      d: 'Calculadora de bolso'
    },
    correctAnswer: 'b',
    explanation: 'Servidores são equipamentos robustos de hardware e software projetados para disponibilizar recursos e serviços de forma confiável e contínua aos clientes na rede.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['servidores', 'redes', 'datacenter']
  },
  {
    id: 'q-t9-05',
    topicId: 'topico-9',
    subtopic: 'Dispositivos Móveis e Portabilidade',
    question: 'Qual das seguintes opções agrupa computadores portáteis projetados com foco em alta mobilidade e ecrã sensível ao toque como interface primária?',
    options: {
      a: 'Mainframes e Supercomputadores',
      b: 'Tablets e Smartphones',
      c: 'Desktops torre e Servidores rack',
      d: 'Impressoras matriciais e Scanners de mesa'
    },
    correctAnswer: 'b',
    explanation: 'Smartphones e tablets são microcomputadores móveis focados em portabilidade, autonomia de bateria e interface tátil integrada.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['tablets', 'smartphones', 'dispositivos-moveis']
  },
  {
    id: 'q-t9-06',
    topicId: 'topico-9',
    subtopic: 'Aplicações dos Supercomputadores',
    question: 'A capacidade de processamento de cálculo científico dos Supercomputadores modernos é comumente quantificada em:',
    options: {
      a: 'Páginas por minuto (PPM)',
      b: 'FLOPS (Floating Point Operations Per Second)',
      c: 'DPI (Dots Per Inch)',
      d: 'Amperes por hora'
    },
    correctAnswer: 'b',
    explanation: 'FLOPS (operações de ponto flutuante por segundo) é a métrica padrão para avaliar o desempenho científico de supercomputadores (ex: PetaFLOPS, ExaFLOPS).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['flops', 'supercomputadores', 'metricas']
  },
  {
    id: 'q-t9-07',
    topicId: 'topico-9',
    subtopic: 'Desktops vs Laptops',
    question: 'Em relação aos computadores pessoais de mesa (Desktops) em comparação aos computadores portáteis (Laptops), é uma vantagem típica do Desktop:',
    options: {
      a: 'Facilidade de transporte numa mochila.',
      b: 'Maior facilidade e flexibilidade para substituição, upgrade e manutenção de componentes internos a um custo geralmente mais acessível.',
      c: 'Possuir bateria interna integrada.',
      d: 'Funcionar sem qualquer ligação à tomada elétrica.'
    },
    correctAnswer: 'b',
    explanation: 'Desktops utilizam gabinetes modulares e componentes padronizados de fácil substituição e refrigeração, facilitando atualizações de hardware.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['desktop', 'laptop', 'hardware']
  },
  {
    id: 'q-t9-08',
    topicId: 'topico-9',
    subtopic: 'Características dos Mainframes',
    question: 'Por que grandes redes bancárias e companhias aéreas continuam a utilizar Mainframes?',
    options: {
      a: 'Porque consomem menos energia que um smartphone.',
      b: 'Pela sua altíssima confiabilidade (RAS - Reliability, Availability, Serviceability) e capacidade massiva de processar milhões de transações simultâneas com tolerância a falhas.',
      c: 'Porque não precisam de ligação à rede de computadores.',
      d: 'Porque utilizam o sistema operativo Windows 95.'
    },
    correctAnswer: 'b',
    explanation: 'Mainframes são líderes em confiabilidade e processamento concorrente transacional seguro, operando anos a fio sem reinicializações.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['mainframes', 'bancos', 'confiabilidade']
  },
  {
    id: 'q-t9-09',
    topicId: 'topico-9',
    subtopic: 'Microcontroladores vs Microprocessadores',
    question: 'Em muitos sistemas embarcados, o chip que integra CPU, memória RAM, memória ROM e portas de E/S num único circuito integrado compacto é chamado de:',
    options: {
      a: 'Microcontrolador (SoC / Microcontroller)',
      b: 'Placa-mãe ATX',
      c: 'Fonte de alimentação redundante',
      d: 'Disco rígido mecânico'
    },
    correctAnswer: 'a',
    explanation: 'Um microcontrolador inclui todos os elementos de um pequeno computador num único chip de silício, ideal para controlar eletrodomésticos e veículos.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['microcontrolador', 'sistemas-embarcados']
  },
  {
    id: 'q-t9-10',
    topicId: 'topico-9',
    subtopic: 'Classificação Geral',
    question: 'Assinale a alternativa que apresenta a ordem CORRETA de porte e poder bruto de cálculo, do MAIOR para o MENOR:',
    options: {
      a: 'Supercomputador > Servidor Corporativo > Computador Pessoal (PC) > Smartphone',
      b: 'Smartphone > Computador Pessoal > Servidor > Supercomputador',
      c: 'PC Desktop > Supercomputador > Smartphone > Servidor',
      d: 'Tablet > Mainframe > PC > Supercomputador'
    },
    correctAnswer: 'a',
    explanation: 'A hierarquia decrescente de capacidade e escala física vai do Supercomputador, passando por Servidores/Mainframes, PCs de mesa e termina nos dispositivos móveis.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['escala', 'classificacao', 'poder-computacional']
  },

  // TÓPICO 10 – Arquitetura Básica (10+ questões)
  {
    id: 'q-t10-01',
    topicId: 'topico-10',
    subtopic: 'Interconexão de Componentes',
    question: 'Na arquitetura básica de computadores, a comunicação entre a CPU, a Memória Principal e os controladores de E/S é realizada através do:',
    options: {
      a: 'Sistema de Barramentos (Data, Address and Control Buses)',
      b: 'Cabo de vídeo HDMI',
      c: 'Ficheiro de paginação do disco',
      d: 'Rato sem fios'
    },
    correctAnswer: 'a',
    explanation: 'O barramento do sistema (System Bus) é o conjunto de vias elétricas compartilhadas que permite a interligação de dados, endereços e comandos entre todos os módulos do computador.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['arquitetura-basica', 'barramentos', 'comunicacao']
  },
  {
    id: 'q-t10-02',
    topicId: 'topico-10',
    subtopic: 'O Gargalo de Von Neumann',
    question: 'O fenómeno conhecido na literatura de arquitetura como "Gargalo de Von Neumann" (Von Neumann Bottleneck) refere-se a:',
    options: {
      a: 'A limitação de desempenho decorrente do facto de a taxa de transferência do barramento entre a CPU e a Memória Principal ser substancialmente mais lenta do que a velocidade interna de processamento da CPU.',
      b: 'O superaquecimento da fonte de alimentação.',
      c: 'A impossibilidade de ligar um teclado ao computador.',
      d: 'A falta de espaço físico para instalar o sistema operativo.'
    },
    correctAnswer: 'a',
    explanation: 'O gargalo de Von Neumann ocorre pela restrição de vazão no canal entre CPU e RAM, fazendo com que a CPU frequentemente tenha de aguardar pela chegada dos dados.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['gargalo-von-neumann', 'arquitetura', 'desempenho']
  },
  {
    id: 'q-t10-03',
    topicId: 'topico-10',
    subtopic: 'Relação CPU - Memória RAM',
    question: 'Quando a CPU precisa ler uma palavra na memória RAM, qual é a sequência correta de eventos nos barramentos?',
    options: {
      a: 'A CPU coloca o endereço desejado no Barramento de Endereços, ativa o sinal de Leitura no Barramento de Controlo e recebe os dados solicitados pelo Barramento de Dados.',
      b: 'A CPU envia os dados pelo cabo de rede e aguarda a impressão.',
      c: 'A memória RAM apaga o seu conteúdo e reinicia.',
      d: 'A CPU escreve os dados no barramento de endereços e lê pelo barramento de controlo.'
    },
    correctAnswer: 'a',
    explanation: 'Para ler: 1. Endereço é colocado no Address Bus; 2. Sinal READ é emitido no Control Bus; 3. A célula de RAM responde colocando o conteúdo no Data Bus para a CPU capturar.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['leitura-memoria', 'barramentos', 'fluxo']
  },
  {
    id: 'q-t10-04',
    topicId: 'topico-10',
    subtopic: 'Memória Cache como Solução Arquitetural',
    question: 'Para mitigar o desfasamento de velocidade entre a CPU ultra-rápida e a memória RAM lenta, os arquitetos de computadores introduziram na arquitetura:',
    options: {
      a: 'Memórias Cache rápidas (SRAM) entre os núcleos da CPU e a memória principal.',
      b: 'Discos rígidos mecânicos maiores.',
      c: 'Cabos de alimentação mais grossos.',
      d: 'Teclados mecânicos iluminados.'
    },
    correctAnswer: 'a',
    explanation: 'A Memória Cache (L1, L2, L3) armazena cópias das instruções e dados mais frequentemente acedidos com tempo de resposta quase instantâneo, reduzindo o tempo ocioso da CPU.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cache', 'sram', 'arquitetura', 'velocidade']
  },
  {
    id: 'q-t10-05',
    topicId: 'topico-10',
    subtopic: 'Ciclo de Execução e Barramento de Controlo',
    question: 'Os sinais de sincronização do Clock, sinais de interrupção e comandos de Leitura/Escrita trafegam através de qual barramento?',
    options: {
      a: 'Barramento de Controlo',
      b: 'Barramento de Dados',
      c: 'Barramento de Endereços',
      d: 'Barramento de Áudio'
    },
    correctAnswer: 'a',
    explanation: 'O Barramento de Controlo transmite sinais de temporização, confirmação, interrupções e indicação de leitura (READ) ou escrita (WRITE).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['barramento-controlo', 'sinais', 'clock']
  },
  {
    id: 'q-t10-06',
    topicId: 'topico-10',
    subtopic: 'Largura do Barramento de Endereços',
    question: 'Se um processador possui um barramento de endereços de 32 bits, qual é a quantidade máxima teórica de posições de memória de 1 Byte que ele consegue endereçar diretamente?',
    options: {
      a: '4 Gigabytes (2³² bytes = 4.294.967.296 bytes)',
      b: '32 Megabytes',
      c: '64 Kilobytes',
      d: '1 Terabyte'
    },
    correctAnswer: 'a',
    explanation: 'Com 32 bits no barramento de endereços, existem 2³² combinações possíveis = 4.294.967.296 endereços = 4 GB de memória RAM diretamente endereçável.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['enderecamento', '32bits', '4gb', 'memoria']
  },
  {
    id: 'q-t10-07',
    topicId: 'topico-10',
    subtopic: 'Diagrama Estrutural do Computador',
    question: 'No diagrama estrutural de um computador clássico, os dispositivos de Entrada/Saída comunicam com o processador e com a memória através de:',
    options: {
      a: 'Controladores / Módulos de Interface de E/S (I/O Controllers)',
      b: 'Cabos de alimentação 220V diretos',
      c: 'Formatadores de texto',
      d: 'Compiladores de software'
    },
    correctAnswer: 'a',
    explanation: 'Módulos e controladores de interface de E/S gerem o fluxo de dados e convertem os formatos de comunicação entre os periféricos externos e o barramento do sistema.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['controladores-io', 'perifericos', 'arquitetura']
  },
  {
    id: 'q-t10-08',
    topicId: 'topico-10',
    subtopic: 'Interrupções de Hardware',
    question: 'O mecanismo pelo qual um dispositivo periférico (como o teclado ou a placa de rede) avisa a CPU de que necessita de atenção imediata é chamado de:',
    options: {
      a: 'Interrupção (Interrupt)',
      b: 'Formatação condicional',
      c: 'Compilação de código',
      d: 'Overclock'
    },
    correctAnswer: 'a',
    explanation: 'Uma Interrupção suspende temporariamente a rotina atual da CPU para que esta execute o tratador da interrupção (ISR) do periférico.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['interrupcoes', 'cpu', 'perifericos']
  },
  {
    id: 'q-t10-09',
    topicId: 'topico-10',
    subtopic: 'Princípio da Localidade',
    question: 'A eficácia da memória Cache baseia-se fundamentalmente em dois princípios da ciência da computação conhecidos como:',
    options: {
      a: 'Localidade Temporal (dados acedidos recentemente tendem a ser acedidos novamente) e Localidade Espacial (dados em endereços vizinhos tendem a ser acedidos em seguida).',
      b: 'Gravidade e Magnetismo.',
      c: 'Compressão e Encriptação de ficheiros.',
      d: 'Digitalização e Impressão.'
    },
    correctAnswer: 'a',
    explanation: 'A localidade temporal e a localidade espacial explicam por que pequenas memórias cache conseguem satisfazer a grande maioria das requisições de memória com sucesso (Cache Hit).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['localidade', 'cache', 'arquitetura']
  },
  {
    id: 'q-t10-10',
    topicId: 'topico-10',
    subtopic: 'Acumulador (ACC)',
    question: 'Em muitas arquiteturas de computadores simples, o registo interno que armazena os resultados imediatos das operações executadas pela ALU é o:',
    options: {
      a: 'Acumulador (ACC)',
      b: 'Contador de Programa (PC)',
      c: 'Registo de Instrução (IR)',
      d: 'Ponteiro de Pilha (SP)'
    },
    correctAnswer: 'a',
    explanation: 'O registo Acumulador recebe e retém os resultados gerados pela Unidade Lógica e Aritmética antes de serem transferidos para outros registos ou para a RAM.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['acumulador', 'alu', 'registos']
  },

  // TÓPICO 11 – Estrutura e Características dos Microprocessadores (10+ questões)
  {
    id: 'q-t11-01',
    topicId: 'topico-11',
    subtopic: 'Núcleos de Processamento (Multi-Core)',
    question: 'Um microprocessador classificado como "Quad-Core" possui:',
    options: {
      a: 'Quatro placas-mãe instaladas em paralelo.',
      b: 'Quatro núcleos físicos de processamento completos integrados no mesmo chip de silício, permitindo a execução paralela de tarefas.',
      c: 'Quatro monitores de vídeo acoplados.',
      d: 'Apenas quatro kilobytes de memória cache.'
    },
    correctAnswer: 'b',
    explanation: 'Processadores Multi-Core integram múltiplos núcleos de processamento independentes no mesmo encapsulamento (Dual=2, Quad=4, Hexa=6, Octa=8).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['multi-core', 'quad-core', 'processadores']
  },
  {
    id: 'q-t11-02',
    topicId: 'topico-11',
    subtopic: 'Frequência de Clock (GHz)',
    question: 'A especificação de um processador que indica "Frequência de 3.5 GHz" significa tecnicamente que:',
    options: {
      a: 'O processador armazena 3.5 gigabytes de ficheiros.',
      b: 'O gerador de relógio do processador executa aproximadamente 3,5 biliões (mil milhões) de ciclos de pulso por segundo.',
      c: 'O processador necessita de 3.5 litros de água para arrefecer.',
      d: 'A sua ligação à internet atinge 3.5 gigabits por segundo.'
    },
    correctAnswer: 'b',
    explanation: '1 Hertz (Hz) = 1 ciclo por segundo; 1 Gigahertz (GHz) = 10⁹ = 1 bilhão de ciclos por segundo. 3.5 GHz = 3.5 bilhões de ciclos/segundo.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['clock', 'ghz', 'frequencia', 'cpu']
  },
  {
    id: 'q-t11-03',
    topicId: 'topico-11',
    subtopic: 'Hierarquia de Cache L1, L2 e L3',
    question: 'Em relação à hierarquia de memória cache dos microprocessadores modernos, qual nível de cache é o MAIS RÁPIDO, porém com a MENOR capacidade de armazenamento?',
    options: {
      a: 'Cache L1 (Level 1)',
      b: 'Cache L2 (Level 2)',
      c: 'Cache L3 (Level 3)',
      d: 'Memória RAM DDR5'
    },
    correctAnswer: 'a',
    explanation: 'A Cache L1 é integrada diretamente no núcleo de execução com a menor latência possível (poucos ciclos de clock), sendo a mais rápida e de menor capacidade.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cache-l1', 'l2', 'l3', 'hierarquia-cache']
  },
  {
    id: 'q-t11-04',
    topicId: 'topico-11',
    subtopic: 'Arquiteturas de 32 bits vs 64 bits',
    question: 'Qual é uma das vantagens técnicas determinantes da arquitetura de 64 bits (x86-64) em comparação à arquitetura legada de 32 bits (x86)?',
    options: {
      a: 'A capacidade de endereçar diretamente muito mais do que o limite histórico de 4 Gigabytes (GB) de memória RAM, além de processar inteiros de 64 bits num único ciclo.',
      b: 'Eliminar completamente o consumo de energia elétrica.',
      c: 'Não necessitar de sistema operativo para funcionar.',
      d: 'Impedir a instalação de softwares antivírus.'
    },
    correctAnswer: 'a',
    explanation: 'Sistemas de 32 bits limitam o endereçamento físico a 2³² bytes = 4 GB. A arquitetura de 64 bits suporta teoricamente até 16 Exabytes de RAM e opera com registadores maiores.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['32bits', '64bits', 'x64', 'arquitetura-cpu']
  },
  {
    id: 'q-t11-05',
    topicId: 'topico-11',
    subtopic: 'TDP e Dissipação Térmica',
    question: 'A sigla TDP (Thermal Design Power) nas especificações de um processador indica:',
    options: {
      a: 'A quantidade máxima de calor (em Watts) que o processador dissipa sob carga de trabalho e que o sistema de arrefecimento (Cooler) precisa ser capaz de dissipar.',
      b: 'O total de discos rígidos suportados.',
      c: 'A velocidade máxima de download em redes 4G.',
      d: 'O número de caracteres por linha no Word.'
    },
    correctAnswer: 'a',
    explanation: 'O TDP medido em Watts define a potência térmica gerada pela CPU que o dissipador e ventoinha devem arrefecer para manter temperaturas operacionais seguras.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['tdp', 'temperatura', 'consumo', 'arrefecimento']
  },
  {
    id: 'q-t11-06',
    topicId: 'topico-11',
    subtopic: 'Cache L3 Partilhada',
    question: 'Num processador multi-core, a memória Cache L3 caracteriza-se geralmente por:',
    options: {
      a: 'Ser partilhada dinamicamente entre todos os núcleos de processamento do chip.',
      b: 'Estar localizada fora do computador, num servidor na nuvem.',
      c: 'Funcionar apenas quando o computador está desligado.',
      d: 'Ser mais lenta do que o disco rígido mecânico.'
    },
    correctAnswer: 'a',
    explanation: 'Diferente da L1 (exclusiva de cada núcleo), a Cache L3 é tipicamente um pool de memória de maior capacidade partilhado por todos os núcleos da CPU.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cache-l3', 'multi-core', 'cpu']
  },
  {
    id: 'q-t11-07',
    topicId: 'topico-11',
    subtopic: 'Overclocking',
    question: 'A prática técnica de configurar o microprocessador para operar a uma frequência de clock superior à especificada pelo fabricante denomina-se:',
    options: {
      a: 'Overclocking',
      b: 'Underclocking',
      c: 'Defragmentação',
      d: 'Formatação'
    },
    correctAnswer: 'a',
    explanation: 'Overclocking aumenta a velocidade de operação acima do padrão de fábrica para obter mais desempenho, exigindo maior arrefecimento e consumo de energia.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['overclocking', 'clock', 'desempenho']
  },
  {
    id: 'q-t11-08',
    topicId: 'topico-11',
    subtopic: 'Conjuntos de Instruções (CISC vs RISC)',
    question: 'Em relação às arquiteturas de conjunto de instruções de microprocessadores, a arquitetura RISC (Reduced Instruction Set Computer) caracteriza-se por:',
    options: {
      a: 'Possuir um conjunto reduzido de instruções simples e otimizadas que executam na sua maioria num único ciclo de clock.',
      b: 'Possuir centenas de instruções complexas com múltiplos ciclos de clock.',
      c: 'Não possuir unidade lógica e aritmética.',
      d: 'Ser exclusiva para computadores de 16 bits.'
    },
    correctAnswer: 'a',
    explanation: 'RISC foca em instruções simples de formato fixo e execução rápida (ex: arquitetura ARM usada em smartphones), enquanto CISC (ex: x86) suporta instruções complexas.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['risc', 'cisc', 'instrucoes', 'cpu']
  },
  {
    id: 'q-t11-09',
    topicId: 'topico-11',
    subtopic: 'Hyper-Threading / SMT',
    question: 'A tecnologia de multithreading simultâneo (como Hyper-Threading da Intel ou SMT da AMD) permite:',
    options: {
      a: 'Que um único núcleo físico de processamento atue como dois núcleos lógicos (threads) perante o sistema operativo, aproveitando melhor os recursos ociosos.',
      b: 'Ligar dois cabos de força na tomada.',
      c: 'Duplicar a capacidade física do disco rígido.',
      d: 'Imprimir duas páginas ao mesmo tempo numa impressora.'
    },
    correctAnswer: 'a',
    explanation: 'SMT / Hyper-Threading duplica o estado arquitetural (registos) para permitir que um único núcleo físico processe duas threads concorrentes.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['hyper-threading', 'smt', 'threads', 'processadores']
  },
  {
    id: 'q-t11-10',
    topicId: 'topico-11',
    subtopic: 'Registos de Dados e Endereços na CPU',
    question: 'Os registadores internos de um processador de 64 bits possuem um tamanho nativo de:',
    options: {
      a: '64 bits (8 Bytes)',
      b: '32 bits (4 Bytes)',
      c: '128 bits',
      d: '8 bits'
    },
    correctAnswer: 'a',
    explanation: 'Num processador de 64 bits, os registadores de uso geral possuem 64 bits de largura (8 bytes), podendo manipular dados deste tamanho numa única instrução.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['registadores', '64bits', 'largura-palavra']
  },

  // TÓPICO 12 – Noções de Algoritmos (15 questões)
  {
    id: 'q-t12-01',
    topicId: 'topico-12',
    subtopic: 'Simbologia de Fluxogramas: Decisão',
    question: 'Na elaboração padronizada de fluxogramas (Norma ISO), qual figura geométrica representa uma Tomada de Decisão condicional (com caminhos de saída "Sim" e "Não")?',
    options: {
      a: 'Retângulo',
      b: 'Losango',
      c: 'Círculo / Oval',
      d: 'Paralelogramo'
    },
    correctAnswer: 'b',
    explanation: 'O Losango é o símbolo padrão universal de Decisão em fluxogramas, contendo uma pergunta lógica e duas ou mais linhas de fluxo de saída (ex: Verdadeiro/Falso).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['fluxogramas', 'losango', 'decisao', 'algoritmos']
  },
  {
    id: 'q-t12-02',
    topicId: 'topico-12',
    subtopic: 'Simbologia de Fluxogramas: Início/Fim e Processamento',
    question: 'Num fluxograma, o Retângulo comum e a figura Oval (ou retângulo com cantos arredondados) representam, respetivamente:',
    options: {
      a: 'Processamento/Cálculo interno e Início/Fim do fluxo.',
      b: 'Tomada de decisão e Leitura de dados.',
      c: 'Impressão em papel e Envio de e-mail.',
      d: 'Parada de emergência e Cabo de rede.'
    },
    correctAnswer: 'a',
    explanation: 'Oval (ou terminador) indica os pontos de Início e Término do algoritmo. O Retângulo representa operações de processamento, cálculos ou atribuições de variáveis.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['fluxogramas', 'retangulo', 'terminador', 'simbologia']
  },
  {
    id: 'q-t12-03',
    topicId: 'topico-12',
    subtopic: 'Rastreamento de Laço Para (FOR)',
    question: 'Considere o seguinte algoritmo em pseudocódigo:\n\nsoma <- 0\nPARA k DE 1 ATE 4 FACA\n  soma <- soma + (k * 2)\nFIM_PARA\nESCREVA(soma)\n\nQual valor será impresso no ecrã?',
    options: {
      a: '10',
      b: '20',
      c: '16',
      d: '8'
    },
    correctAnswer: 'b',
    explanation: 'Rastreio do laço:\n- k=1: soma = 0 + (1*2) = 2\n- k=2: soma = 2 + (2*2) = 2 + 4 = 6\n- k=3: soma = 6 + (3*2) = 6 + 6 = 12\n- k=4: soma = 12 + (4*2) = 12 + 8 = 20\nValor final impresso = 20.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['pseudocodigo', 'rastreamento', 'laco-para', 'teste-mesa']
  },
  {
    id: 'q-t12-04',
    topicId: 'topico-12',
    subtopic: 'Rastreamento de Laço Enquanto (WHILE)',
    question: 'Analise o seguinte trecho de algoritmo:\n\nvalor <- 1\nENQUANTO (valor < 10) FACA\n  valor <- valor * 2\nFIM_ENQUANTO\nESCREVA(valor)\n\nQual será o valor final impresso da variável "valor"?',
    options: {
      a: '8',
      b: '16',
      c: '10',
      d: '12'
    },
    correctAnswer: 'b',
    explanation: 'Rastreio:\n- Início: valor = 1 (1 < 10? Sim) → valor = 1 * 2 = 2\n- 2 < 10? Sim → valor = 2 * 2 = 4\n- 4 < 10? Sim → valor = 4 * 2 = 8\n- 8 < 10? Sim → valor = 8 * 2 = 16\n- 16 < 10? Não (sai do laço).\nValor final impresso = 16.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['enquanto', 'pseudocodigo', 'rastreio', 'logica']
  },
  {
    id: 'q-t12-05',
    topicId: 'topico-12',
    subtopic: 'Propriedades de um Algoritmo',
    question: 'São características essenciais e obrigatórias de qualquer algoritmo bem construído:',
    options: {
      a: 'Finitude (deve sempre parar após um número finito de passos) e Clareza/Não Ambiguidade em cada instrução.',
      b: 'Execução infinita sem possibilidade de término.',
      c: 'Estar obrigatoriamente compilado em linguagem C.',
      d: 'Conter pelo menos 1000 linhas de texto.'
    },
    correctAnswer: 'a',
    explanation: 'Todo algoritmo válido precisa satisfazer a finitude (sempre encerrar), definição precisa (sem ambiguidades) e produzir saídas úteis a partir das entradas.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['algoritmos', 'finitude', 'conceito']
  },
  {
    id: 'q-t12-06',
    topicId: 'topico-12',
    subtopic: 'Estruturas Condicionais Aninhadas',
    question: 'Dado o algoritmo:\n\nidade <- 17\nSE (idade >= 18) ENTAO\n  status <- "Maior de Idade"\nSENAO\n  status <- "Menor de Idade"\nFIM_SE\n\nQual valor será atribuído à variável "status"?',
    options: {
      a: 'Maior de Idade',
      b: 'Menor de Idade',
      c: '17',
      d: 'Nulo'
    },
    correctAnswer: 'b',
    explanation: 'Como 17 >= 18 é FALSO, o fluxo é desviado para o bloco SENAO, atribuindo "Menor de Idade" à variável status.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['se-senao', 'pseudocodigo', 'condicional']
  },
  {
    id: 'q-t12-07',
    topicId: 'topico-12',
    subtopic: 'Operadores Relacionais e Lógicos em Algoritmos',
    question: 'Qual será o resultado da expressão lógica: (5 > 2) E (10 < 3)?',
    options: {
      a: 'Verdadeiro',
      b: 'Falso',
      c: '15',
      d: 'Indeterminado'
    },
    correctAnswer: 'b',
    explanation: '(5 > 2) é Verdadeiro. (10 < 3) é Falso. O operador lógico E exige que ambas as partes sejam verdadeiras para o resultado ser verdadeiro. Logo, Verdadeiro E Falso = FALSO.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['operadores', 'e-logico', 'tabela-verdade']
  },
  {
    id: 'q-t12-08',
    topicId: 'topico-12',
    subtopic: 'Simbologia de Fluxogramas: Entrada/Saída',
    question: 'No fluxograma, qual figura geométrica representa a leitura ou escrita de dados (Entrada/Saída de dados pelo utilizador)?',
    options: {
      a: 'Paralelogramo (ou trapézio/retângulo inclinado)',
      b: 'Círculo perfeito',
      c: 'Estrela de cinco pontas',
      d: 'Triângulo invertido'
    },
    correctAnswer: 'a',
    explanation: 'O Paralelogramo é utilizado para representar operações genéricas de Entrada ou Saída de dados (como comandos LEIA e ESCREVA).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['fluxogramas', 'paralelogramo', 'entrada-saida']
  },
  {
    id: 'q-t12-09',
    topicId: 'topico-12',
    subtopic: 'Laço com Contador e Acumulador',
    question: 'Considere o algoritmo:\n\ncont <- 0\nsoma <- 0\nENQUANTO (cont < 3) FACA\n  cont <- cont + 1\n  soma <- soma + cont\nFIM_ENQUANTO\nESCREVA("Soma: ", soma, " Cont: ", cont)\n\nQuais serão os valores de "soma" e "cont" ao final?',
    options: {
      a: 'Soma: 6 e Cont: 3',
      b: 'Soma: 3 e Cont: 3',
      c: 'Soma: 6 e Cont: 4',
      d: 'Soma: 0 e Cont: 0'
    },
    correctAnswer: 'a',
    explanation: 'Rastreio passo a passo:\n- Início: cont = 0, soma = 0\n- Iteração 1: cont vira 1, soma = 0 + 1 = 1\n- Iteração 2: cont vira 2, soma = 1 + 2 = 3\n- Iteração 3: cont vira 3, soma = 3 + 3 = 6\n- Teste: 3 < 3 é Falso (sai do laço).\nResultado: soma = 6 e cont = 3.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['rastreio', 'acumulador', 'contador', 'algoritmos']
  },
  {
    id: 'q-t12-10',
    topicId: 'topico-12',
    subtopic: 'Troca de Valores entre Duas Variáveis',
    question: 'Para trocar o conteúdo entre duas variáveis A e B sem perder nenhum valor, qual algoritmo em pseudocódigo é o correto utilizando uma variável auxiliar (AUX)?',
    options: {
      a: 'AUX <- A; A <- B; B <- AUX',
      b: 'A <- B; B <- A',
      c: 'AUX <- A; B <- AUX; A <- B',
      d: 'A <- AUX; B <- AUX'
    },
    correctAnswer: 'a',
    explanation: '1. Guarda o valor de A na variável temporária AUX; 2. Copia o valor de B para A; 3. Coloca o valor original de A (que estava salvo em AUX) em B. Esse é o clássico algoritmo de swap (troca).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['swap', 'troca-variaveis', 'algoritmos-classicos']
  },
  {
    id: 'q-t12-11',
    topicId: 'topico-12',
    subtopic: 'Operador Lógico OU (OR)',
    question: 'A expressão lógica: (10 > 20) OU (7 == 7) resulta em:',
    options: {
      a: 'Verdadeiro',
      b: 'Falso',
      c: 'Erro',
      d: 'Nulo'
    },
    correctAnswer: 'a',
    explanation: 'O operador OU (OR) requer que APENAS UMA das condições seja verdadeira. Como (7 == 7) é Verdadeiro, o resultado global da expressão é VERDADEIRO.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ou-logico', 'or', 'expressoes']
  },
  {
    id: 'q-t12-12',
    topicId: 'topico-12',
    subtopic: 'Estrutura de Repetição com Passo',
    question: 'Analise o seguinte pseudocódigo:\n\ntotal <- 0\nPARA n DE 2 ATE 8 PASSO 2 FACA\n  total <- total + n\nFIM_PARA\nESCREVA(total)\n\nQual é o valor final impresso da variável "total"?',
    options: {
      a: '20 (soma de 2 + 4 + 6 + 8)',
      b: '12',
      c: '30',
      d: '8'
    },
    correctAnswer: 'a',
    explanation: 'O laço itera de 2 até 8 com incremento de 2 em 2:\nValores de n: 2, 4, 6, 8.\ntotal = 2 + 4 + 6 + 8 = 20.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['passo', 'laco-para', 'algoritmos']
  },
  {
    id: 'q-t12-13',
    topicId: 'topico-12',
    subtopic: 'Teste de Mesa de Algoritmo',
    question: 'A técnica que consiste em simular manualmente num papel a execução linha a linha de um algoritmo, anotando o estado e as alterações de cada variável a cada passo, chama-se:',
    options: {
      a: 'Teste de Mesa (Dry Run / Rastreio)',
      b: 'Compilação física',
      c: 'Formatação de baixo nível',
      d: 'Overclocking'
    },
    correctAnswer: 'a',
    explanation: 'O Teste de Mesa permite aos programadores e estudantes verificar a correção lógica do algoritmo antes mesmo de o codificar no computador.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['teste-de-mesa', 'rastreio', 'depuracao']
  },
  {
    id: 'q-t12-14',
    topicId: 'topico-12',
    subtopic: 'Laço Infinito (Loop Infinito)',
    question: 'Qual dos trechos abaixo gerará um "Laço Infinito" (o programa nunca para)?',
    options: {
      a: 'x <- 1; ENQUANTO (x > 0) FACA x <- x + 1; FIM_ENQUANTO',
      b: 'x <- 1; ENQUANTO (x < 5) FACA x <- x + 1; FIM_ENQUANTO',
      c: 'PARA i DE 1 ATE 5 FACA ESCREVA(i); FIM_PARA',
      d: 'x <- 10; ENQUANTO (x > 0) FACA x <- x - 1; FIM_ENQUANTO'
    },
    correctAnswer: 'a',
    explanation: 'No caso A, x começa valendo 1 e a cada volta é incrementado (2, 3, 4...). A condição (x > 0) permanecerá SEMPRE verdadeira, fazendo o programa rodar indefinidamente.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['laco-infinito', 'loop', 'condicao-parada']
  },
  {
    id: 'q-t12-15',
    topicId: 'topico-12',
    subtopic: 'Identificação de Algoritmo de Média',
    question: 'Para calcular e exibir a média aritmética de três números reais informados pelo utilizador (N1, N2, N3), a fórmula correta em pseudocódigo é:',
    options: {
      a: 'media <- (N1 + N2 + N3) / 3',
      b: 'media <- N1 + N2 + N3 / 3',
      c: 'media <- (N1 * N2 * N3) / 3',
      d: 'media <- N1 + N2 + N3 * 3'
    },
    correctAnswer: 'a',
    explanation: 'Os parênteses são estritamente obrigatórios para garantir que a soma dos três números ocorra antes da divisão por 3. Sem parênteses (opção B), apenas N3 seria dividido por 3.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['precedencia', 'parenteses', 'media-aritmetica']
  }
];

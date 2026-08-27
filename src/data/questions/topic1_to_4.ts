import { Question } from '../../types';

export const TOPIC_1_TO_4_QUESTIONS: Question[] = [
  // TÓPICO 1 – Conceitos Gerais (10+ questões)
  {
    id: 'q-t1-01',
    topicId: 'topico-1',
    subtopic: 'Dados vs. Informação',
    question: 'Em ciência da computação, qual é a distinção conceitual fundamental entre "dado" e "informação"?',
    options: {
      a: 'Dado é o resultado final formatado, enquanto informação é o elemento bruto sem processamento.',
      b: 'Dado é um elemento bruto e sem significado isolado, enquanto informação é o dado processado, contextualizado e dotado de significado.',
      c: 'Dado é exclusivamente numérico e informação é exclusivamente alfanumérica.',
      d: 'Não existe distinção técnica; ambos os termos são estritamente sinónimos em informática.'
    },
    correctAnswer: 'b',
    explanation: 'Dados são factos brutos em sua forma primária (ex: "38", "Namibe"). Quando esses dados são recolhidos, organizados e processados, transformam-se em informação útil com significado (ex: "A temperatura atual na província é de 38°C").',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['dados', 'informacao', 'conceitos-gerais']
  },
  {
    id: 'q-t1-02',
    topicId: 'topico-1',
    subtopic: 'Bit e Byte',
    question: 'Um candidato está a analisar um ficheiro de texto que ocupa exatamente 16 Kilobytes (KB) na memória. Sabendo que 1 KB = 1024 Bytes, qual é a quantidade total de bits presentes nesse ficheiro?',
    options: {
      a: '16.000 bits',
      b: '16.384 bits',
      c: '131.072 bits',
      d: '65.536 bits'
    },
    correctAnswer: 'c',
    explanation: '16 KB = 16 × 1024 Bytes = 16.384 Bytes. Como cada Byte é composto por 8 bits, temos: 16.384 × 8 = 131.072 bits.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['bit', 'byte', 'unidades-medida']
  },
  {
    id: 'q-t1-03',
    topicId: 'topico-1',
    subtopic: 'Hardware, Software e Firmware',
    question: 'O software básico que vem gravado de fábrica num chip de memória não volátil (ROM/Flash) na placa-mãe, responsável pela inicialização dos componentes de hardware antes do carregamento do sistema operativo, denomina-se:',
    options: {
      a: 'Shareware',
      b: 'Firmware',
      c: 'Freeware',
      d: 'Middleware'
    },
    correctAnswer: 'b',
    explanation: 'Firmware é o software embutido diretamente no hardware pelo fabricante (como a BIOS/UEFI), servindo de ponte para a inicialização e controlo dos componentes físicos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['firmware', 'hardware', 'software', 'bios']
  },
  {
    id: 'q-t1-04',
    topicId: 'topico-1',
    subtopic: 'Periféricos e Dispositivos de Entrada',
    question: 'Assinale a alternativa que contém EXCLUSIVAMENTE dispositivos de entrada (Input):',
    options: {
      a: 'Teclado, Rato (Mouse), Scanner e Microfone.',
      b: 'Monitor de vídeo, Teclado, Impressora e Webcam.',
      c: 'Altifalantes (Colunas), Plotter, Ecrã Tátil e Microfone.',
      d: 'Scanner, Projetor multimédia, Rato e Disco Rígido.'
    },
    correctAnswer: 'a',
    explanation: 'Teclado, Rato, Scanner e Microfone enviam dados do exterior para o interior do computador. Monitor, impressora e projetor são de saída; ecrã tátil é misto.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['perifericos', 'entrada', 'input']
  },
  {
    id: 'q-t1-05',
    topicId: 'topico-1',
    subtopic: 'Dispositivos Mistos de Entrada e Saída',
    question: 'Qual dos seguintes dispositivos é classificado tecnicamente como periférico MISTO (Entrada e Saída simultaneamente)?',
    options: {
      a: 'Leitor ótico de código de barras',
      b: 'Ecrã tátil (Touchscreen)',
      c: 'Projetor de vídeo digital',
      d: 'Colunas de som (Altifalantes)'
    },
    correctAnswer: 'b',
    explanation: 'O ecrã tátil (Touchscreen) atua como dispositivo de Entrada (ao receber toques do utilizador) e de Saída (ao exibir as imagens e textos gerados pelo sistema).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['perifericos', 'entrada-saida', 'misto']
  },
  {
    id: 'q-t1-06',
    topicId: 'topico-1',
    subtopic: 'Ficheiros e Pastas',
    question: 'A extensão de um ficheiro num sistema operativo tem como função principal:',
    options: {
      a: 'Definir o local físico do disco onde o ficheiro deve ser gravado.',
      b: 'Indicar o formato e o tipo de dados do ficheiro, associando-o ao programa adequado para a sua abertura.',
      c: 'Aumentar a velocidade de transmissão do ficheiro pela rede.',
      d: 'Impedir que o ficheiro seja eliminado por utilizadores sem privilégios de administrador.'
    },
    correctAnswer: 'b',
    explanation: 'A extensão (ex: .docx, .xlsx, .pdf, .txt) identifica o formato dos dados contidos no ficheiro e informa o SO sobre qual aplicação deve ser usada para o manipular.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ficheiros', 'extensoes', 'sistemas']
  },
  {
    id: 'q-t1-07',
    topicId: 'topico-1',
    subtopic: 'Memória e Unidade de Armazenamento',
    question: 'Qual das seguintes afirmações sobre a Memória RAM (Random Access Memory) é verdadeira?',
    options: {
      a: 'É uma memória não volátil e mantém todos os dados mesmo após o computador ser desligado.',
      b: 'É uma memória volátil de acesso rápido, utilizada pela CPU para armazenar dados e programas em execução.',
      c: 'Possui maior capacidade e menor custo por gigabyte do que os discos rígidos e SSDs.',
      d: 'É gravada exclusivamente durante a fabricação da placa-mãe e não pode ser modificada.'
    },
    correctAnswer: 'b',
    explanation: 'A RAM é a memória principal do computador: é volátil (perde os dados sem energia elétrica) e permite leitura e escrita veloz para suportar os programas em execução.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['memoria', 'ram', 'armazenamento']
  },
  {
    id: 'q-t1-08',
    topicId: 'topico-1',
    subtopic: 'Bit e Byte (Múltiplos)',
    question: 'Considerando as unidades de capacidade no sistema binário, ordene de forma CRESCENTE (do menor para o maior):',
    options: {
      a: '1 MB < 1 KB < 1 GB < 1 TB',
      b: '1 KB < 1 MB < 1 GB < 1 TB',
      c: '1 GB < 1 MB < 1 KB < 1 TB',
      d: '1 KB < 1 GB < 1 MB < 1 TB'
    },
    correctAnswer: 'b',
    explanation: 'A ordem crescente correta é: Byte (B) < Kilobyte (KB = 1024 B) < Megabyte (MB = 1024 KB) < Gigabyte (GB = 1024 MB) < Terabyte (TB = 1024 GB).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['unidades', 'kb', 'mb', 'gb', 'tb']
  },
  {
    id: 'q-t1-09',
    topicId: 'topico-1',
    subtopic: 'Hardware e Periféricos',
    question: 'Um leitor de cartões de memória conectado via porta USB ao computador é classificado como:',
    options: {
      a: 'Dispositivo exclusivamente de saída.',
      b: 'Dispositivo misto de entrada e saída (quando lê e grava nos cartões).',
      c: 'Unidade central de processamento.',
      d: 'Software de sistema.'
    },
    correctAnswer: 'b',
    explanation: 'Como permite a leitura de dados do cartão (entrada) e a gravação/escrita de novos ficheiros nele (saída), trata-se de um dispositivo misto de entrada e saída.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['perifericos', 'entrada-saida', 'usb']
  },
  {
    id: 'q-t1-10',
    topicId: 'topico-1',
    subtopic: 'Algoritmo (Conceito Geral)',
    question: 'No contexto dos conceitos gerais de informática, um Algoritmo pode ser definido rigorosamente como:',
    options: {
      a: 'A parte metálica do processador que conduz os pulsos elétricos.',
      b: 'Uma sequência finita e ordenada de passos lógicos e não ambíguos para resolver um problema.',
      c: 'Um vírus de computador que altera as permissões de acesso às pastas.',
      d: 'Um cabo de rede que transporta dados em alta velocidade.'
    },
    correctAnswer: 'b',
    explanation: 'Algoritmo é a descrição formal, passo a passo, de um procedimento lógico para solucionar um problema computacional ou realizar uma tarefa específica.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['algoritmo', 'conceitos-gerais', 'logica']
  },

  // TÓPICO 2 – Arquitetura e Funcionamento de Computadores (10+ questões)
  {
    id: 'q-t2-01',
    topicId: 'topico-2',
    subtopic: 'Ciclo de Processamento',
    question: 'Quais são as quatro fases fundamentais que compõem o ciclo completo de processamento de informação num computador?',
    options: {
      a: 'Inicialização, Formatação, Compilação e Desligamento.',
      b: 'Entrada, Processamento, Saída e Armazenamento.',
      c: 'Leitura, Escrita, Paginação e Interrupção.',
      d: 'Barramento, Clock, Cache e Overclock.'
    },
    correctAnswer: 'b',
    explanation: 'O fluxo operacional padrão de qualquer sistema computacional baseia-se em: Entrada de dados (Input), Processamento lógico/aritmético pela CPU, Saída de resultados (Output) e Armazenamento (Storage).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['arquitetura', 'ciclo-processamento', 'von-neumann']
  },
  {
    id: 'q-t2-02',
    topicId: 'topico-2',
    subtopic: 'Componentes da CPU',
    question: 'Qual componente interno da CPU é o responsável direto pela execução de cálculos matemáticos (soma, subtração) e operações lógicas de comparação (maior, menor, igual)?',
    options: {
      a: 'Unidade de Controlo (UC)',
      b: 'Unidade Lógica e Aritmética (ALU / ULA)',
      c: 'Barramento de Endereços',
      d: 'Memória ROM'
    },
    correctAnswer: 'b',
    explanation: 'A ALU (Arithmetic Logic Unit) ou ULA realiza todas as operações aritméticas e comparações lógicas dentro do processador.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cpu', 'alu', 'ula', 'arquitetura']
  },
  {
    id: 'q-t2-03',
    topicId: 'topico-2',
    subtopic: 'Unidade de Controlo (UC)',
    question: 'A função primordial da Unidade de Controlo (UC) na arquitetura do computador é:',
    options: {
      a: 'Armazenar de forma permanente todos os ficheiros do utilizador.',
      b: 'Coordenar e controlar todas as operações do computador, buscando instruções na memória, decodificando-as e emitindo sinais de controlo.',
      c: 'Executar multiplicações e divisões entre números decimais.',
      d: 'Gerar a imagem exibida no monitor de vídeo.'
    },
    correctAnswer: 'b',
    explanation: 'A Unidade de Controlo funciona como o maestro da CPU: busca instruções na RAM, interpreta-as e orquestra o funcionamento da ALU, registos e barramentos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cpu', 'uc', 'unidade-controlo']
  },
  {
    id: 'q-t2-04',
    topicId: 'topico-2',
    subtopic: 'Barramentos do Sistema',
    question: 'Na arquitetura de computadores, o barramento responsável por transportar o endereço da posição de memória que a CPU deseja ler ou gravar é o:',
    options: {
      a: 'Barramento de Dados (Data Bus)',
      b: 'Barramento de Endereços (Address Bus)',
      c: 'Barramento de Controlo (Control Bus)',
      d: 'Barramento Serial Universal (USB)'
    },
    correctAnswer: 'b',
    explanation: 'O Barramento de Endereços é unidirecional (sai da CPU em direção à memória/periféricos) e define exatamente qual célula de memória será acedida.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['barramentos', 'enderecos', 'dados', 'arquitetura']
  },
  {
    id: 'q-t2-05',
    topicId: 'topico-2',
    subtopic: 'Barramentos de Dados e Controlo',
    question: 'Em relação aos barramentos do sistema computacional, é correto afirmar que:',
    options: {
      a: 'O barramento de dados é estritamente unidirecional.',
      b: 'O barramento de dados é bidirecional, permitindo que a CPU leia dados da memória e também envie dados para ela.',
      c: 'O barramento de controlo serve apenas para ligar a impressora.',
      d: 'O tamanho do barramento de endereços não tem qualquer relação com a memória máxima suportada.'
    },
    correctAnswer: 'b',
    explanation: 'O barramento de dados é bidirecional pois os dados trafegam tanto da memória para a CPU (leitura) quanto da CPU para a memória ou dispositivos (escrita).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['barramentos', 'dados', 'arquitetura']
  },
  {
    id: 'q-t2-06',
    topicId: 'topico-2',
    subtopic: 'Ciclo de Instrução',
    question: 'O ciclo básico de execução de uma instrução pela CPU compreende sequencialmente as etapas de:',
    options: {
      a: 'Busca (Fetch) → Decodificação (Decode) → Execução (Execute).',
      b: 'Compilação → Formatação → Paginação.',
      c: 'Gravação → Cópia → Eliminação.',
      d: 'Impressão → Digitalização → Renderização.'
    },
    correctAnswer: 'a',
    explanation: 'O ciclo de máquina tradicional de Von Neumann divide-se em: 1. Busca da instrução na memória (Fetch), 2. Decodificação pela UC (Decode), e 3. Execução pela ALU/registos (Execute).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ciclo-instrucao', 'fetch', 'decode', 'execute']
  },
  {
    id: 'q-t2-07',
    topicId: 'topico-2',
    subtopic: 'Registos da CPU',
    question: 'Dentro da CPU, qual é o tipo de memória que apresenta a MAIOR velocidade de acesso e o MENOR tempo de resposta?',
    options: {
      a: 'Disco Rígido (HDD)',
      b: 'Memória RAM',
      c: 'Registos (Registadores)',
      d: 'Memória Flash USB'
    },
    correctAnswer: 'c',
    explanation: 'Na hierarquia de memórias, os Registadores internos da CPU são os mais rápidos de todos, seguidos pela Cache L1, L2, L3, Memória RAM e memórias secundárias (SSD/HDD).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['registos', 'memoria', 'hierarquia']
  },
  {
    id: 'q-t2-08',
    topicId: 'topico-2',
    subtopic: 'Modelo de Von Neumann',
    question: 'Uma das características centrais da clássica Arquitetura de Von Neumann é:',
    options: {
      a: 'A total separação física entre a memória que guarda os dados e a memória que guarda as instruções de programas.',
      b: 'O armazenamento unificado de dados e instruções de programas no mesmo espaço de memória principal compartilhada.',
      c: 'A inexistência de unidade de controlo.',
      d: 'A obrigatoriedade de utilizar apenas discos mecânicos.'
    },
    correctAnswer: 'b',
    explanation: 'No modelo de Von Neumann, tanto os dados quanto as instruções dos programas residem na mesma memória principal compartilhada (RAM) e são lidos através dos mesmos barramentos.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['von-neumann', 'arquitetura', 'memoria']
  },
  {
    id: 'q-t2-09',
    topicId: 'topico-2',
    subtopic: 'Memória Primária vs Secundária',
    question: 'A memória secundária (como SSD ou Disco Rígido) diferencia-se da memória primária (RAM) essencialmente por:',
    options: {
      a: 'Ser volátil e perder todos os dados ao desligar.',
      b: 'Ser não volátil, de grande capacidade e reter os dados permanentemente até serem apagados pelo utilizador.',
      c: 'Estar localizada dentro do núcleo do processador.',
      d: 'Ter velocidade de acesso superior à dos registos da CPU.'
    },
    correctAnswer: 'b',
    explanation: 'A memória secundária é não volátil (mantém os dados sem eletricidade) e possui alta capacidade a menor custo, embora com velocidade de acesso muito inferior à RAM.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['memoria-secundaria', 'ssd', 'hdd', 'ram']
  },
  {
    id: 'q-t2-10',
    topicId: 'topico-2',
    subtopic: 'Clock do Processador',
    question: 'O sinal de "Clock" na arquitetura de um computador tem por finalidade:',
    options: {
      a: 'Ajustar o fuso horário no sistema operativo.',
      b: 'Sincronizar e ditar o ritmo de execução de todas as operações e pulsos elétricos entre os componentes da CPU e da placa-mãe.',
      c: 'Controlar a rotação da ventoinha da fonte de alimentação.',
      d: 'Medir a velocidade do download na Internet.'
    },
    correctAnswer: 'b',
    explanation: 'O gerador de Clock emite pulsos elétricos a frequências constantes (em GHz), atuando como um metrónomo para sincronizar a transferência de dados e o avanço das instruções na CPU.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['clock', 'cpu', 'sincronizacao']
  },

  // TÓPICO 3 – Sistemas Operativos (10+ questões)
  {
    id: 'q-t3-01',
    topicId: 'topico-3',
    subtopic: 'Funções do Sistema Operativo',
    question: 'Qual das seguintes alternativas descreve uma função PRIMORDIAL do Sistema Operativo?',
    options: {
      a: 'Editar documentos de texto e planilhas com formatação avançada.',
      b: 'Gerir os recursos de hardware (processador, memória, dispositivos de E/S) e prover uma interface de abstração para o utilizador e aplicações.',
      c: 'Criar apresentações gráficas com animações e transições.',
      d: 'Proteger o cabo de rede contra interferências eletromagnéticas.'
    },
    correctAnswer: 'b',
    explanation: 'O Sistema Operativo é o software fundamental de gestão que atua entre o hardware e os programas de aplicação, gerindo CPU, memória, ficheiros e periféricos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['so', 'funcoes-so', 'gestao-recursos']
  },
  {
    id: 'q-t3-02',
    topicId: 'topico-3',
    subtopic: 'Tipos de Sistemas Operativos',
    question: 'Um sistema operativo capaz de permitir que dois ou mais programas residam simultaneamente na memória e compartilhem fatias de tempo da CPU para execução concorrente é classificado como:',
    options: {
      a: 'Monotarefa (Single-tasking)',
      b: 'Multitarefa (Multitasking)',
      c: 'Monoutilizador estrito',
      d: 'Firmware dedicado'
    },
    correctAnswer: 'b',
    explanation: 'Sistemas multitarefa gerem múltiplos processos ativos simultaneamente através de escalonamento por divisão de tempo (time-sharing).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['multitarefa', 'sistemas-operativos', 'processos']
  },
  {
    id: 'q-t3-03',
    topicId: 'topico-3',
    subtopic: 'Windows vs Linux',
    question: 'No sistema operativo Linux, o diretório raiz absoluto que representa o topo da hierarquia de todo o sistema de ficheiros é representado pelo símbolo:',
    options: {
      a: 'C:\\',
      b: '/',
      c: '\\root\\',
      d: '~/home'
    },
    correctAnswer: 'b',
    explanation: 'No Linux, todos os ficheiros, partições e dispositivos estão organizados numa única árvore hierárquica cuja raiz principal é designada por uma barra inclinada para a frente: /.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['linux', 'diretorios', 'raiz']
  },
  {
    id: 'q-t3-04',
    topicId: 'topico-3',
    subtopic: 'Sensibilidade a Maiúsculas (Case Sensitive)',
    question: 'Numa mesma pasta no sistema operativo Linux, um utilizador tenta criar três ficheiros com os nomes: "angola.txt", "Angola.txt" e "ANGOLA.TXT". O que acontecerá?',
    options: {
      a: 'O sistema emitirá um erro informando que o ficheiro já existe e só criará o primeiro.',
      b: 'O sistema criará com sucesso os três ficheiros independentes, pois o Linux é sensível a maiúsculas e minúsculas (Case-Sensitive).',
      c: 'O sistema converterá automaticamente todos para minúsculas.',
      d: 'O Linux apenas aceita ficheiros com extensões numéricas.'
    },
    correctAnswer: 'b',
    explanation: 'O Linux trata maiúsculas e minúsculas como caracteres distintos (Case-Sensitive). Assim, "angola.txt", "Angola.txt" e "ANGOLA.TXT" são 3 ficheiros perfeitamente distintos.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['linux', 'case-sensitive', 'ficheiros']
  },
  {
    id: 'q-t3-05',
    topicId: 'topico-3',
    subtopic: 'Memória Virtual',
    question: 'O mecanismo pelo qual o sistema operativo utiliza uma área reservada no disco de armazenamento secundário para simular memória RAM adicional quando esta se esgota denomina-se:',
    options: {
      a: 'Memória ROM',
      b: 'Memória Cache L1',
      c: 'Memória Virtual (Paginação/Swap)',
      d: 'Overclocking'
    },
    correctAnswer: 'c',
    explanation: 'A Memória Virtual permite que o sistema continue a executar processos que excedem a capacidade física da RAM, transferindo blocos (páginas) inativos para o arquivo de paginação (pagefile.sys ou partição Swap).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['memoria-virtual', 'swap', 'paginacao']
  },
  {
    id: 'q-t3-06',
    topicId: 'topico-3',
    subtopic: 'Kernel do Sistema Operativo',
    question: 'O componente central do sistema operativo que opera no nível mais privilegiado, comunicando diretamente com o hardware e gerindo memória, CPU e interrupções, é o:',
    options: {
      a: 'Navegador Web',
      b: 'Kernel (Núcleo)',
      c: 'Compilador',
      d: 'Explorador de Ficheiros'
    },
    correctAnswer: 'b',
    explanation: 'O Kernel é o coração do sistema operativo, responsável por mediar todas as solicitações de software e o acesso físico aos componentes de hardware.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['kernel', 'so', 'arquitetura-so']
  },
  {
    id: 'q-t3-07',
    topicId: 'topico-3',
    subtopic: 'GUI vs CLI',
    question: 'A sigla CLI (Command Line Interface) refere-se a:',
    options: {
      a: 'Uma interface gráfica com janelas coloridas, ícones e botões operados pelo rato.',
      b: 'Uma interface baseada exclusivamente em linhas de texto, onde o utilizador digita comandos textuais para o sistema operativo.',
      c: 'Um protocolo de envio seguro de e-mails.',
      d: 'Um tipo de cabo de rede de alta velocidade.'
    },
    correctAnswer: 'b',
    explanation: 'CLI é a Interface de Linha de Comandos (ex: Prompt de Comando/PowerShell no Windows, Terminal Bash no Linux), em oposição à GUI (Graphical User Interface).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cli', 'gui', 'terminal', 'interface']
  },
  {
    id: 'q-t3-08',
    topicId: 'topico-3',
    subtopic: 'Gestão de Processos',
    question: 'No contexto dos sistemas operativos, qual é a definição correta de um "Processo"?',
    options: {
      a: 'Um disco rígido formatado em NTFS.',
      b: 'Um programa em execução na memória, com os seus próprios recursos alocados pela CPU e SO.',
      c: 'Um utilizador registado sem privilégios de acesso.',
      d: 'A porta física onde se conecta o monitor.'
    },
    correctAnswer: 'b',
    explanation: 'Enquanto o programa é uma entidade passiva armazenada em disco (código estático), o Processo é uma entidade ativa: o programa carregado em memória e em execução.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['processos', 'so', 'execucao']
  },
  {
    id: 'q-t3-09',
    topicId: 'topico-3',
    subtopic: 'Sistemas de Ficheiros',
    question: 'Qual dos seguintes é o sistema de ficheiros nativo e padrão utilizado nas versões modernas do Microsoft Windows para segurança e gestão de permissões avançadas?',
    options: {
      a: 'EXT4',
      b: 'NTFS',
      c: 'FAT16',
      d: 'HFS+'
    },
    correctAnswer: 'b',
    explanation: 'NTFS (New Technology File System) é o sistema de ficheiros moderno padrão do Windows, oferecendo suporte a ficheiros grandes, encriptação, compressão e permissões detalhadas (ACLs).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ntfs', 'sistemas-ficheiros', 'windows']
  },
  {
    id: 'q-t3-10',
    topicId: 'topico-3',
    subtopic: 'Segurança Básica e Utilizadores',
    question: 'Qual conta de utilizador no sistema operativo Linux possui privilégios totais e irrestritos para alterar qualquer configuração, ficheiro ou processo do sistema?',
    options: {
      a: 'Guest (Convidado)',
      b: 'Root (Superutilizador / Administrador)',
      c: 'Default User',
      d: 'Standard User'
    },
    correctAnswer: 'b',
    explanation: 'No Linux, a conta "root" (UID 0) é o superutilizador com plenos poderes administrativos sobre todo o sistema operacional.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['linux', 'root', 'permissoes', 'seguranca']
  },

  // TÓPICO 4 – Processadores de Texto e Apresentações Gráficas (10+ questões)
  {
    id: 'q-t4-01',
    topicId: 'topico-4',
    subtopic: 'Atalhos de Teclado Essenciais',
    question: 'Num processador de texto (Microsoft Word ou LibreOffice Writer), qual combinação de teclas de atalho padrão é utilizada para COPIAR o texto selecionado para a Área de Transferência?',
    options: {
      a: 'Ctrl + X',
      b: 'Ctrl + C',
      c: 'Ctrl + V',
      d: 'Ctrl + Z'
    },
    correctAnswer: 'b',
    explanation: 'Ctrl + C copia o conteúdo selecionado; Ctrl + X corta (remove e guarda na área de transferência); Ctrl + V cola o conteúdo.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['atalhos', 'word', 'writer', 'copiar']
  },
  {
    id: 'q-t4-02',
    topicId: 'topico-4',
    subtopic: 'Formatação de Parágrafos',
    question: 'Em termos de alinhamento de texto num processador de texto, o alinhamento "Justificado" tem como característica:',
    options: {
      a: 'Alinhar todo o texto apenas à margem esquerda, deixando a direita irregular.',
      b: 'Centralizar todas as linhas exatamente no meio da página.',
      c: 'Ajustar o espaçamento entre palavras para que o texto fique perfeitamente alinhado tanto na margem esquerda quanto na margem direita.',
      d: 'Alinhar o texto na vertical a partir do rodapé.'
    },
    correctAnswer: 'c',
    explanation: 'O alinhamento justificado distribui os espaços de forma homogénea para que as linhas toquem com precisão nas duas margens (esquerda e direita).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['word', 'writer', 'paragrafo', 'alinhamento']
  },
  {
    id: 'q-t4-03',
    topicId: 'topico-4',
    subtopic: 'Estrutura de Documentos: Quebras',
    question: 'Para configurar uma página isolada com orientação Horizontal (Paisagem) no meio de um documento onde todas as outras páginas estão em formato Vertical (Retrato), é OBRIGATÓRIO inserir:',
    options: {
      a: 'Uma quebra de linha simples (Shift + Enter).',
      b: 'Uma quebra de secção (Quebra de Secção - Próxima Página).',
      c: 'Uma tabela com 1 linha e 1 coluna.',
      d: 'Uma quebra de coluna.'
    },
    correctAnswer: 'b',
    explanation: 'Diferentes orientações de página, margens distintas ou cabeçalhos independentes no mesmo ficheiro exigem a divisão do documento em diferentes Secções através de Quebras de Secção.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['word', 'writer', 'quebra-seccao', 'paginacao']
  },
  {
    id: 'q-t4-04',
    topicId: 'topico-4',
    subtopic: 'Cabeçalhos e Rodapés',
    question: 'Qual é a principal utilidade do recurso "Cabeçalho e Rodapé" num processador de texto?',
    options: {
      a: 'Alterar a cor de fundo de todas as imagens do documento.',
      b: 'Inserir elementos fixos ou dinâmicos (como título do documento, logótipo, data e numeração de página) que se repetem automaticamente no topo e na base das páginas.',
      c: 'Verificar erros ortográficos em língua inglesa.',
      d: 'Proteger o documento contra ataques de vírus.'
    },
    correctAnswer: 'b',
    explanation: 'O cabeçalho (topo) e o rodapé (base) servem para repetir de forma consistente dados de identificação, numeração de páginas e notas institucionais ao longo do documento.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['word', 'writer', 'cabecalho', 'rodape']
  },
  {
    id: 'q-t4-05',
    topicId: 'topico-4',
    subtopic: 'Transição vs Animação',
    question: 'Num programa de apresentações gráficas (Microsoft PowerPoint ou LibreOffice Impress), qual é a diferença técnica entre "Transição" e "Animação"?',
    options: {
      a: 'Transição aplica-se à passagem visual de um diapositivo para o seguinte; Animação aplica-se aos objetos individuais (textos, imagens, formas) dentro de um mesmo diapositivo.',
      b: 'Transição é exclusiva para ficheiros de áudio; Animação é apenas para tabelas.',
      c: 'Não há diferença; ambos os termos são estritamente sinónimos nas ferramentas de escritório.',
      d: 'Transição altera a cor da fonte; Animação imprime os diapositivos.'
    },
    correctAnswer: 'a',
    explanation: 'Transições atuam na mudança global entre diapositivos (slides); Animações controlam a entrada, ênfase e saída de elementos particulares contidos no interior do diapositivo.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['powerpoint', 'impress', 'transicao', 'animacao']
  },
  {
    id: 'q-t4-06',
    topicId: 'topico-4',
    subtopic: 'Formato de Ficheiros de Escritório',
    question: 'Quais são as extensões de ficheiro padrão e nativas do LibreOffice Writer e LibreOffice Impress, respetivamente?',
    options: {
      a: '.docx e .pptx',
      b: '.odt e .odp',
      c: '.pdf e .txt',
      d: '.rtf e .html'
    },
    correctAnswer: 'b',
    explanation: 'O padrão OpenDocument utiliza as extensões .odt (OpenDocument Text para o Writer) e .odp (OpenDocument Presentation para o Impress). O MS Office usa .docx e .pptx.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['libreoffice', 'writer', 'impress', 'formatos-ficheiro']
  },
  {
    id: 'q-t4-07',
    topicId: 'topico-4',
    subtopic: 'Atalhos de Teclado (Desfazer)',
    question: 'Ao redigir um texto, o utilizador apagou acidentalmente um parágrafo importante. Qual atalho de teclado permite DESFAZER a última ação imediatamente?',
    options: {
      a: 'Ctrl + S',
      b: 'Ctrl + Z',
      c: 'Ctrl + P',
      d: 'Ctrl + K'
    },
    correctAnswer: 'b',
    explanation: 'Ctrl + Z é o atalho universal para Desfazer (Undo) a última ação efetuada.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['atalhos', 'desfazer', 'word']
  },
  {
    id: 'q-t4-08',
    topicId: 'topico-4',
    subtopic: 'Apresentações Gráficas: Diapositivo Mestre',
    question: 'No PowerPoint ou Impress, o recurso "Diapositivo Mestre" (Slide Master) é utilizado para:',
    options: {
      a: 'Apresentar os diapositivos em modo de leitura sem animações.',
      b: 'Definir o padrão visual global (fontes, logótipos, cores, posicionamento de títulos) que será herdado por todos os diapositivos da apresentação.',
      c: 'Gravar a voz do apresentador em formato MP3.',
      d: 'Calcular a média das notas dos alunos.'
    },
    correctAnswer: 'b',
    explanation: 'O Diapositivo Mestre guarda as informações de modelo, estrutura, fontes e temas, permitindo modificar a aparência de toda a apresentação de forma centralizada.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['powerpoint', 'slide-master', 'impress']
  },
  {
    id: 'q-t4-09',
    topicId: 'topico-4',
    subtopic: 'Tabelas em Processadores de Texto',
    question: 'Numa tabela criada no Microsoft Word ou LibreOffice Writer, a intersecção entre uma Linha e uma Coluna é denominada:',
    options: {
      a: 'Diapositivo',
      b: 'Célula',
      c: 'Margem',
      d: 'Recuo'
    },
    correctAnswer: 'b',
    explanation: 'Assim como nas folhas de cálculo, cada bloco individual resultante do cruzamento de uma linha e uma coluna numa tabela chama-se Célula.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['tabelas', 'celulas', 'word', 'writer']
  },
  {
    id: 'q-t4-10',
    topicId: 'topico-4',
    subtopic: 'Modos de Visualização e Apresentação',
    question: 'No Microsoft PowerPoint, qual tecla de atalho do teclado inicia a apresentação de diapositivos a partir do PRIMEIRO diapositivo?',
    options: {
      a: 'F1',
      b: 'F5',
      c: 'Shift + F5',
      d: 'Esc'
    },
    correctAnswer: 'b',
    explanation: 'A tecla F5 inicia a apresentação a partir do início (1.º diapositivo). Shift + F5 inicia a apresentação a partir do diapositivo atualmente selecionado.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['powerpoint', 'atalhos', 'f5', 'apresentacao']
  }
];

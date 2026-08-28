import { Flashcard } from '../types';

export const FLASHCARDS_DATA: Flashcard[] = [
  // TÓPICO 1 – Conceitos Gerais
  {
    id: 'fc-1-1',
    topicId: 'topico-1',
    subtopic: 'Dado vs. Informação',
    front: 'Qual é a diferença fundamental entre Dado e Informação?',
    back: 'Dado é um elemento bruto e sem contexto (ex: "38"). Informação é o dado processado, organizado e dotado de significado útil (ex: "A temperatura na província é de 38°C").',
    hint: 'Pense em dados como tijolos soltos e informação como a parede construída.',
    difficulty: 'facil'
  },
  {
    id: 'fc-1-2',
    topicId: 'topico-1',
    subtopic: 'Bit e Byte',
    front: 'Quantos bits compõem exatamente 1 Byte e qual a diferença entre 100 Mbps e 100 MB/s?',
    back: '1 Byte = 8 bits. "Mbps" (b minúsculo) mede taxa de transmissão em Megabits por segundo; "MB/s" (B maiúsculo) mede velocidade em Megabytes por segundo (100 Mbps = 12,5 MB/s).',
    hint: '8 bits = 1 Byte.',
    difficulty: 'medio'
  },
  {
    id: 'fc-1-3',
    topicId: 'topico-1',
    subtopic: 'Firmware',
    front: 'O que é Firmware e onde ele fica fisicamente armazenado no computador?',
    back: 'É um software básico gravado diretamente pelo fabricante num chip de memória não volátil (ROM ou Flash) na placa-mãe. Exemplos: BIOS e UEFI.',
    hint: 'É o código inicial que faz o teste de hardware (POST) ao ligar.',
    difficulty: 'medio'
  },
  {
    id: 'fc-1-4',
    topicId: 'topico-1',
    subtopic: 'Classificação de Periféricos',
    front: 'O ecrã tátil (touchscreen) e a placa de rede são periféricos de que tipo?',
    back: 'São periféricos MISTOS (ou Híbridos / Entrada e Saída - I/O), pois recebem e transmitem dados simultaneamente.',
    hint: 'Eles captam toques/pacotes e também exibem/transmitem informação.',
    difficulty: 'facil'
  },

  // TÓPICO 2 – Arquitetura e Funcionamento
  {
    id: 'fc-2-1',
    topicId: 'topico-2',
    subtopic: 'Modelo de Von Neumann',
    front: 'Qual é o princípio nuclear da Arquitetura de Von Neumann?',
    back: 'O conceito de Programa Armazenado: tanto as instruções de um programa como os dados partilham a mesma memória principal física.',
    hint: 'Memória única para dados e instruções.',
    difficulty: 'facil'
  },
  {
    id: 'fc-2-2',
    topicId: 'topico-2',
    subtopic: 'Componentes da CPU',
    front: 'Quais os três componentes essenciais internos da CPU e a função de cada um?',
    back: '1) ALU/ULA: Realiza operações aritméticas e lógicas; 2) UC (Unidade de Controlo): Descodifica instruções e comanda os barramentos; 3) Registadores: Memória ultrarrápida interna temporária.',
    hint: 'ALU calcula, UC coordena, Registadores armazenam dados imediatos.',
    difficulty: 'facil'
  },
  {
    id: 'fc-2-3',
    topicId: 'topico-2',
    subtopic: 'Barramentos',
    front: 'Qual a direção de tráfego do Barramento de Endereços comparado ao Barramento de Dados?',
    back: 'O Barramento de Endereços é UNIDIRECIONAL (da CPU para a Memória/Periféricos). O Barramento de Dados é BIDIRECIONAL.',
    hint: 'A CPU indica "onde" (endereço) e troca informação nos dois sentidos (dados).',
    difficulty: 'medio'
  },

  // TÓPICO 3 – Sistemas Operativos
  {
    id: 'fc-3-1',
    topicId: 'topico-3',
    subtopic: 'Windows vs. Linux (Case-Sensitive)',
    front: 'Em qual sistema operativo é permitido ter na mesma pasta "teste.txt", "Teste.txt" e "TESTE.TXT"?',
    back: 'No Linux (e sistemas tipo UNIX), pois o Linux é Case-Sensitive (sensível a maiúsculas e minúsculas). No Windows estes nomes colidem.',
    hint: 'Linux diferencia maiúsculas de minúsculas no nome dos ficheiros.',
    difficulty: 'medio'
  },
  {
    id: 'fc-3-2',
    topicId: 'topico-3',
    subtopic: 'Comandos de Terminal',
    front: 'Quais os comandos para verificar o endereço IP no Windows e no Linux respetivamente?',
    back: 'No Windows: "ipconfig". No Linux: "ifconfig" ou "ip a" (ou "ip addr").',
    hint: 'Windows usa "ip...", Linux tradicional usa "if...".',
    difficulty: 'facil'
  },
  {
    id: 'fc-3-3',
    topicId: 'topico-3',
    subtopic: 'Memória Virtual',
    front: 'O que é a memória virtual e como se chama o seu ficheiro no Windows e no Linux?',
    back: 'Técnica do SO que usa o disco para simular RAM quando a RAM física está cheia. No Windows usa o ficheiro "pagefile.sys"; no Linux usa a partição "Swap".',
    hint: 'Paginação e troca de processos.',
    difficulty: 'medio'
  },

  // TÓPICO 4 – Word e PowerPoint
  {
    id: 'fc-4-1',
    topicId: 'topico-4',
    subtopic: 'Atalhos de Apresentação',
    front: 'No Microsoft PowerPoint, qual a diferença entre premir F5 e Shift + F5?',
    back: 'F5 inicia a apresentação a partir do primeiro slide (do início). Shift + F5 inicia a apresentação a partir do slide atualmente selecionado.',
    hint: 'Shift foca no slide que estás a editar agora.',
    difficulty: 'facil'
  },
  {
    id: 'fc-4-2',
    topicId: 'topico-4',
    subtopic: 'Transição vs. Animação',
    front: 'Qual a diferença conceitual entre Transição e Animação no PowerPoint/Impress?',
    back: 'Transição é o efeito visual na troca entre SLIDES inteiros. Animação é o efeito aplicado a elementos individuais DENTRO do slide (textos, fotos, caixas).',
    hint: 'Transição = slide todo; Animação = objeto do slide.',
    difficulty: 'facil'
  },
  {
    id: 'fc-4-3',
    topicId: 'topico-4',
    subtopic: 'Extensões de Ficheiro',
    front: 'Quais as extensões padrão do Microsoft Word/PowerPoint modernos e do LibreOffice Writer/Impress?',
    back: 'Microsoft Word: .docx | PowerPoint: .pptx\nLibreOffice Writer: .odt | Impress: .odp',
    hint: 'Extensões abertas do LibreOffice terminam em "t" (text) e "p" (presentation).',
    difficulty: 'facil'
  },

  // TÓPICO 5 – Folhas de Cálculo (Excel e Calc)
  {
    id: 'fc-5-1',
    topicId: 'topico-5',
    subtopic: 'Operadores de Referência',
    front: 'Qual a diferença entre =SOMA(A1:A5) e =SOMA(A1;A5)?',
    back: '=SOMA(A1:A5) soma o intervalo contínuo de 5 células (A1, A2, A3, A4 e A5). =SOMA(A1;A5) soma exclusivamente as 2 células isoladas A1 e A5.',
    hint: 'Dois pontos (:) = até; Ponto e vírgula (;) = e.',
    difficulty: 'facil'
  },
  {
    id: 'fc-5-2',
    topicId: 'topico-5',
    subtopic: 'Referência Absoluta ($)',
    front: 'Para que serve o símbolo de cifrão numa referência como =$B$2 no Excel?',
    back: 'Serve para fixar/bloquear a célula (tornando a referência absoluta), impedindo que a coluna ou a linha se alterem ao arrastar ou copiar a fórmula.',
    hint: 'Trava a referência para não deslocar.',
    difficulty: 'facil'
  },
  {
    id: 'fc-5-3',
    topicId: 'topico-5',
    subtopic: 'Função SE e CONT.SE',
    front: 'Qual a estrutura sintática da função =SE e o que faz a função =CONT.SE?',
    back: '=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso).\n=CONT.SE(intervalo; critério) conta o número de células que satisfazem uma condição específica.',
    hint: 'Ex: =CONT.SE(B2:B30; ">=10") conta notas positivas.',
    difficulty: 'medio'
  },

  // TÓPICO 6 – Internet e Serviços Web
  {
    id: 'fc-6-1',
    topicId: 'topico-6',
    subtopic: 'Protocolos de E-mail',
    front: 'Qual o protocolo exclusivo de ENVIO de e-mails e quais os de RECEBIMENTO?',
    back: 'ENVIO: SMTP (Simple Mail Transfer Protocol).\nRECEBIMENTO: POP3 (descarrega e apaga do servidor) e IMAP (sincroniza em múltiplos dispositivos mantendo no servidor).',
    hint: 'Dica: "SMTP = Sua Mensagem Tá Partindo".',
    difficulty: 'facil'
  },
  {
    id: 'fc-6-2',
    topicId: 'topico-6',
    subtopic: 'Portas e Segurança',
    front: 'Quais as portas padrão dos protocolos HTTP, HTTPS e DNS?',
    back: 'HTTP = Porta 80 (não encriptado)\nHTTPS = Porta 443 (encriptado com SSL/TLS)\nDNS = Porta 53 (tradução de nomes em IP)',
    hint: 'HTTPS usa 443.',
    difficulty: 'medio'
  },
  {
    id: 'fc-6-3',
    topicId: 'topico-6',
    subtopic: 'Campo Cco',
    front: 'Para que serve o campo Cco (ou Bcc) num correio eletrónico?',
    back: 'Com Cópia Oculta: envia a mensagem para os destinatários indicados sem que os outros destinatários vejam os seus endereços de e-mail.',
    hint: 'Preserva a privacidade da lista de contactos.',
    difficulty: 'facil'
  },

  // TÓPICO 7 – Redes de Computadores
  {
    id: 'fc-7-1',
    topicId: 'topico-7',
    subtopic: 'Switch vs. Router',
    front: 'Qual a diferença de camada e de endereçamento entre um Switch e um Router?',
    back: 'Switch (Camada 2 - Enlace): Comuta quadros dentro da mesma rede local consultando o endereço físico MAC.\nRouter (Camada 3 - Rede): Encaminha pacotes entre redes distintas consultando o endereço lógico IP.',
    hint: 'Switch usa MAC (local); Router usa IP (entre redes).',
    difficulty: 'medio'
  },
  {
    id: 'fc-7-2',
    topicId: 'topico-7',
    subtopic: 'IPv4 vs. IPv6 vs. MAC',
    front: 'Quantos bits possui cada um dos seguintes endereços: IPv4, IPv6 e Endereço MAC?',
    back: '• IPv4 = 32 bits (4 octetos decimais)\n• IPv6 = 128 bits (8 grupos hexadecimais)\n• Endereço MAC = 48 bits (6 pares hexadecimais gravados de fábrica na NIC)',
    hint: '32, 128 e 48 bits respetivamente.',
    difficulty: 'medio'
  },
  {
    id: 'fc-7-3',
    topicId: 'topico-7',
    subtopic: 'Topologia em Estrela',
    front: 'Por que razão a topologia em Estrela é a mais utilizada em salas de aula e escolas?',
    back: 'Porque todos os computadores ligam-se individualmente ao Switch central. Se um cabo falha, apenas esse computador fica desconectado, sem paralisar o restante da rede.',
    hint: 'Isolamento de falhas e facilidade de manutenção.',
    difficulty: 'facil'
  },

  // TÓPICO 8 – SGBD, Linguagens e Numeração
  {
    id: 'fc-8-1',
    topicId: 'topico-8',
    subtopic: 'Chave Primária vs. Chave Estrangeira',
    front: 'O que é uma Chave Primária (PK) e uma Chave Estrangeira (FK) numa base de dados?',
    back: 'Chave Primária (PK): Identifica unicamente cada registo na tabela (não admite duplicados nem valores nulos).\nChave Estrangeira (FK): Campo que faz referência à PK de outra tabela, garantindo a integridade referencial.',
    hint: 'PK é identificador único; FK é o elo de ligação entre tabelas.',
    difficulty: 'medio'
  },
  {
    id: 'fc-8-2',
    topicId: 'topico-8',
    subtopic: 'Compilador vs. Interpretador',
    front: 'Qual a diferença entre a execução de um código Compilado vs Interpretado?',
    back: 'Compilador: Traduz todo o código-fonte de uma só vez e gera um ficheiro executável (.exe) autónomo.\nInterpretador: Traduz e executa o código linha por linha em tempo real.',
    hint: 'C/C++ é compilado; Python/JavaScript é interpretado.',
    difficulty: 'facil'
  },
  {
    id: 'fc-8-3',
    topicId: 'topico-8',
    subtopic: 'Sistema Hexadecimal',
    front: 'Quais os valores decimais correspondentes às letras A, B, C, D, E e F em Hexadecimal?',
    back: 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. A base Hexadecimal é a base 16 (dígitos de 0 a 9 e letras de A a F).',
    hint: 'A começa em 10 e F termina em 15.',
    difficulty: 'facil'
  },
  {
    id: 'fc-8-4',
    topicId: 'topico-8',
    subtopic: 'Conversão Binário para Decimal',
    front: 'Como se converte o número binário (1101)₂ para a base decimal?',
    back: 'Soma ponderada das potências de 2:\n1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = (13)₁₀.',
    hint: '8 + 4 + 0 + 1 = 13.',
    difficulty: 'medio'
  },

  // TÓPICO 9 – Tipos de Computadores
  {
    id: 'fc-9-1',
    topicId: 'topico-9',
    subtopic: 'Supercomputadores vs. Mainframes',
    front: 'Qual a diferença de foco entre um Supercomputador e um Mainframe?',
    back: 'Supercomputador: Focado em velocidade extrema de cálculo numérico científico (medido em PetaFLOPS/ExaFLOPS).\nMainframe: Focado em volume massivo de transações e processamento de I/O em simultâneo com alta disponibilidade (bancos e empresas aéreas).',
    hint: 'Supercomputador = cálculos científicos; Mainframe = transações comerciais/bancárias.',
    difficulty: 'medio'
  },
  {
    id: 'fc-9-2',
    topicId: 'topico-9',
    subtopic: 'Sistemas Embarcados',
    front: 'O que é um Sistema Embarcado (Embedded System)?',
    back: 'É um computador/microcontrolador dedicado a executar uma função específica e fixa dentro de um equipamento maior (ex: automóveis, micro-ondas, semáforos, aparelhos médicos).',
    hint: 'Sistemas embutidos em aparelhos do quotidiano.',
    difficulty: 'facil'
  },

  // TÓPICO 10 – Arquitetura Básica da CPU
  {
    id: 'fc-10-1',
    topicId: 'topico-10',
    subtopic: 'Program Counter (PC) vs. Instruction Register (IR)',
    front: 'Qual a diferença funcional entre os registadores PC e IR da CPU?',
    back: 'O PC (Program Counter) armazena o endereço da PRÓXIMA instrução a ser buscada.\nO IR (Instruction Register) armazena a instrução binária ATUAL que está a ser descodificada e executada.',
    hint: 'PC aponta para o futuro; IR guarda o presente.',
    difficulty: 'medio'
  },
  {
    id: 'fc-10-2',
    topicId: 'topico-10',
    subtopic: 'Ciclo de Instrução',
    front: 'Quais são as três etapas principais do ciclo de instrução da CPU?',
    back: '1. Busca (Fetch): Leitura da instrução da RAM para o IR.\n2. Descodificação (Decode): A Unidade de Controlo interpreta o OpCode.\n3. Execução (Execute): A ALU e os circuitos processam a instrução.',
    hint: 'Busca -> Descodificação -> Execução.',
    difficulty: 'facil'
  },

  // TÓPICO 11 – Microprocessadores
  {
    id: 'fc-11-1',
    topicId: 'topico-11',
    subtopic: 'Limite de 32 bits',
    front: 'Por que razão um sistema de 32 bits não consegue utilizar 16 GB de RAM?',
    back: 'Porque 32 bits permitem endereçar no máximo 2³² bytes = exatamente 4 GB de memória RAM. Para utilizar 8 GB, 16 GB ou mais, é obrigatório utilizar uma arquitetura e sistema de 64 bits.',
    hint: '2 elevado a 32 = 4.294.967.296 bytes (4 GB).',
    difficulty: 'facil'
  },
  {
    id: 'fc-11-2',
    topicId: 'topico-11',
    subtopic: 'Hierarquia de Cache',
    front: 'Qual o papel das memórias Cache L1, L2 e L3 num microprocessador?',
    back: 'Cache L1 é a menor e mais rápida (embutida no núcleo). Cache L2 é intermediária. Cache L3 é maior, ligeiramente mais lenta e partilhada por todos os núcleos físicos para acelerar o acesso a dados frequentes.',
    hint: 'L1 é a mais rápida; L3 é a maior e partilhada.',
    difficulty: 'medio'
  },

  // TÓPICO 12 – Noções de Algoritmos
  {
    id: 'fc-12-1',
    topicId: 'topico-12',
    subtopic: 'Simbologia de Fluxogramas',
    front: 'Em fluxogramas padrão, qual a função do Retângulo e do Losango?',
    back: 'Retângulo: Processamento, cálculo matemático ou atribuição de variável (ex: x <- a + b).\nLosango: Tomada de Decisão condicional / teste lógico (ex: nota >= 10? com caminhos Sim/Não).',
    hint: 'Retângulo processa; Losango decide.',
    difficulty: 'facil'
  },
  {
    id: 'fc-12-2',
    topicId: 'topico-12',
    subtopic: 'Laço ENQUANTO vs. REPITA',
    front: 'Qual a diferença de execução entre a estrutura ENQUANTO...FAÇA e REPITA...ATÉ QUE?',
    back: 'ENQUANTO avalia a condição no INÍCIO (pode executar 0 vezes se a condição for inicialmente falsa).\nREPITA avalia a condição no FIM (garante a execução do bloco de instruções no mínimo 1 vez).',
    hint: 'ENQUANTO testa antes; REPITA testa depois.',
    difficulty: 'medio'
  }
];

export const getFlashcardsByTopic = (topicId?: string): Flashcard[] => {
  if (!topicId) return FLASHCARDS_DATA;
  return FLASHCARDS_DATA.filter(fc => fc.topicId === topicId);
};

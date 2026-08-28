import { StudyMaterial } from '../../types';

export const TOPIC_1_THEORY: StudyMaterial = {
  topicId: 'topico-1',
  title: 'Tópico 1 – Conceitos Gerais de Informática',
  overview: 'Fundamentos essenciais da ciência da computação, processamento de dados, unidades de medida e a tríade Hardware-Software-Peopleware.',
  introduction: `O estudo dos Conceitos Gerais de Informática constitui a base fundamental para a compreensão de todos os tópicos subsequentes do programa do 6.º Grau. 
A palavra Informática provém da junção de **INFOR**mação + auto**MÁTICA**, designando a ciência que estuda o tratamento racional e automático da informação através de computadores electrónicos. 

Neste tópico, o candidato aprenderá a diferenciar com rigor dados de informação e conhecimento, dominará a escala binária e a conversão de grandezas de armazenamento (Byte, KB, MB, GB, TB), compreenderá a arquitetura lógica de ficheiros e pastas, e dominará a classificação dos componentes que integram qualquer sistema informático moderno.`,
  learningObjectives: [
    'Diferenciar conceitualmente e praticamente Dados, Informação e Conhecimento.',
    'Dominar a hierarquia e conversão matemática das unidades de armazenamento (Bit, Byte, KB, MB, GB, TB).',
    'Compreender a estrutura de ficheiros, formatos, extensões e organização de diretórios/pastas.',
    'Classificar os elementos de um sistema informático: Hardware, Software, Firmware e Peopleware.',
    'Categorizar os dispositivos periféricos em Entrada, Saída e Entrada/Saída (Mistos).',
    'Distinguir com exatidão memória volátil de armazenamento secundário não-volátil.'
  ],
  subtopics: [
    {
      subtopicId: '1.1',
      title: '1.1 Dados, Informação e Conhecimento',
      whatIs: 'Dados são elementos brutos, símbolos isolados ou valores sem significado próprio (ex: o número 38). Informação é o dado processado, contextualizado e dotado de significado (ex: "A temperatura do doente é 38°C - tem febre"). Conhecimento é a informação assimilada, compreendida e aplicada para tomar decisões ou resolver problemas.',
      purpose: 'Permite compreender a cadeia de valor do processamento eletrónico de dados (Input -> Processamento -> Output -> Decisão).',
      howItWorks: 'O utilizador introduz dados brutos através de periféricos; o computador processa, ordena e calcula esses dados; o sistema devolve informação inteligível ao utilizador, que gera conhecimento prático.',
      keyCharacteristics: [
        'Dado: Matéria-prima, não interpretada (números, letras, sinais).',
        'Informação: Dado estruturado, relevante com contexto definido.',
        'Conhecimento: Capacidade humana/lógica de utilizar a informação para agir.'
      ],
      practicalExamples: [
        'Dado bruto: "12, 14, 08, 17" (números soltos).',
        'Informação: "Pauta do 6.º Grau: Média final da turma = 12,75 valores".',
        'Conhecimento: "O professor decide reforçar o módulo de Algoritmos porque 40% da turma teve nota inferior a 10".'
      ],
      comparisonNotes: 'Dados sem processamento são inertes; informação sem compreensão é inútil; conhecimento gera ação transformadora.',
      whatToMemorize: [
        'A informação é o resultado direto do processamento de dados.',
        'O computador trabalha com dados e gera informação; o ser humano absorve informação e gera conhecimento.'
      ]
    },
    {
      subtopicId: '1.2',
      title: '1.2 Unidades de Medida de Armazenamento (Bit a Terabyte)',
      whatIs: 'O Bit (Binary Digit) é a menor unidade de informação num computador, assumindo apenas dois estados lógicos: 0 ou 1. O Byte é o conjunto de 8 bits agrupados, correspondendo a um único caractere (letra, dígito ou símbolo).',
      purpose: 'Quantificar a capacidade de memórias (RAM, Cache), suportes de armazenamento (SSD, Pen Drive) e tamanho de ficheiros digitais.',
      howItWorks: 'A arquitetura digital baseia-se no sistema binário (potências de base 2). Cada patamar superior multiplica por 1024 (2^10) no padrão binário tradicional: 1 Byte = 8 bits; 1 KB = 1024 Bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.',
      keyCharacteristics: [
        '1 Bit (b minúsculo) = 0 ou 1.',
        '1 Byte (B maiúsculo) = 8 bits (ex: a letra "A" codificada em ASCII é 01000001).',
        '1 KB (Kilobyte) = 1.024 Bytes (aprox. 1 mil bytes).',
        '1 MB (Megabyte) = 1.024 KB = 1.048.576 Bytes (aprox. 1 milhão de bytes).',
        '1 GB (Gigabyte) = 1.024 MB = 1.073.741.824 Bytes (aprox. 1 bilião de bytes).',
        '1 TB (Terabyte) = 1.024 GB = 1.099.511.627.776 Bytes (aprox. 1 trilião de bytes).'
      ],
      practicalExamples: [
        'Um texto de 5 páginas simples: aprox. 50 KB.',
        'Uma fotografia de alta resolução: aprox. 4 a 8 MB.',
        'Um filme em alta definição (HD): aprox. 2 a 4 GB.',
        'Um disco rígido moderno de computador: 1 TB a 2 TB.'
      ],
      comparisonNotes: 'Atenção à diferença de notação: "b" minúsculo = bit (usado em velocidade de rede: Mbps); "B" maiúsculo = Byte (usado em armazenamento: MB/GB). 100 Mbps = 12,5 MB/s!',
      whatToMemorize: [
        '1 Byte = 8 bits.',
        'Para passar de Bytes para Kilobytes divide-se por 1024; para passar de MB para KB multiplica-se por 1024.',
        'Ordem crescente: Bit < Nibble (4 bits) < Byte < KB < MB < GB < TB < PB.'
      ]
    },
    {
      subtopicId: '1.3',
      title: '1.3 Ficheiros, Pastas e Estrutura de Diretórios',
      whatIs: 'Ficheiro (arquivo) é uma coleção organizada de dados ou instruções gravada num suporte de armazenamento com um nome e uma extensão. Pasta (diretório) é um contentor lógico utilizado para organizar e agrupar múltiplos ficheiros e subpastas numa hierarquia em árvore.',
      purpose: 'Organizar logicamente milhares de documentos, programas e recursos no sistema operativo para rápida localização e segurança.',
      howItWorks: 'O sistema de ficheiros (ex: NTFS, ext4, FAT32) armazena a tabela de alocação que mapeia o nome do ficheiro aos blocos físicos onde os dados residem.',
      keyCharacteristics: [
        'Nome do ficheiro: Identificação dada pelo utilizador (ex: "Exame_Informatica").',
        'Extensão: Sufixo precedido de ponto que indica o formato e a aplicação associada (ex: .docx, .xlsx, .pdf, .exe, .jpg).',
        'Caminho (Path): Localização completa na árvore de diretórios (ex: C:\\Documentos\\Concurso\\Edital.pdf).'
      ],
      practicalExamples: [
        'Ficheiro de texto editável: documento.docx (Word) ou documento.odt (Writer).',
        'Ficheiro de folha de cálculo: notas.xlsx (Excel) ou notas.ods (Calc).',
        'Ficheiro executável: instalador.exe.',
        'Ficheiro de imagem comprimida: foto.jpg ou imagem.png.'
      ],
      comparisonNotes: 'Um ficheiro contém dados ou código; uma pasta não contém texto diretamente dentro de si, apenas aponta para outros ficheiros e subpastas.',
      whatToMemorize: [
        'A extensão do ficheiro determina o seu tipo e qual programa o abre por padrão.',
        'Ficheiros com o mesmo nome e extensão NÃO podem coexistir na mesma pasta exata.'
      ]
    },
    {
      subtopicId: '1.4',
      title: '1.4 Hardware, Software, Firmware e Peopleware',
      whatIs: 'Constituem os quatro pilares fundamentais de qualquer sistema informático funcional.',
      purpose: 'Garantir a operação completa: a estrutura física (hardware), as instruções lógicas (software), o arranque de baixo nível (firmware) e o fator humano (peopleware).',
      howItWorks: 'O Peopleware introduz instruções e dados; o Software traduz para a linguagem da máquina; o Firmware inicializa e faz a ponte com os circuitos; o Hardware executa fisicamente as operações elétricas.',
      keyCharacteristics: [
        'Hardware: A parte física tangível (motherboard, processador, teclado, memórias, circuitos).',
        'Software: A parte lógica intangível (programas, sistemas operativos, rotinas, algoritmos).',
        'Firmware: Software gravado permanentemente em chip de memória ROM/Flash durante o fabrico (ex: BIOS/UEFI), responsável pelo boot do computador.',
        'Peopleware: Todas as pessoas que interagem com o sistema (utilizadores finais, programadores, técnicos, administradores de rede).'
      ],
      practicalExamples: [
        'Hardware: O monitor LG e o teclado USB.',
        'Software: O Windows 11 e o Microsoft Word.',
        'Firmware: A BIOS da motherboard que faz a contagem de memória ao ligar o computador.',
        'Peopleware: O candidato ao concurso a usar o computador e o técnico de informática que configurou a sala de prova.'
      ],
      comparisonNotes: 'O hardware sem software é um corpo inerte; o software sem hardware é um pensamento sem ação; o firmware é a ponte inicial entre ambos.',
      whatToMemorize: [
        'Firmware é software gravado em hardware não-volátil (chip ROM/EEPROM).',
        'Peopleware refere-se ao elemento humano.'
      ]
    },
    {
      subtopicId: '1.5',
      title: '1.5 Dispositivos Periféricos: Entrada, Saída e Mistos (E/S)',
      whatIs: 'Periféricos são equipamentos de hardware ligados à unidade central de processamento para permitir a comunicação entre o utilizador/ambiente e o computador.',
      purpose: 'Permitir a introdução de dados para o computador (Entrada/Input) e a devolução de resultados processados para o utilizador (Saída/Output).',
      howItWorks: 'Convertem grandezas físicas (pressão de teclas, som, luz, toques) em impulsos elétricos digitais (0s e 1s) e vice-versa.',
      keyCharacteristics: [
        'Dispositivos de Entrada (Input): Introduzem dados no computador. Exemplos: Teclado, Rato (Mouse), Scanner, Microfone, Câmara Web (Webcam), Leitor de Código de Barras, Caneta Óptica.',
        'Dispositivos de Saída (Output): Exibem/extraem dados do computador. Exemplos: Monitor/Ecrã, Impressora comum, Altifalantes/Colunas de som, Auscultadores, Projector de vídeo, Plotter.',
        'Dispositivos Mistos / Entrada e Saída (Input/Output): Realizam ambas as funções simultaneamente. Exemplos: Ecrã táctil (Touchscreen), Disco Rígido (HDD), Pen Drive USB, Gravador de DVD, Placa de Rede, Modem, Headset com microfone integrado.'
      ],
      practicalExamples: [
        'Digitar a resposta no teclado: Entrada.',
        'Ouvir o aviso sonoro nos auscultadores: Saída.',
        'Tocar num tablet ou copiar ficheiros para uma pen drive: Entrada e Saída (Misto).'
      ],
      comparisonNotes: 'Atenção em provas: Scanner é estritamente ENTRADA. Impressora simples é SAÍDA. Impressora Multifuncional (com scanner integrado) é ENTRADA E SAÍDA.',
      whatToMemorize: [
        'Scanner = Entrada.',
        'Plotter = Saída (impressão de grandes formatos).',
        'Touchscreen = Entrada e Saída.',
        'Pen Drive / Disco Rígido = Entrada e Saída.'
      ]
    },
    {
      subtopicId: '1.6',
      title: '1.6 Memória Principal vs Armazenamento Secundário',
      whatIs: 'A Memória Principal (RAM) é uma memória volátil e ultrarrápida que armazena temporariamente os programas e dados em execução no momento. O Armazenamento Secundário (SSD, HDD, Pen Drive) é não-volátil e mantém os dados gravados permanentemente mesmo após desligar a eletricidade.',
      purpose: 'Equilibrar velocidade de processamento com capacidade de retenção permanente de ficheiros.',
      howItWorks: 'Ao abrir um programa guardado no SSD (armazenamento), o sistema operativo carrega uma cópia para a RAM para que o CPU possa processá-la em nanossegundos.',
      keyCharacteristics: [
        'RAM: Volátil (perde o conteúdo sem energia), alta velocidade, custo por GB elevado, capacidade típica 8 GB a 32 GB.',
        'ROM: Não-volátil, apenas de leitura (ou regravável via firmware), contém rotinas de inicialização (BIOS/UEFI).',
        'SSD/HDD: Não-volátil (mantém os ficheiros), velocidade inferior à RAM, capacidade elevada (512 GB a 4 TB).'
      ],
      practicalExamples: [
        'Escrever um texto no Word sem salvar e a energia cair: o texto na RAM perde-se.',
        'Fazer "Guardar / Salvar (Ctrl+S)": o documento é transferido da RAM para o SSD e fica seguro.'
      ],
      comparisonNotes: 'Memória Primária = execução e volatilidade; Armazenamento Secundário = persistência e guarda permanente.',
      whatToMemorize: [
        'A RAM perde todos os dados ao desligar o computador (volátil).',
        'A ROM e os discos/SSDs preservam os dados sem eletricidade (não-voláteis).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Sistema Informático', explanation: 'Conjunto integrado e coordenado de Hardware, Software, Peopleware e procedimentos concebido para processar dados de forma automática.' },
    { title: 'Programa vs Aplicação', explanation: 'Um programa é uma sequência lógica de instruções executáveis pelo CPU. Uma aplicação (ou aplicativo) é um programa final desenhado para ajudar o utilizador a realizar tarefas práticas específicas (ex: escrever textos, navegar na web).' },
    { title: 'Algoritmo', explanation: 'Sequência finita, ordenada e não ambígua de passos e regras lógicas que resolve um problema específico ou executa uma tarefa.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Hardware vs Software vs Firmware',
      headers: ['Critério', 'Hardware', 'Software', 'Firmware'],
      rows: [
        ['Natureza', 'Física e tangível (pode ser tocado)', 'Lógica e intangível (instruções e programas)', 'Software gravado de forma permanente em chip'],
        ['Exemplos', 'CPU, Placa-Mãe, Teclado, Monitor, SSD', 'Windows, Word, Google Chrome, Linux', 'BIOS, UEFI, software interno de impressoras'],
        ['Alteração', 'Requer substituição física de peças', 'Instalado, atualizado e desinstalado facilmente', 'Atualizado por processo especial (Flashing)'],
        ['Dependência', 'Inútil sem programas para o instruir', 'Inútil sem circuitos físicos para o executar', 'Executa assim que a corrente elétrica é ligada']
      ]
    },
    {
      title: 'Tabela Comparativa: Dados vs Informação vs Conhecimento',
      headers: ['Elemento', 'Definição', 'Grau de Estrutura', 'Exemplo Prático'],
      rows: [
        ['Dado', 'Símbolo ou valor bruto sem contexto', 'Nenhum / Baixo', '"2026", "Menongue", "Educação"'],
        ['Informação', 'Dado processado com significado útil', 'Médio / Alto', '"Concurso Público da Educação em 2026 no Cubango"'],
        ['Conhecimento', 'Informação compreendida para tomada de decisão', 'Muito Alto', '"O candidato estuda os 12 tópicos para garantir a vaga"']
      ]
    },
    {
      title: 'Tabela de Equivalência de Unidades de Armazenamento',
      headers: ['Unidade', 'Símbolo', 'Equivalência Binária (Exata)', 'Equivalência Decimal (Aprox.)'],
      rows: [
        ['Bit', 'b', 'Menor unidade (0 ou 1)', '0 ou 1'],
        ['Byte', 'B', '8 bits', '1 Caractere'],
        ['Kilobyte', 'KB', '1.024 Bytes (2^10 B)', '~1.000 Bytes'],
        ['Megabyte', 'MB', '1.024 KB = 1.048.576 B (2^20 B)', '~1.000.000 Bytes'],
        ['Gigabyte', 'GB', '1.024 MB = 1.073.741.824 B (2^30 B)', '~1.000.000.000 Bytes'],
        ['Terabyte', 'TB', '1.024 GB = 1.099.511.627.776 B (2^40 B)', '~1.000.000.000.000 Bytes']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Guia de Conversão de Unidades de Armazenamento',
      content: `Para converter unidades no padrão binário (base 2):
• Para converter para a unidade IMEDIATAMENTE MAIOR (ex: Byte para KB, KB para MB, MB para GB): DIVIDE-SE POR 1024.
• Para converter para a unidade IMEDIATAMENTE MENOR (ex: TB para GB, GB para MB, MB para KB): MULTIPLICA-SE POR 1024.
• Para converter de Bytes para Bits: MULTIPLICA-SE POR 8.
• Para converter de Bits para Bytes: DIVIDE-SE POR 8.`,
      codeOrFormula: 'Valor_em_KB = Valor_em_Bytes ÷ 1024\nValor_em_Bytes = Valor_em_KB × 1024\nValor_em_Bits = Valor_em_Bytes × 8'
    }
  ],
  practicalExamples: [
    {
      title: 'Cálculo de Capacidade de uma Pen Drive',
      scenario: 'Um candidato tem um Pen Drive com 4 GB de espaço livre e pretende guardar ficheiros PDF de provas com tamanho médio de 2 MB cada.',
      solution: 'Passo 1: Converter a capacidade do Pen Drive para Megabytes: 4 GB × 1024 = 4096 MB.\nPasso 2: Dividir pelo tamanho de cada PDF: 4096 MB ÷ 2 MB = 2048 ficheiros.\nResposta: O Pen Drive consegue armazenar exatamente 2048 provas completas.'
    },
    {
      title: 'Conversão de Bytes para Bits',
      scenario: 'Uma palavra-passe tem 16 caracteres ASCII armazenados em memória (1 caractere = 1 Byte). Quantos bits são necessários para representá-la?',
      solution: '16 caracteres = 16 Bytes.\nComo 1 Byte = 8 bits: 16 × 8 = 128 bits.\nResposta: São necessários 128 bits.'
    }
  ],
  keyMemorizationPoints: [
    '1. Bit é a menor unidade de informação (0 ou 1); 1 Byte = 8 bits.',
    '2. 1 KB = 1024 Bytes, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.',
    '3. Hardware é a parte física (tangível); Software é a parte lógica (intangível).',
    '4. Firmware é software residente gravado permanentemente em chip ROM/Flash pelo fabricante (ex: BIOS/UEFI).',
    '5. Peopleware é o elemento humano que opera, desenvolve e mantém os sistemas informáticos.',
    '6. Periféricos de Entrada introduzem dados (Teclado, Rato, Scanner, Microfone).',
    '7. Periféricos de Saída devolvem resultados (Monitor, Impressora, Altifalantes, Plotter).',
    '8. Periféricos Mistos fazem Entrada e Saída (Touchscreen, Pen Drive, Placa de Rede, Discos).',
    '9. A memória RAM é volátil (apaga-se sem energia); SSD, HDD e ROM são não-voláteis.',
    '10. Informação é o dado depois de processado e dotado de contexto e significado.'
  ],
  summaryBulletPoints: [
    'A informática automatiza o tratamento da informação através de sistemas computacionais.',
    'A hierarquia de dados ascende de Dado -> Informação -> Conhecimento.',
    'O byte é a unidade fundamental de caracteres (8 bits agrupados).',
    'A extensão de um ficheiro (.docx, .xlsx, .pdf) orienta o sistema sobre como abri-lo.',
    'Dispositivos periféricos conectam o mundo externo à CPU para fluxo contínuo de I/O.'
  ],
  commonMistakes: [
    {
      mistake: 'Pensar que Scanner é um dispositivo de saída porque gera uma imagem visível no ecrã.',
      correction: 'O Scanner é estritamente um dispositivo de ENTRADA, pois digitaliza um documento físico e ENVIA os dados para dentro do computador.'
    },
    {
      mistake: 'Confundir a sigla "b" (bit) com "B" (Byte).',
      correction: 'Letra "b" minúscula representa bit (1/8 de byte), usada em taxas de transmissão de internet (Mbps). Letra "B" maiúscula representa Byte, usada em capacidade de armazenamento (MB/GB).'
    },
    {
      mistake: 'Afirmar que a memória ROM é volátil e se apaga ao desligar o computador.',
      correction: 'A memória ROM (Read-Only Memory) é NÃO-VOLÁTIL; ela preserva os programas de arranque (BIOS/UEFI) permanentemente.'
    },
    {
      mistake: 'Acreditar que 1 Kilobyte equivale a 1000 Bytes.',
      correction: 'Em computação binária (padrão do concurso), 1 KB equivale a exatamente 1024 Bytes (2^10).'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a diferença essencial entre Dado e Informação?',
      answer: 'Dado é um valor bruto e descontextualizado sem significado direto (ex: o número 30). Informação é o dado processado e contextualizado que transmite uma mensagem compreensível (ex: "Temperatura ambiente de 30°C").'
    },
    {
      question: 'Quantos bits existem em 4 Bytes?',
      answer: 'Como 1 Byte equivale a 8 bits, 4 Bytes contêm exatamente 4 × 8 = 32 bits.'
    },
    {
      question: 'Classifique os seguintes dispositivos: Teclado, Plotter, Ecrã Táctil e Scanner.',
      answer: 'Teclado: Entrada; Plotter: Saída; Ecrã Táctil (Touchscreen): Entrada e Saída (Misto); Scanner: Entrada.'
    },
    {
      question: 'O que é Firmware e dê um exemplo clássico num computador?',
      answer: 'Firmware é um conjunto de instruções operacionais de baixo nível gravado de forma permanente num chip de memória não-volátil (ROM/Flash). Exemplo clássico: a BIOS/UEFI da motherboard.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-1-1',
      title: 'Exercício 1: Conversão de Gigabytes para Megabytes',
      statement: 'Um disco rígido externo possui 2,5 GB de capacidade livre. Quantos Megabytes (MB) isso representa no padrão binário?',
      stepByStepSolution: [
        '1. Recordar a regra de conversão: 1 GB = 1.024 MB.',
        '2. Para converter de GB para MB (unidade menor), multiplica-se por 1.024.',
        '3. Cálculo: 2,5 × 1.024 = 2.560 MB.'
      ],
      finalAnswer: '2.560 MB',
      pedagogicalTip: 'Em provas de concurso, lembre-se que 0,5 GB é exatamente metade de 1.024, ou seja, 512 MB. Assim, 2048 + 512 = 2560 MB.'
    },
    {
      id: 'ex-1-2',
      title: 'Exercício 2: Cálculo de Capacidade em Bytes',
      statement: 'Quantos Bytes existem num ficheiro de texto simples que ocupa 8 KB de espaço?',
      stepByStepSolution: [
        '1. Recordar a equivalência: 1 KB = 1.024 Bytes.',
        '2. Para converter de KB para Bytes, multiplica-se por 1.024.',
        '3. Cálculo: 8 × 1.024 = 8.192 Bytes.'
      ],
      finalAnswer: '8.192 Bytes',
      pedagogicalTip: 'Se a questão pedisse em bits, bastaria multiplicar 8.192 por 8 = 65.536 bits.'
    }
  ],
  keywords: ['Dado', 'Informação', 'Conhecimento', 'Bit', 'Byte', 'Kilobyte', 'Megabyte', 'Gigabyte', 'Terabyte', 'Hardware', 'Software', 'Firmware', 'Peopleware', 'Periféricos', 'Memória RAM', 'ROM', 'Ficheiro', 'Pasta']
};

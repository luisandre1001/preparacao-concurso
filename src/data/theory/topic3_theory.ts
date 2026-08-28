import { StudyMaterial } from '../../types';

export const TOPIC_3_THEORY: StudyMaterial = {
  topicId: 'topico-3',
  title: 'Tópico 3 – Sistemas Operativos',
  overview: 'O software fundamental do sistema: arquitetura de kernel, gestão de processos e memória, sistemas de ficheiros, segurança e comparação detalhada entre Windows, Linux, macOS, Android e iOS.',
  introduction: `O Sistema Operativo (SO) é o software de sistema mais importante de qualquer computador ou dispositivo móvel. Ele atua como um intermediário essencial entre o hardware físico da máquina e os programas de aplicação utilizados pelo utilizador final.

Sem um sistema operativo, o utilizador teria de programar diretamente os circuitos eletrónicos para ler dados do disco ou desenhar letras no ecrã. O SO esconde a complexidade do hardware (abstração) e faz a gestão eficiente dos recursos escassos (CPU, memória RAM, disco e periféricos).

Neste tópico, o candidato estudará o núcleo do sistema (Kernel), as interfaces de utilizador (GUI e CLI), a concorrência através de processos e threads, os sistemas de ficheiros mais comuns (NTFS, FAT32, ext4), e fará uma análise comparativa dos principais sistemas operativos do mercado: Windows, Linux, macOS, Android e iOS.`,
  learningObjectives: [
    'Definir o conceito, funções vitais e objetivos primordiais de um Sistema Operativo.',
    'Diferenciar o Núcleo (Kernel) das camadas de Interface (Shell / GUI / CLI).',
    'Compreender os mecanismos de Gestão de Processos (multitarefa, estados de processo e threads).',
    'Explicar o funcionamento da Gestão de Memória e o conceito de Memória Virtual / Paginação.',
    'Identificar as características dos Sistemas de Ficheiros mais comuns (NTFS, FAT32, exFAT, ext4).',
    'Conhecer os modelos de segurança, gestão de utilizadores e permissões de acesso a ficheiros (Leitura, Escrita, Execução).',
    'Comparar criticamente os sistemas operativos líderes: Windows, Linux, macOS, Android e iOS.'
  ],
  subtopics: [
    {
      subtopicId: '3.1',
      title: '3.1 Conceito, Funções e Estrutura do Sistema Operativo (Kernel vs Shell)',
      whatIs: 'O Sistema Operativo é o conjunto integrado de programas que gere o hardware do computador e fornece uma plataforma estável e segura para a execução das aplicações de software.',
      purpose: 'Proporcionar uma interface amigável para o utilizador e gerir eficientemente a partilha de recursos do computador entre múltiplos programas concorrentes.',
      howItWorks: 'Divide-se fundamentalmente em duas camadas: o Kernel (núcleo central que opera em modo protegido/privilegiado comunicando diretamente com o hardware) e a Shell/Interface (camada externa que recebe comandos do utilizador).',
      keyCharacteristics: [
        'Kernel (Núcleo): O coração do SO. Gere o escalonamento da CPU, alocação de RAM, interrupções de hardware e comunicação entre processos.',
        'Interface Gráfica (GUI - Graphical User Interface): Permite ao utilizador interagir visualmente através de janelas, ícones, botões e menus acionados pelo rato ou toque (ex: Área de Trabalho do Windows).',
        'Interface de Linha de Comandos (CLI - Command Line Interface): Permite ao utilizador interagir digitando comandos em texto num terminal/consola (ex: CMD/PowerShell no Windows, Terminal Bash no Linux).'
      ],
      practicalExamples: [
        'Ao clicar duas vezes num ficheiro .pdf, a GUI recebe o clique, pede ao Kernel para carregar o programa leitor na RAM e reservar memória; o leitor abre no ecrã.'
      ],
      comparisonNotes: 'A GUI é mais intuitiva para utilizadores comuns; a CLI é mais rápida, consome menos recursos e é mais potente para tarefas de administração e automação.',
      whatToMemorize: [
        'O Kernel é a parte central e residente na memória que controla diretamente o hardware.',
        'As funções principais do SO são: Gestão da CPU (processos), Gestão da Memória, Gestão de Ficheiros, Gestão de Dispositivos (Drivers) e Segurança.'
      ]
    },
    {
      subtopicId: '3.2',
      title: '3.2 Gestão de Processos e Multitarefa',
      whatIs: 'Um programa é um código inerte gravado no disco; um Processo é um programa em execução na memória RAM com recursos alocados. Uma Thread (linha de execução) é uma subdivisão de um processo que pode ser executada em paralelo.',
      purpose: 'Permitir a multitarefa, ou seja, a execução concorrente de dezenas de aplicações ao mesmo tempo sem que o sistema bloqueie.',
      howItWorks: 'O Escalonador de Processos (Scheduler) da CPU distribui frações de tempo (fatias de tempo / quantum) para cada processo ativo de forma tão rápida que o utilizador tem a ilusão de execução simultânea.',
      keyCharacteristics: [
        'Estados de um Processo: Pronto (espera por CPU), Em Execução (está a usar a CPU) e Bloqueado/À Espera (espera por uma operação de disco ou rede).',
        'Multitarefa Preemptiva: O SO tem o poder de interromper um processo em execução para ceder a CPU a outro com maior prioridade.',
        'Multiprocessamento: Capacidade do SO de distribuir tarefas por múltiplos núcleos físicos de CPU (Multi-core).'
      ],
      practicalExamples: [
        'Estar a ouvir música no Spotify enquanto navega no Chrome e o antivírus faz uma verificação em segundo plano.'
      ],
      comparisonNotes: 'Processos possuem espaços de memória isolados e protegidos; threads do mesmo processo partilham o mesmo espaço de memória.',
      whatToMemorize: [
        'Programa = passivo no disco; Processo = ativo na memória RAM.',
        'Os estados fundamentais do processo são: Pronto, Executando e Bloqueado.'
      ]
    },
    {
      subtopicId: '3.3',
      title: '3.3 Gestão de Memória e Memória Virtual (Paginação)',
      whatIs: 'Mecanismo pelo qual o SO controla que partes da memória RAM são atribuídas a cada aplicação em execução.',
      purpose: 'Impedir que uma aplicação invada o espaço de memória de outra e permitir executar programas que exigem mais memória do que a RAM física instalada.',
      howItWorks: 'Quando a RAM física esgota, o SO utiliza uma área do disco rígido/SSD como extensão de memória (Ficheiro de Paginação / Swap). A memória é dividida em blocos fixos chamados "Páginas".',
      keyCharacteristics: [
        'Memória Virtual: Combinação da memória RAM física com o espaço reservado no disco (pagefile.sys no Windows ou partição Swap no Linux).',
        'Paginação: Transferência de páginas de memória inativas da RAM para o disco e vice-versa (Page In / Page Out).',
        'Thrashing (Hiperatividade de paginação): Queda abrupta de desempenho quando o computador passa mais tempo a mover dados entre o disco e a RAM do que a processar instruções.'
      ],
      practicalExamples: [
        'Ter apenas 8 GB de RAM e conseguir abrir simultaneamente vários programas pesados que juntos somam 12 GB, graças ao arquivo de paginação no SSD.'
      ],
      comparisonNotes: 'A memória virtual no disco é muito mais lenta do que a memória RAM real; serve para evitar que o computador feche aplicações por falta de memória.',
      whatToMemorize: [
        'Memória Virtual = RAM física + Espaço de Swap/Paginação no disco.',
        'Proteção de memória garante que se uma aplicação falhar (crash), o sistema operativo não desliga por completo.'
      ]
    },
    {
      subtopicId: '3.4',
      title: '3.4 Sistemas de Ficheiros (NTFS, FAT32, ext4, APFS)',
      whatIs: 'A estrutura lógica organizada que o sistema operativo utiliza para nomear, armazenar, localizar e aceder a ficheiros num suporte de armazenamento (disco, SSD, pen drive).',
      purpose: 'Organizar dados em setores e clusters, manter índices e controlar permissões de acesso.',
      howItWorks: 'O sistema grava uma tabela de alocação que associa cada nome de ficheiro aos setores físicos onde os seus bytes estão gravados.',
      keyCharacteristics: [
        'NTFS (New Technology File System): Padrão do Windows. Suporta ficheiros gigantescos (> 4 GB), encriptação nativa (BitLocker), compressão, journaling (recuperação após falhas de energia) e permissões detalhadas de utilizadores.',
        'FAT32: Sistema universal antigo suportado por quase todos os dispositivos. Limitação crítica: NÃO suporta ficheiros individuais maiores do que 4 GB nem partições maiores que 2 TB.',
        'exFAT: Evolução do FAT32 sem o limite de 4 GB, muito usado em cartões de memória SD e pen drives para troca entre Windows e Mac.',
        'ext4 (Fourth Extended Filesystem): Padrão principal nas distribuições Linux. Robusto, com suporte a journaling e alta eficiência com ficheiros grandes.',
        'APFS (Apple File System): Padrão moderno da Apple para macOS e iOS, otimizado para memórias flash e SSDs.'
      ],
      practicalExamples: [
        'Tentar copiar um filme em vídeo de 6 GB para uma pen drive formatada em FAT32 resulta num erro de "Ficheiro demasiado grande para o sistema de ficheiros de destino", mesmo que a pen drive tenha 32 GB livres. A solução é formatar em NTFS ou exFAT.'
      ],
      comparisonNotes: 'FAT32 tem compatibilidade máxima mas limite de 4 GB por ficheiro; NTFS é ideal para discos internos do Windows; ext4 é ideal para servidores Linux.',
      whatToMemorize: [
        'O limite máximo de tamanho de ficheiro individual no FAT32 é de 4 GB.',
        'NTFS suporta journaling e permissões de segurança de utilizadores no Windows.'
      ]
    },
    {
      subtopicId: '3.5',
      title: '3.5 Comparação dos Principais Sistemas Operativos (Windows, Linux, macOS, Android, iOS)',
      whatIs: 'Análise das famílias de sistemas operativos que dominam o mercado de computadores pessoais, servidores e dispositivos móveis.',
      purpose: 'Permitir a escolha adequada do ambiente de software em escolas, administrações públicas e postos de trabalho.',
      howItWorks: 'Cada sistema tem arquiteturas de kernel, licenças de utilização e ecossistemas próprios.',
      keyCharacteristics: [
        'Microsoft Windows: Sistema operativo proprietário de código fechado mais utilizado no mundo em computadores desktop/laptops. Grande compatibilidade de software e jogos.',
        'Linux: Sistema operativo de código aberto (Open Source) baseado no kernel Linux criado por Linus Torvalds. Gratuito, altamente seguro e dominante em servidores e supercomputadores. Distribuições populares: Ubuntu, Debian, Fedora, Red Hat.',
        'macOS: Sistema operativo proprietário da Apple para computadores Mac. Baseado em Unix, famoso pela estabilidade, segurança e integração com o ecossistema Apple.',
        'Android: Sistema operativo móvel da Google baseado no kernel Linux, de código aberto, líder em smartphones e tablets a nível mundial.',
        'iOS: Sistema operativo móvel proprietário da Apple exclusivo para iPhone e iPad, com alto foco em segurança e desempenho.'
      ],
      practicalExamples: [
        'Usar Windows no computador da secretaria da escola; usar Ubuntu Linux no servidor central da província; usar Android no smartphone dos professores.'
      ],
      comparisonNotes: 'Linux é de código aberto e livre para modificar; Windows e macOS são proprietários e comerciais com licenças pagas.',
      whatToMemorize: [
        'Linux é código aberto (Open Source); Android utiliza o Kernel Linux.',
        'Windows domina os computadores pessoais; Linux domina a maioria dos servidores web mundiais.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Driver de Dispositivo (Controlador)', explanation: 'Software específico que ensina o sistema operativo a comunicar corretamente com uma peça de hardware (ex: driver de impressora, driver de placa gráfica).' },
    { title: 'Plug and Play (PnP)', explanation: 'Tecnologia que permite ao sistema operativo reconhecer, configurar e instalar automaticamente um novo periférico assim que este é ligado (ex: rato USB).' },
    { title: 'Permissões de Ficheiros (rwx)', explanation: 'Regras de segurança que definem quem pode Ler (Read - r), Escrever/Modificar (Write - w) e Executar (Execute - x) um determinado ficheiro ou diretório.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Principais Sistemas Operativos',
      headers: ['Sistema Operativo', 'Desenvolvedor', 'Tipo de Licença', 'Segmento Principal', 'Base de Kernel'],
      rows: [
        ['Microsoft Windows', 'Microsoft', 'Proprietário (Código Fechado)', 'Computadores Pessoais e Escritório', 'Kernel Windows NT'],
        ['GNU/Linux (Ubuntu/Debian)', 'Comunidade / Linus Torvalds', 'Open Source (Código Aberto / GPL)', 'Servidores, Supercomputadores, PCs', 'Kernel Monolítico Linux'],
        ['macOS', 'Apple Inc.', 'Proprietário (Hardware Apple)', 'Computadores Pessoais / Profissionais', 'Kernel XNU / Base Unix'],
        ['Android', 'Google / OHA', 'Open Source (Parcialmente Aberto)', 'Smartphones, Tablets, Smart TVs', 'Kernel Linux'],
        ['iOS', 'Apple Inc.', 'Proprietário (Exclusivo Apple)', 'Smartphones iPhone e Tablets iPad', 'Base Unix / Darwin']
      ]
    },
    {
      title: 'Tabela Comparativa: Sistemas de Ficheiros',
      headers: ['Sistema de Ficheiros', 'Limite Máx. Ficheiro', 'Journaling (Segurança)', 'Compatibilidade Principal'],
      rows: [
        ['FAT32', '4 GB', 'Não', 'Universal (Windows, Mac, Linux, TVs, Carros)'],
        ['NTFS', '16 TB+', 'Sim', 'Padrão nativo do Windows'],
        ['exFAT', '16 EB (Quase ilimitado)', 'Não', 'Excelente para Pen Drives entre Windows e Mac'],
        ['ext4', '16 TB', 'Sim', 'Padrão nativo do Linux']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Estrutura de Controlo de Utilizadores e Segurança',
      content: `Os sistemas operativos modernos implementam o princípio do menor privilégio:
• Administrador (Windows) / Root (Linux/Unix): Possui controlo total sobre o sistema, podendo instalar programas, alterar configurações globais e aceder a todos os ficheiros.
• Utilizador Padrão (Comum): Pode utilizar as aplicações instaladas e guardar os seus ficheiros na sua própria pasta de perfil, mas não pode alterar o sistema nem aceder a pastas privadas de outros utilizadores sem autorização expressa.`,
      codeOrFormula: 'No Linux: chmod 755 script.sh (Leitura/Escrita/Execução para dono, Leitura/Execução para grupo e outros)'
    }
  ],
  practicalExamples: [
    {
      title: 'Resolução de Conflito de Formatação de Pen Drive',
      scenario: 'Um professor de informática precisa de transferir um vídeo didático com 5,2 GB da sua máquina com Windows para o portátil da escola. Ao tentar copiar para uma pen drive de 16 GB, recebe mensagem de erro.',
      solution: '1. Diagnóstico: A pen drive está formatada em FAT32, cujo limite máximo por ficheiro é de 4 GB.\n2. Resolução: Fazer backup dos ficheiros da pen drive, clicar com o botão direito na unidade e escolher "Formatar" -> selecionar "NTFS" ou "exFAT" -> confirmar.\n3. O vídeo de 5,2 GB é agora copiado com sucesso.'
    }
  ],
  keyMemorizationPoints: [
    '1. O Sistema Operativo gere os recursos de hardware e serve de intermediário com as aplicações.',
    '2. O Kernel é o núcleo do SO que opera em modo protegido com acesso direto ao hardware.',
    '3. GUI é interface gráfica (janelas e ícones); CLI é linha de comandos de texto.',
    '4. Programa é estático no disco; Processo é o programa ativo em execução na RAM.',
    '5. Os três estados básicos do processo são: Pronto, Execução e Bloqueado.',
    '6. Memória Virtual utiliza uma parte do disco rígido/SSD (arquivo de paginação/swap) como extensão da RAM.',
    '7. O sistema FAT32 tem como limitação crítica o tamanho máximo de 4 GB por ficheiro.',
    '8. NTFS é o sistema de ficheiros padrão do Windows e suporta segurança, journaling e ficheiros grandes.',
    '9. Linux é um sistema de código aberto (Open Source) gratuito e altamente utilizado em servidores.',
    '10. Android é baseado no kernel Linux; iOS e macOS são proprietários da Apple baseados em Unix.'
  ],
  summaryBulletPoints: [
    'O sistema operativo é a espinha dorsal de software do computador.',
    'O escalonador de CPU permite a multitarefa distribuindo fatias de tempo milissegundo a milissegundo.',
    'A memória virtual garante a continuidade das operações mesmo perante a escassez de RAM física.',
    'A gestão de permissões protege a integridade dos dados contra acessos não autorizados.'
  ],
  commonMistakes: [
    {
      mistake: 'Achar que o Android não tem relação com o Linux.',
      correction: 'O sistema operativo Android é construído diretamente sobre o Kernel do Linux.'
    },
    {
      mistake: 'Pensar que a Memória Virtual substitui a necessidade de ter memória RAM.',
      correction: 'A memória virtual no disco é milhares de vezes mais lenta que a RAM física; ela apenas evita o encerramento forçado de programas, mas não substitui a velocidade da RAM.'
    },
    {
      mistake: 'Confundir Sistema Operativo com Processador de Texto.',
      correction: 'O Windows/Linux é um Sistema Operativo (Software de Sistema); o Microsoft Word/Writer é uma Aplicação (Software Aplicativo).'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a diferença entre a GUI (Interface Gráfica) e a CLI (Linha de Comandos)?',
      answer: 'A GUI utiliza elementos visuais intuitivos (janelas, botões, ícones acionados por rato/toque), enquanto a CLI baseia-se exclusivamente em texto onde o utilizador digita comandos numa consola/terminal.'
    },
    {
      question: 'Por que razão não é possível copiar um ficheiro de 5 GB para uma pen drive formatada no sistema FAT32?',
      answer: 'Porque a especificação técnica do sistema de ficheiros FAT32 impõe um limite máximo inultrapassável de 4 GB (4.294.967.295 bytes) para qualquer ficheiro individual.'
    },
    {
      question: 'O que significa dizer que o Linux é um software Open Source?',
      answer: 'Significa que o seu código-fonte é aberto e público, permitindo que qualquer pessoa o estude, modifique, aprimore e redistribua livremente sem pagar licenças proprietárias.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-3-1',
      title: 'Exercício 1: Identificação de Funções do Sistema Operativo',
      statement: 'Qual das seguintes opções NÃO é uma função direta do Sistema Operativo?\nA) Gestão de processos e escalonamento de CPU\nB) Criação de fórmulas de cálculo salarial em folhas de cálculo\nC) Gestão da memória primária e virtual\nD) Gestão do sistema de ficheiros e permissões de acesso',
      stepByStepSolution: [
        '1. Avaliar as opções A, C e D: todas são funções nucleares do Sistema Operativo.',
        '2. A opção B (cálculo de fórmulas de folha de cálculo) é uma tarefa realizada por um software aplicativo específico (como o Microsoft Excel ou LibreOffice Calc).',
        '3. Portanto, a opção B não é função direta do SO.'
      ],
      finalAnswer: 'Opção B',
      pedagogicalTip: 'Distinguir sempre Software de Sistema (SO) de Software Aplicativo (Word, Excel, Navegadores).'
    }
  ],
  keywords: ['Sistema Operativo', 'Kernel', 'Shell', 'GUI', 'CLI', 'Processos', 'Threads', 'Multitarefa', 'Memória Virtual', 'Paginação', 'NTFS', 'FAT32', 'ext4', 'Windows', 'Linux', 'macOS', 'Android', 'iOS', 'Drivers', 'Permissões']
};

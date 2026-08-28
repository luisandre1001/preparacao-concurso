import { StudyMaterial } from '../../types';

export const TOPIC_6_THEORY: StudyMaterial = {
  topicId: 'topico-6',
  title: 'Tópico 6 – Internet, Serviços Web e Segurança Digital',
  overview: 'Arquitetura da Internet e da Web, protocolos de rede (HTTP, HTTPS, DNS, FTP, SMTP), serviços em nuvem, e proteção contra ameaças digitais (Malware, Phishing, Ransomware, Engenharia Social).',
  introduction: `A Internet transformou a comunicação global, a educação e a administração pública. No entanto, é muito comum encontrar candidatos que confundem conceitos fundamentais, como "Internet" e "World Wide Web (Web)", ou "Navegador Web" e "Motor de Pesquisa".

Neste tópico, o candidato aprenderá a anatomia completa de um URL, a resolução de nomes pelo DNS, a encriptação de tráfego com HTTPS/SSL/TLS, os serviços de correio eletrónico e computação em nuvem (Cloud Computing).

Além disso, estudaremos a fundo a **Segurança da Informação**: os tipos de código malicioso (Vírus, Worms, Trojans, Ransomware, Spyware), ataques por Engenharia Social e Phishing, e as melhores práticas de autenticação (palavras-passe fortes e Autenticação Multifator - MFA).`,
  learningObjectives: [
    'Distinguir com precisão técnica Internet (infraestrutura global de redes) de World Wide Web (sistema de hipertexto/páginas).',
    'Diferenciar Navegador Web (software cliente) de Motor de Pesquisa (serviço de indexação e busca).',
    'Desmontar e identificar as partes de um URL (Protocolo, Subdomínio, Domínio, TLD, Porta, Caminho e Parâmetros).',
    'Explicar o papel do DNS (Domain Name System) e a diferença entre HTTP e HTTPS (porta 80 vs porta 443 com TLS/SSL).',
    'Compreender os conceitos de Upload, Download, Streaming, Cookies de sessão e Memória Cache do navegador.',
    'Conhecer os modelos de Cloud Computing (SaaS, PaaS, IaaS) e serviços em nuvem (Google Drive, OneDrive).',
    'Identificar e neutralizar ameaças à segurança: Phishing, Ransomware, Vírus, Trojans, Spyware e Engenharia Social.',
    'Aplicar mecanismos de proteção: Antivírus, Firewall, palavras-passe robustas e Autenticação Multifator (MFA/2FA).'
  ],
  subtopics: [
    {
      subtopicId: '6.1',
      title: '6.1 Internet vs World Wide Web (WWW) e Navegadores vs Motores de Pesquisa',
      whatIs: 'A Internet é a infraestrutura física e lógica mundial que interliga milhões de computadores e redes privadas/públicas através do protocolo TCP/IP. A World Wide Web (WWW ou Web) é apenas UM dos muitos serviços que rodam sobre a Internet, baseado em páginas de hipertexto (HTML), links e multimédia.',
      purpose: 'Permitir a comunicação global e o acesso universal a documentos interligados.',
      howItWorks: 'A Internet fornece os cabos submarinos, satélites, routers e protocolos; a Web fornece as páginas acedidas via protocolo HTTP/HTTPS.',
      keyCharacteristics: [
        'Outros serviços da Internet que NÃO são a Web: E-mail (SMTP/IMAP), Transferência de Ficheiros (FTP), Voz sobre IP (VoIP), Jogos online, Acesso remoto (SSH/Telnet).',
        'Navegador Web (Browser): O programa instalado no computador/telemóvel que solicita, interpreta e exibe páginas Web em HTML. Exemplos: Google Chrome, Mozilla Firefox, Microsoft Edge, Apple Safari, Opera.',
        'Motor de Pesquisa (Search Engine): Um site/serviço na Internet com robôs de busca (web crawlers) que indexa milhares de milhões de páginas e permite pesquisar palavras-chave. Exemplos: Google, Bing, Yahoo!, DuckDuckGo.'
      ],
      practicalExamples: [
        'O utilizador abre o programa Google Chrome (Navegador), digita a morada google.com e pesquisa por "Edital do Concurso" no campo de busca (Motor de Pesquisa).'
      ],
      comparisonNotes: 'O Chrome é o programa no seu computador; o Google Search é o site na Internet. A Internet existia antes da Web (criada por Tim Berners-Lee em 1989).',
      whatToMemorize: [
        'Internet = Rede física mundial; Web = Serviço de páginas e hipertexto que funciona sobre a Internet.',
        'Navegador é o programa (software); Motor de busca é o site indexador de pesquisas.'
      ]
    },
    {
      subtopicId: '6.2',
      title: '6.2 Anatomia de um URL, Domínio, Endereço IP e DNS',
      whatIs: 'URL (Uniform Resource Locator) é o endereço eletrónico completo que identifica unicamente um recurso na Web.',
      purpose: 'Localizar ficheiros, páginas e serviços na rede mundial de computadores.',
      howItWorks: 'O utilizador digita um URL com nomes amigáveis; o servidor DNS (Domain Name System) traduz esse nome para o Endereço IP numérico do servidor.',
      keyCharacteristics: [
        'Estrutura de um URL: https://www.educacao.gov.ao:443/concurso/index.html\n• https:// = Protocolo de comunicação seguro.\n• www = Subdomínio padrão.\n• educacao = Nome do domínio.\n• .gov.ao = Domínio de Topo (TLD) e código de país (ao = Angola; gov = governo).\n• :443 = Porta de comunicação (443 para HTTPS, 80 para HTTP).\n• /concurso/ = Caminho da pasta no servidor.\n• index.html = Nome do ficheiro pretendido.',
        'DNS (Domain Name System): O "catálogo telefónico" da Internet. Traduz nomes de domínio como "google.com" para endereços IP como "142.250.190.46".',
        'Endereço IP (Internet Protocol): Identificador numérico único de cada dispositivo conectado à rede (ex: IPv4 192.168.1.1 ou IPv6 2001:db8::1).'
      ],
      practicalExamples: [
        'Ao digitar no navegador "governo.gov.ao", o computador consulta o servidor DNS local, recebe o IP correspondente e estabelece ligação com o servidor do governo.'
      ],
      comparisonNotes: 'Os seres humanos memorizam nomes de domínio (URL); os computadores e routers comunicam exclusivamente através de endereços IP.',
      whatToMemorize: [
        'DNS traduz nomes de domínio legíveis em endereços IP numéricos.',
        'O código de país de Angola na Internet é .ao (Portugal é .pt).'
      ]
    },
    {
      subtopicId: '6.3',
      title: '6.3 Protocolos Fundamentais da Internet (HTTP, HTTPS, FTP, SMTP, IMAP)',
      whatIs: 'Conjunto formal de regras, formatos e convenções que permitem a computadores diferentes comunicar entre si.',
      purpose: 'Padronizar a troca de páginas, envio de e-mails e transferência de ficheiros.',
      howItWorks: 'Cada serviço utiliza um protocolo específico operando em portas de rede padronizadas.',
      keyCharacteristics: [
        'HTTP (HyperText Transfer Protocol - Porta 80): Protocolo de transferência de hipertexto sem encriptação (dados trafegam em texto claro).',
        'HTTPS (HTTP Secure - Porta 443): Versão segura do HTTP com camada de encriptação SSL/TLS. Protege palavras-passe e cartões de crédito exibindo um cadeado no navegador.',
        'FTP (File Transfer Protocol - Portas 20/21): Protocolo dedicado para transferência e envio de ficheiros grandes entre cliente e servidor.',
        'SMTP (Simple Mail Transfer Protocol - Porta 25/587): Protocolo utilizado para ENVIAR correio eletrónico (e-mail).',
        'IMAP (Internet Message Access Protocol - Porta 143/993) e POP3 (Porta 110/995): Protocolos utilizados para RECEBER/consultar correio eletrónico.'
      ],
      practicalExamples: [
        'Ao aceder ao banco online, o site obriga o uso de HTTPS com cadeado verde para impedir que pessoas na mesma rede Wi-Fi espiem a sua palavra-passe.'
      ],
      comparisonNotes: 'SMTP envia e-mails (S de "Saída" / Send); POP3 e IMAP recebem e-mails.',
      whatToMemorize: [
        'HTTPS utiliza encriptação SSL/TLS na porta 443.',
        'SMTP = Envio de e-mail; POP3/IMAP = Receção de e-mail.',
        'FTP = Transferência de ficheiros.'
      ]
    },
    {
      subtopicId: '6.4',
      title: '6.4 Upload, Download, Streaming, Cookies e Memória Cache',
      whatIs: 'Termos fundamentais relativos ao fluxo de dados e à experiência de navegação na Web.',
      purpose: 'Otimizar o tráfego e permitir a interação dinâmica entre utilizadores e servidores.',
      howItWorks: 'Os dados são transferidos em pacotes através da ligação de rede.',
      keyCharacteristics: [
        'Download: Transferência de dados a partir de um servidor remoto na Internet para o computador local.',
        'Upload: Transferência de dados do computador local para um servidor na Internet (ex: enviar o currículo em PDF).',
        'Streaming: Tecnologia que permite reproduzir áudio ou vídeo em tempo real enquanto é transferido, sem necessidade de descarregar o ficheiro completo antes de começar.',
        'Cookies: Pequenos ficheiros de texto guardados pelo navegador no computador do utilizador para lembrar preferências, sessões de login e carrinhos de compras.',
        'Cache do Navegador: Cópia temporária de imagens e ficheiros de sites visitados guardada no disco local para acelerar carregamentos futuros da mesma página.'
      ],
      practicalExamples: [
        'Submeter o formulário de candidatura ao concurso com o Bilhete de Identidade em anexo: Operação de Upload.\nDescarregar o edital em PDF: Operação de Download.'
      ],
      comparisonNotes: 'Limpar a cache liberta espaço em disco e força o navegador a baixar a versão mais recente do site.',
      whatToMemorize: [
        'Upload = do computador para a nuvem; Download = da nuvem para o computador.',
        'Cookies guardam preferências e sessões de login; Cache guarda imagens e elementos para acelerar a navegação.'
      ]
    },
    {
      subtopicId: '6.5',
      title: '6.5 Segurança Digital: Malware, Phishing, Ransomware e Proteção',
      whatIs: 'Conjunto de medidas, tecnologias e boas práticas destinadas a proteger computadores, redes e dados contra ataques cibernéticos e acessos não autorizados.',
      purpose: 'Garantir os três pilares da Segurança da Informação: Confidencialidade, Integridade e Disponibilidade (Tríade CID).',
      howItWorks: 'Ataques exploram vulnerabilidades humanas (Engenharia Social) ou falhas de software para infectar sistemas.',
      keyCharacteristics: [
        'Malware (Malicious Software): Termo genérico que engloba qualquer software malicioso.',
        'Vírus: Código que se anexa a ficheiros legítimos e necessita da ação do utilizador (executar o ficheiro) para se propagar.',
        'Worm (Verme): Propaga-se de forma autónoma e automática através de vulnerabilidades de rede, sem necessitar de ação humana nem de ficheiro hospedeiro.',
        'Trojan (Cavalo de Troia): Programa aparentemente útil e inofensivo (ex: um jogo ou protetor de tela) que, ao ser executado, abre portas secretas (backdoors) para atacantes.',
        'Ransomware: Malware que encripta os ficheiros da vítima e exige o pagamento de um resgate (normalmente em criptomoedas) para fornecer a chave de desencriptação.',
        'Spyware / Keylogger: Malware que espia as atividades do utilizador ou grava todas as teclas premidas no teclado para roubar palavras-passe.',
        'Phishing: Técnica de Engenharia Social que utiliza e-mails, SMS ou sites falsos (muito semelhantes a bancos ou ministérios) para enganar a vítima e fazê-la fornecer dados confidenciais.',
        'Autenticação Multifator (MFA / 2FA): Método de segurança que exige duas ou mais provas de identidade diferentes (ex: Palavra-passe + Código SMS no telemóvel).'
      ],
      practicalExamples: [
        'Receber um e-mail com o assunto "URGENTE: A sua conta bancária foi bloqueada, clique aqui" que redireciona para um site falso do banco: Ataque clássico de Phishing.'
      ],
      comparisonNotes: 'O vírus precisa de um hospedeiro e de clique do utilizador; o Worm propaga-se sozinho pela rede sem hospedeiro.',
      whatToMemorize: [
        'Ransomware = sequestro de dados por encriptação com pedido de resgate.',
        'Phishing = pescaria de dados através de mensagens falsas e engenharia social.',
        'MFA (2FA) = Autenticação de dois fatores (ex: Palavra-passe + Código gerado no smartphone).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Firewall', explanation: 'Dispositivo ou software de segurança que monitoriza e controla todo o tráfego de rede de entrada e saída, bloqueando acessos não autorizados de acordo com regras de segurança.' },
    { title: 'Computação em Nuvem (Cloud Computing)', explanation: 'Fornecimento de serviços de computação (servidores, armazenamento, bases de dados, software) pela Internet, dividindo-se em SaaS (Software as a Service, ex: Google Docs), PaaS (Platform as a Service) e IaaS (Infrastructure as a Service).' },
    { title: 'Engenharia Social', explanation: 'Técnica de manipulação psicológica que explora a confiança, curiosidade ou medo do ser humano para obter informações confidenciais ou induzir a vítima a executar ações inseguras.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Tipos de Ameaças e Malware',
      headers: ['Ameaça', 'Mecanismo de Ação', 'Depende de Ação do Utilizador?', 'Objetivo Principal'],
      rows: [
        ['Vírus', 'Anexa-se a ficheiros executáveis legítimos', 'Sim (necessita de execução)', 'Danificar o sistema ou corromper dados'],
        ['Worm', 'Propaga-se automaticamente via rede', 'Não (totalmente autónomo)', 'Esgotar largura de banda e infectar redes'],
        ['Trojan', 'Disfarça-se de programa útil', 'Sim (utilizador instala voluntariamente)', 'Abrir portas secretas (Backdoor)'],
        ['Ransomware', 'Encripta ficheiros com chave secreta', 'Misto (clique em anexo/link)', 'Extorsão financeira (resgate)'],
        ['Spyware/Keylogger', 'Grava ecrãs e teclas digitadas', 'Misto (instalado silenciosamente)', 'Espionagem e roubo de credenciais'],
        ['Phishing', 'Mensagens e páginas falsas convincentes', 'Sim (vítima digita os dados)', 'Fraude e roubo de contas']
      ]
    },
    {
      title: 'Tabela Comparativa: Protocolos Web e de E-mail',
      headers: ['Protocolo', 'Significado', 'Porta Padrão', 'Função'],
      rows: [
        ['HTTP', 'HyperText Transfer Protocol', '80', 'Transferência de páginas web sem encriptação'],
        ['HTTPS', 'HTTP Secure (com TLS/SSL)', '443', 'Navegação web segura com encriptação de dados'],
        ['FTP', 'File Transfer Protocol', '20 e 21', 'Transferência e gestão de ficheiros'],
        ['SMTP', 'Simple Mail Transfer Protocol', '25 / 587', 'Envio de mensagens de correio eletrónico'],
        ['POP3', 'Post Office Protocol v3', '110 / 995', 'Receção/Download de e-mails da caixa de correio'],
        ['IMAP', 'Internet Message Access Protocol', '143 / 993', 'Consulta e sincronização de e-mails no servidor']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Boas Práticas de Criação de Palavras-Passe e Navegação Segura',
      content: `1. Requisitos para uma Palavra-Passe Robusta:
   • Mínimo de 12 a 16 caracteres.
   • Combinação de Letras Maiúsculas (A-Z), Minúsculas (a-z), Números (0-9) e Símbolos especiais (!@#$%&*).
   • Não conter nomes próprios, datas de nascimento ou sequências óbvias (ex: 123456, admin).
   • Não reutilizar a mesma palavra-passe em múltiplos serviços.
2. Identificação de Navegação Segura (HTTPS):
   • Verificar a presença do prefixo "https://" e do ícone do cadeado de segurança na barra de endereço.
   • Clicar no cadeado para verificar se o Certificado Digital SSL/TLS foi emitido para a entidade legítima.
3. Ativação de Autenticação Multifator (MFA/2FA):
   • Garante que mesmo que a sua palavra-passe seja roubada, o atacante não consegue aceder sem o código do segundo fator enviado para o seu dispositivo físico.`,
      codeOrFormula: 'Tríade CID = Confidencialidade + Integridade + Disponibilidade'
    }
  ],
  practicalExamples: [
    {
      title: 'Identificação de Tentativa de Phishing',
      scenario: 'Um candidato recebe um SMS a dizer: "O seu acesso à prova foi cancelado! Clique no link http://concursocubango-educacao-verificar.xyz para regularizar o seu BI imediatamente".',
      solution: '1. Análise: A mensagem apela ao medo e à urgência (Engenharia Social).\n2. O link utiliza protocolo inseguro HTTP (sem S) e um domínio suspeito (.xyz) diferente do domínio oficial do governo (.gov.ao).\n3. Decisão: Não clicar no link, não fornecer qualquer dado e eliminar a mensagem imediatamente.'
    }
  ],
  keyMemorizationPoints: [
    '1. A Internet é a rede física mundial; a Web (WWW) é o serviço de páginas que funciona sobre a Internet.',
    '2. O DNS converte nomes de domínio amigáveis (ex: google.com) em endereços IP numéricos.',
    '3. HTTPS opera na porta 443 e utiliza encriptação SSL/TLS para proteger o tráfego.',
    '4. SMTP serve para ENVIAR e-mails; POP3 e IMAP servem para RECEBER e-mails.',
    '5. Upload envia do computador para a rede; Download transfere da rede para o computador.',
    '6. Ransomware encripta ficheiros e exige pagamento de resgate para a devolução.',
    '7. Phishing utiliza mensagens falsas e engenharia social para roubar dados de utilizadores.',
    '8. Worm propaga-se de forma autónoma pela rede sem precisar de hospedeiro ou de clique da vítima.',
    '9. O Cavalo de Troia (Trojan) disfarça-se de programa legítimo para abrir portas traseiras (backdoors).',
    '10. A Autenticação Multifator (MFA/2FA) adiciona uma segunda camada de segurança obrigatória.'
  ],
  summaryBulletPoints: [
    'A Internet é a espinha dorsal de comunicação e serviços da sociedade moderna.',
    'A World Wide Web baseia-se na arquitetura cliente-servidor através de navegadores e URLs.',
    'A segurança digital exige vigilância constante contra fraudes de engenharia social e malware.',
    'A utilização de HTTPS, palavras-passe robustas e MFA é obrigatória para proteger dados sensíveis.'
  ],
  commonMistakes: [
    {
      mistake: 'Achar que Internet e Web (WWW) são a mesma coisa.',
      correction: 'A Internet é a infraestrutura de rede global; a Web é apenas uma das muitas aplicações que rodam sobre a Internet (ao lado de e-mail, FTP, streaming, etc.).'
    },
    {
      mistake: 'Pensar que o Google Chrome é um motor de pesquisa.',
      correction: 'O Google Chrome é um Navegador Web (software cliente instalado na máquina); o serviço Google Search é o motor de pesquisa.'
    },
    {
      mistake: 'Acreditar que um Worm necessita que o utilizador abra um ficheiro infectado.',
      correction: 'O Worm (verme) propaga-se de forma 100% autónoma através de portas abertas e vulnerabilidades de rede, sem nenhuma ação do utilizador.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a função do servidor DNS na navegação na Internet?',
      answer: 'O servidor DNS (Domain Name System) funciona como um catálogo que traduz nomes de domínio amigáveis e fáceis de memorizar (ex: www.educacao.gov.ao) nos correspondentes endereços IP numéricos dos servidores (ex: 192.0.2.1).'
    },
    {
      question: 'Explique a diferença de funcionamento entre os protocolos SMTP e IMAP.',
      answer: 'O protocolo SMTP (Simple Mail Transfer Protocol) é utilizado exclusivamente para o envio e encaminhamento de mensagens de e-mail. O protocolo IMAP (Internet Message Access Protocol) é utilizado para aceder, ler e sincronizar as mensagens recebidas na caixa de correio do servidor.'
    },
    {
      question: 'O que caracteriza um ataque de Ransomware?',
      answer: 'Um ataque de Ransomware caracteriza-se pela infeção do computador por um malware que encripta (bloqueia) os ficheiros do utilizador com uma chave criptográfica forte, exigindo o pagamento de uma quantia financeira (resgate) para o restabelecimento do acesso aos dados.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-6-1',
      title: 'Exercício 1: Identificação de Componentes de um URL',
      statement: 'No endereço "https://portal.educacao.gov.ao/documentos/edital2026.pdf", qual elemento representa o protocolo de comunicação e qual representa o recurso específico solicitado?',
      stepByStepSolution: [
        '1. O protocolo de comunicação vem no início antes dos dois pontos e barras: "https" (HTTP Seguro).',
        '2. O domínio completo do servidor é "portal.educacao.gov.ao".',
        '3. O caminho no servidor é "/documentos/".',
        '4. O recurso final específico solicitado é o ficheiro "edital2026.pdf".'
      ],
      finalAnswer: 'Protocolo: HTTPS | Recurso solicitado: edital2026.pdf',
      pedagogicalTip: 'Em questões de concurso, identifique sempre os delimitadores: :// (protocolo), / (pastas e caminho) e a extensão final (.pdf).'
    }
  ],
  keywords: ['Internet', 'World Wide Web', 'WWW', 'Navegador Web', 'Motor de Pesquisa', 'URL', 'Domínio', 'Endereço IP', 'DNS', 'HTTP', 'HTTPS', 'FTP', 'SMTP', 'IMAP', 'Upload', 'Download', 'Streaming', 'Cookies', 'Malware', 'Vírus', 'Worm', 'Trojan', 'Ransomware', 'Phishing', 'MFA', 'Firewall']
};

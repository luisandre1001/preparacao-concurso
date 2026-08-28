import { StudyMaterial } from '../../types';

export const TOPIC_7_THEORY: StudyMaterial = {
  topicId: 'topico-7',
  title: 'Tópico 7 – Redes de Computadores',
  overview: 'Conceito e finalidades das redes, classificação geográfica (PAN, LAN, WLAN, MAN, WAN), topologias físicas, equipamentos de interconexão (Router, Switch, Hub), e protocolos fundamentais (TCP/IP, DHCP, DNS, IPv4 vs IPv6).',
  introduction: `Uma rede de computadores consiste num conjunto de nós (computadores, servidores, impressoras, smartphones) interligados por meios de transmissão físicos (cabos de par trançado, fibra ótica) ou sem fios (ondas de rádio Wi-Fi, micro-ondas, satélites), com o objetivo de partilhar recursos (dados, impressoras, internet) e permitir a comunicação em tempo real.

O modelo arquitetural dominante em todas as redes do planeta é a **família de protocolos TCP/IP**, complementada pelo modelo de referência teórico OSI de 7 camadas.

Neste tópico, o candidato aprenderá a classificar as redes pela sua extensão geográfica, a desenhar e analisar as topologias físicas de rede, a compreender a função exata de cada equipamento de rede e a dominar os conceitos de endereçamento IP, máscara de sub-rede, endereços MAC, Gateway predefinido, DHCP e portas TCP/UDP.`,
  learningObjectives: [
    'Classificar redes pela abrangência geográfica: PAN (Pessoal), LAN (Local), WLAN (Sem Fios Local), MAN (Metropolitana) e WAN (Mundial/Ampla).',
    'Analisar as principais Topologias de Rede: Estrela (padrão atual), Barramento (Bus), Anel (Ring), Malha (Mesh) e Híbrida.',
    'Diferenciar as funções dos equipamentos de interconexão: Hub (repetidor cego em broadcast), Switch (comutador inteligente via endereço MAC) e Router (encaminhador de pacotes via endereço IP).',
    'Conhecer outros dispositivos: Modem, Ponto de Acesso (Access Point), Repetidor de Sinal, Bridge e Placa de Rede (NIC).',
    'Dominar o Endereçamento Lógico (IPv4 com 32 bits vs IPv6 com 128 bits) e o Endereçamento Físico (Endereço MAC com 48 bits gravado na fábrica).',
    'Explicar o papel do protocolo DHCP (atribuição automática de IPs) e do Gateway Predefinido.',
    'Comparar o protocolo orientado à conexão TCP (confiável com confirmação de entrega) com o protocolo não-orientado UDP (rápido para streaming e jogos).'
  ],
  subtopics: [
    {
      subtopicId: '7.1',
      title: '7.1 Classificação Geográfica das Redes (PAN, LAN, WLAN, MAN, WAN)',
      whatIs: 'A categorização das redes em função da distância física e da área territorial abrangida pela infraestrutura de comunicação.',
      purpose: 'Adequar a tecnologia de cabeamento, equipamentos e protocolos à dimensão do ambiente.',
      howItWorks: 'Desde o alcance de poucos metros ao redor do corpo humano até redes que cruzam continentes e oceanos.',
      keyCharacteristics: [
        'PAN (Personal Area Network - Rede de Área Pessoal): Abrange poucos metros (1 a 10 m). Ex: Conexão Bluetooth entre um smartphone e um relógio smartwatch ou auriculares sem fios.',
        'LAN (Local Area Network - Rede de Área Local): Abrange um espaço físico restrito e privado (um quarto, uma sala de aula, um edifício ou uma escola inteira). Altas velocidades (100 Mbps a 10 Gbps).',
        'WLAN (Wireless LAN): Rede local sem fios, habitualmente baseada no padrão IEEE 802.11 (Wi-Fi).',
        'MAN (Metropolitan Area Network - Rede de Área Metropolitana): Abrange uma cidade inteira ou um grande campus universitário interligado (ex: a rede que interliga todas as escolas públicas do município de Menongue).',
        'WAN (Wide Area Network - Rede de Longa Distância / Ampla): Abrange países, continentes ou o globo inteiro. A própria INTERNET é o maior exemplo de rede WAN do mundo.'
      ],
      practicalExamples: [
        'Ligar o telefone ao rádio do carro via Bluetooth: PAN.\nA rede de computadores da sala de informática da escola: LAN (ou WLAN se for Wi-Fi).\nA rede de interligação entre todas as repartições do Governo Provincial do Cubango na província: MAN.\nA ligação de telecomunicações entre Menongue, Luanda e Lisboa: WAN.'
      ],
      comparisonNotes: 'Ordem crescente de extensão: PAN < LAN / WLAN < MAN < WAN.',
      whatToMemorize: [
        'PAN = Pessoal (Bluetooth); LAN = Local (Escola/Edifício); MAN = Cidade/Metropolitana; WAN = Ampla/Global (Internet).'
      ]
    },
    {
      subtopicId: '7.2',
      title: '7.2 Topologias de Rede (Estrela, Barramento, Anel, Malha e Híbrida)',
      whatIs: 'O arranjo físico e a disposição geométrica dos cabos e nós que compõem a rede.',
      purpose: 'Definir o caminho por onde os sinais elétricos ou óticos transitam e como a rede reage a falhas.',
      howItWorks: 'Cada topologia possui características próprias de tolerância a falhas, facilidade de instalação e custos.',
      keyCharacteristics: [
        'Topologia em Estrela (Star): Todos os computadores ligam-se individualmente a um dispositivo central (Switch ou Router). É a mais utilizada no mundo. Vantagem: Se um cabo de um computador partir, apenas ele fica sem rede; os restantes continuam a funcionar. Desvantagem: Se o switch central queimar, toda a rede vai abaixo.',
        'Topologia em Barramento (Bus): Todos os computadores partilham um único cabo contínuo central (cabo coaxial) com terminadores nas pontas. Desvantagem crítica: Se o cabo central se romper em qualquer ponto, toda a rede deixa de funcionar.',
        'Topologia em Anel (Ring): Cada computador está ligado aos seus dois vizinhos formando um circuito fechado (anel). Os dados circulam numa única direção (token).',
        'Topologia em Malha (Mesh): Todos os computadores estão interligados ponto a ponto entre si por múltiplos caminhos redundantes. Altíssima tolerância a falhas, muito cara em cabos, usada no núcleo da Internet e em redes militares.',
        'Topologia Híbrida (Tree/Mista): Combinação de duas ou mais topologias diferentes (ex: árvore de estrelas interligadas).'
      ],
      practicalExamples: [
        'A sala de computadores da escola tem 20 computadores, todos com um cabo azul RJ-45 que vai dar ao Switch no armário de rede: Topologia em Estrela.'
      ],
      comparisonNotes: 'A topologia em Estrela é a mais comum pela facilidade de diagnóstico e isolamento de avarias individuais.',
      whatToMemorize: [
        'Topologia em Estrela necessita de um dispositivo central (Switch/Hub).',
        'Na topologia em Barramento, o rompimento do cabo central paralisa toda a rede.'
      ]
    },
    {
      subtopicId: '7.3',
      title: '7.3 Dispositivos de Rede: Hub vs Switch vs Router e Outros',
      whatIs: 'Equipamentos eletrónicos responsáveis por regenerar sinais, comutar pacotes e direcionar o tráfego de dados na rede.',
      purpose: 'Garantir que as mensagens chegam ao destinatário correto sem colisões ou congestionamentos.',
      howItWorks: 'Operam em camadas diferentes do modelo de rede (Física, Enlace ou Rede).',
      keyCharacteristics: [
        'Hub (Concentrador): Dispositivo "burro" da Camada 1 (Física). Quando recebe um sinal numa porta, replica-o cegamente para TODAS as outras portas (Broadcast), gerando colisões e lentidão. Obsoleto hoje em dia.',
        'Switch (Comutador): Dispositivo "inteligente" da Camada 2 (Enlace). Guarda uma tabela de endereços físicos MAC. Quando recebe um quadro, envia-o EXCLUSIVAMENTE para a porta onde o computador de destino está ligado (Unicast), sem poluir a rede.',
        'Router (Roteador / Encaminhador): Dispositivo da Camada 3 (Rede). Interliga redes DIFERENTES (ex: interliga a rede local LAN da escola à rede pública da Internet). Encaminha pacotes com base nos endereços lógicos IP e escolhe a melhor rota de envio.',
        'Modem (Modulador/Desmodulador): Converte sinais analógicos da linha telefónica/cabo em sinais digitais para o computador.',
        'Access Point (Ponto de Acesso Wi-Fi): Converte a rede com fios numa rede sem fios para telemóveis e portáteis.',
        'Repetidor: Regenera e amplifica o sinal elétrico ou Wi-Fi enfraquecido pela distância.'
      ],
      practicalExamples: [
        'Numa escola, o Router recebe o cabo da operadora de telecomunicações (Internet) e distribui a conexão para o Switch; o Switch distribui cabos para as salas de aula.'
      ],
      comparisonNotes: 'Hub espalha para todos; Switch entrega ao destinatário certo através do endereço MAC; Router comunica entre redes através do endereço IP.',
      whatToMemorize: [
        'Switch comuta por endereço MAC (Camada 2).',
        'Router encaminha por endereço IP (Camada 3) e interliga redes distintas.',
        'Hub faz difusão indiscriminada (broadcast) para todas as portas.'
      ]
    },
    {
      subtopicId: '7.4',
      title: '7.4 Endereçamento: Endereço MAC vs Endereço IP (IPv4 vs IPv6)',
      whatIs: 'Sistemas de identificação unívoca de dispositivos em redes de computadores.',
      purpose: 'Permitir a entrega exata dos pacotes de dados à máquina certa no planeta.',
      howItWorks: 'Combina um endereço físico imutável de fábrica com um endereço lógico configurável pelo software de rede.',
      keyCharacteristics: [
        'Endereço MAC (Media Access Control): Endereço físico gravado na placa de rede (NIC) durante a fabricação. Formado por 48 bits (6 pares de dígitos hexadecimais separados por dois pontos ou hífens). Exemplo: 00:1A:2B:3C:4D:5E.',
        'Endereço IPv4 (Internet Protocol v4): Endereço lógico de 32 bits, representado por 4 números decimais separados por pontos, variando de 0 a 255. Exemplo: 192.168.1.100. Capacidade máxima: aprox. 4,3 mil milhões de endereços (atualmente esgotados).',
        'Endereço IPv6 (Internet Protocol v6): Criado para substituir o IPv4. Formado por 128 bits, representado por 8 blocos de 4 dígitos hexadecimais separados por dois pontos. Exemplo: 2001:0db8:85a3:0000:0000:8a2e:0370:7334. Capacidade quase infinita (3,4 x 10^38 endereços).'
      ],
      practicalExamples: [
        'O endereço MAC é como o número do Bilhete de Identidade (fixo na pessoa); o endereço IP é como a morada da casa atual (pode mudar se a pessoa se mudar de bairro).'
      ],
      comparisonNotes: 'MAC tem 48 bits (físico); IPv4 tem 32 bits (lógico decimal); IPv6 tem 128 bits (lógico hexadecimal).',
      whatToMemorize: [
        'IPv4 = 32 bits (4 octetos decimais, ex: 192.168.0.1).',
        'IPv6 = 128 bits (8 grupos hexadecimais).',
        'MAC Address = 48 bits (Endereço físico da placa de rede).'
      ]
    },
    {
      subtopicId: '7.5',
      title: '7.5 Protocolos Auxiliares e Transporte (DHCP, Gateway, TCP vs UDP)',
      whatIs: 'Protocolos que automatizam a configuração e regem a forma como os dados são transportados de ponta a ponta.',
      purpose: 'Garantir a autoconfiguração de novos dispositivos e o transporte fiável ou ultrarrápido de dados.',
      howItWorks: 'O DHCP atribui parâmetros no arranque; o TCP garante que nada se perde; o UDP prioriza velocidade sem esperas.',
      keyCharacteristics: [
        'DHCP (Dynamic Host Configuration Protocol): Protocolo que atribui automaticamente configurações de rede a novos dispositivos (Endereço IP, Máscara de Sub-rede, Gateway Predefinido e Servidores DNS). Sem ele, o técnico teria de digitar o IP manualmente em cada máquina.',
        'Gateway Predefinido (Default Gateway): O endereço IP do router da rede local que serve de "porta de saída" para que os computadores locais possam comunicar com computadores de fora (na Internet).',
        'TCP (Transmission Control Protocol): Protocolo orientado à conexão, altamente fiável. Faz controlo de fluxo, verifica se todos os pacotes chegaram em ordem através de confirmações (ACK) e retransmite pacotes perdidos. Usado em Web (HTTP/HTTPS), E-mail e Transferência de Ficheiros.',
        'UDP (User Datagram Protocol): Protocolo não-orientado à conexão, sem confirmação de entrega e sem retransmissão de perdas. Muito mais leve e rápido. Usado em transmissões de vídeo ao vivo (Streaming), Chamadas de Voz (VoIP) e Jogos Online.'
      ],
      practicalExamples: [
        'Quando chega à escola com o seu telemóvel e liga o Wi-Fi, o servidor DHCP dá-lhe o IP 192.168.1.45 automaticamente em 2 segundos.\nAo baixar um PDF da prova, a rede usa TCP (se faltar 1 byte o PDF fica corrompido); ao ver um jogo em direto na internet, usa-se UDP (se cair 1 frame de vídeo não faz mal, o jogo continua).'
      ],
      comparisonNotes: 'TCP = Confiável, mais lento, com confirmação; UDP = Rápido, sem garantias de entrega.',
      whatToMemorize: [
        'DHCP atribui endereços IP de forma automática e dinâmica.',
        'Gateway é a rota de saída da rede local para a Internet.',
        'TCP é orientado à conexão (confiável); UDP é não-orientado (rápido).'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Máscara de Sub-rede (Subnet Mask)', explanation: 'Número de 32 bits (ex: 255.255.255.0) que indica qual parte do endereço IP identifica a Rede e qual parte identifica o Computador individual (Host).' },
    { title: 'Placa de Rede (NIC - Network Interface Card)', explanation: 'O componente de hardware (com conector RJ-45 ou antena Wi-Fi) que permite a um computador conectar-se fisicamente a uma rede.' },
    { title: 'Colisão de Pacotes', explanation: 'Fenómeno indesejado em que dois nós transmitem simultaneamente no mesmo meio físico, corrompendo os dados (comum em redes com Hub; eliminado por Switches).' }
  ],
  comparativeTables: [
    {
      title: 'Tabela Comparativa: Hub vs Switch vs Router',
      headers: ['Característica', 'Hub', 'Switch', 'Router'],
      rows: [
        ['Camada do Modelo OSI', 'Camada 1 (Física)', 'Camada 2 (Enlace de Dados)', 'Camada 3 (Rede)'],
        ['Método de Envio', 'Broadcast (envia para todas as portas)', 'Unicast (envia só para o destino)', 'Encaminhamento por Rota'],
        ['Endereçamento Usado', 'Nenhum (apenas sinal elétrico)', 'Endereço MAC (Físico)', 'Endereço IP (Lógico)'],
        ['Segmentação de Colisão', 'Cria um único domínio de colisão', 'Isola domínios de colisão por porta', 'Isola domínios de broadcast'],
        ['Função Principal', 'Repetir sinal elétrico (obsoleto)', 'Comutar pacotes dentro da mesma LAN', 'Interligar redes diferentes (LAN à WAN)']
      ]
    },
    {
      title: 'Tabela Comparativa: TCP vs UDP',
      headers: ['Critério', 'TCP (Transmission Control Protocol)', 'UDP (User Datagram Protocol)'],
      rows: [
        ['Orientação à Conexão', 'Sim (estabelece conexão Handshake antes)', 'Não (envia sem estabelecer conexão prévia)'],
        ['Fiabilidade e Entrega', 'Garante 100% da entrega na ordem certa', 'Não garante entrega nem ordem'],
        ['Retransmissão de Perdas', 'Retransmite automaticamente pacotes perdidos', 'Descarta pacotes perdidos sem retransmitir'],
        ['Velocidade e Overhead', 'Mais pesado e com maior latência', 'Ultraleve, velocidade máxima'],
        ['Exemplos de Aplicações', 'Web (HTTP/HTTPS), Ficheiros (FTP), E-mail', 'Streaming ao vivo, Chamadas VoIP, Jogos online']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Resumo das Classes de Endereçamento IPv4 e IPs Privados',
      content: `O protocolo IPv4 divide-se tradicionalmente em classes de endereços:
• Classe A (1.0.0.0 a 126.255.255.255): Redes gigantescas (Governos/Grandes corporações). Máscara padrão: 255.0.0.0 (/8).
• Classe B (128.0.0.0 a 191.255.255.255): Redes de médio porte (Universidades/Empresas). Máscara padrão: 255.255.0.0 (/16).
• Classe C (192.0.0.0 a 223.255.255.255): Redes pequenas (Escolas/Escritórios/Residências). Máscara padrão: 255.255.255.0 (/24).
• Endereços Privados (RFC 1918) para uso interno que não navegam diretamente na Internet sem NAT:
  - 10.0.0.0 a 10.255.255.255 (Classe A)
  - 172.16.0.0 a 172.31.255.255 (Classe B)
  - 192.168.0.0 a 192.168.255.255 (Classe C - o mais comum em casa e escolas)
• Endereço de Loopback / Localhost: 127.0.0.1 (para testar a própria placa de rede).`,
      codeOrFormula: '127.0.0.1 = Loopback local | 192.168.x.x = Rede Local Privada'
    }
  ],
  practicalExamples: [
    {
      title: 'Diagnóstico de Rede com Falha de Ligação à Internet',
      scenario: 'Numa sala de informática, os computadores conseguem imprimir na impressora da sala, mas não conseguem abrir nenhum site na Internet. O comando ipconfig mostra IP: 192.168.1.15, Máscara: 255.255.255.0, Gateway: em branco.',
      solution: '1. Se os computadores comunicam entre si na rede local, o Switch e os cabos estão funcionais.\n2. A falta de acesso à Internet deve-se ao facto de o Gateway Predefinido estar em branco.\n3. Resolução: Configurar o IP do Router (ex: 192.168.1.1) no campo Gateway Predefinido em cada máquina ou verificar o serviço DHCP do router.'
    }
  ],
  keyMemorizationPoints: [
    '1. LAN é rede local (escola/edifício); WAN é rede de longa distância (Internet).',
    '2. Topologia em Estrela liga todos os computadores a um dispositivo central (Switch).',
    '3. O Switch comuta dados utilizando o endereço físico MAC da placa de rede.',
    '4. O Router interliga redes distintas e toma decisões de encaminhamento através de endereços IP.',
    '5. O Hub é um equipamento obsoleto que replica o sinal para todas as portas (broadcast).',
    '6. O endereço IPv4 possui 32 bits; o endereço IPv6 possui 128 bits.',
    '7. O endereço MAC é físico e possui 48 bits gravados de fábrica.',
    '8. O protocolo DHCP atribui automaticamente endereços IP e parâmetros de rede aos computadores.',
    '9. O Gateway Predefinido é o endereço do router que dá saída para a Internet.',
    '10. TCP é fiável e com confirmação de entrega; UDP é rápido e sem garantias de entrega.'
  ],
  summaryBulletPoints: [
    'Redes de computadores viabilizam a partilha de recursos e a conectividade global.',
    'O modelo TCP/IP rege todas as comunicações modernas na Internet.',
    'A escolha de equipamentos adequados (Switches e Routers) garante segurança e desempenho.',
    'A transição do IPv4 para o IPv6 garante a continuidade do crescimento da rede mundial.'
  ],
  commonMistakes: [
    {
      mistake: 'Confundir a função do Switch com a do Router.',
      correction: 'O Switch opera dentro da MESMA rede local (LAN) comutando por MAC; o Router interliga REDES DIFERENTES (ex: LAN e Internet) encaminhando por IP.'
    },
    {
      mistake: 'Achar que o endereço IPv6 tem 64 bits.',
      correction: 'O IPv6 tem exatamente 128 bits (quatro vezes mais bits do que o IPv4, que tem 32 bits).'
    },
    {
      mistake: 'Acreditar que o endereço MAC muda ao mudar de rede Wi-Fi.',
      correction: 'O endereço MAC é FÍSICO e gravado na placa de rede na fábrica; o que muda ao conectar-se a uma rede diferente é o endereço IP.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a principal vantagem da topologia em Estrela em relação à topologia em Barramento?',
      answer: 'Na topologia em Estrela, a avaria ou corte do cabo de um computador individual afeta apenas essa máquina, mantendo todos os outros computadores a funcionar normalmente. Na topologia em Barramento, o rompimento do cabo central paralisa toda a rede.'
    },
    {
      question: 'Qual a função do protocolo DHCP numa rede local?',
      answer: 'O protocolo DHCP (Dynamic Host Configuration Protocol) é responsável por atribuir de forma automática e dinâmica as configurações de rede (endereço IP, máscara de sub-rede, gateway predefinido e servidores DNS) a qualquer dispositivo que se ligue à rede.'
    },
    {
      question: 'Quantos bits compõem um endereço IPv4, um endereço IPv6 e um endereço MAC?',
      answer: 'IPv4: 32 bits; IPv6: 128 bits; Endereço MAC: 48 bits.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-7-1',
      title: 'Exercício 1: Classificação de Dispositivos e Protocolos',
      statement: 'Qual protocolo é responsável por garantir a entrega íntegra e sequencial de dados numa transferência de ficheiros pela Internet?\nA) UDP\nB) IP\nC) TCP\nD) DHCP',
      stepByStepSolution: [
        '1. UDP é não-orientado à conexão e não garante a integridade.',
        '2. IP é responsável pelo endereçamento e encaminhamento de pacotes, mas não garante a integridade ponta a ponta.',
        '3. DHCP apenas distribui endereços IP.',
        '4. TCP (Transmission Control Protocol) é o protocolo orientado à conexão que verifica o recebimento de todos os pacotes e retransmite perdas.',
        '5. Resposta correta: Opção C.'
      ],
      finalAnswer: 'Opção C (TCP)',
      pedagogicalTip: 'Associe sempre TCP a Transporte Confiável e UDP a Velocidade sem verificação.'
    }
  ],
  keywords: ['Redes de Computadores', 'PAN', 'LAN', 'WLAN', 'MAN', 'WAN', 'Topologia em Estrela', 'Topologia em Barramento', 'Switch', 'Router', 'Hub', 'Modem', 'Endereço IP', 'IPv4', 'IPv6', 'Endereço MAC', 'DHCP', 'Gateway Predefinido', 'TCP', 'UDP', 'Máscara de Sub-rede']
};

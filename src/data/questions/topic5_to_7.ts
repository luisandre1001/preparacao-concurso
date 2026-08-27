import { Question } from '../../types';

export const TOPIC_5_TO_7_QUESTIONS: Question[] = [
  // TÓPICO 5 – Folhas de Cálculo (10+ questões)
  {
    id: 'q-t5-01',
    topicId: 'topico-5',
    subtopic: 'Fórmulas e Operadores',
    question: 'No Microsoft Excel ou LibreOffice Calc, qual é o caractere obrigatório com o qual TODA e qualquer fórmula ou função deve iniciar para ser calculada?',
    options: {
      a: '#',
      b: '=',
      c: '@',
      d: '&'
    },
    correctAnswer: 'b',
    explanation: 'Todas as fórmulas nas folhas de cálculo devem iniciar com o sinal de igualdade (=). Sem ele, o software interpreta o conteúdo como texto comum.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'formulas', 'sintaxe']
  },
  {
    id: 'q-t5-02',
    topicId: 'topico-5',
    subtopic: 'Referências Relativas vs Absolutas ($)',
    question: 'A célula B2 contém a fórmula =$A$1+C1. Se o utilizador copiar essa fórmula para a célula B3, como ficará a fórmula na célula B3?',
    options: {
      a: '=$A$2+C2',
      b: '=$A$1+C2',
      c: '=A1+C1',
      d: '=$A$1+$C$1'
    },
    correctAnswer: 'b',
    explanation: 'Como $A$1 possui referências absolutas (cifrão antes da coluna e da linha), ela fica totalmente bloqueada/fixa. Já C1 é relativa e ajusta-se uma linha para baixo virando C2. Portanto, a fórmula resultante é =$A$1+C2.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'referencias-absolutas', 'cifrao']
  },
  {
    id: 'q-t5-03',
    topicId: 'topico-5',
    subtopic: 'Funções Matemáticas e Estatísticas',
    question: 'Considerando as células A1=10, A2=20, A3=30 e A4=40. Qual será o resultado da fórmula =MÉDIA(A1:A4)?',
    options: {
      a: '100',
      b: '25',
      c: '20',
      d: '30'
    },
    correctAnswer: 'b',
    explanation: 'A função MÉDIA calcula a soma dos valores dividida pela quantidade de elementos: (10 + 20 + 30 + 40) / 4 = 100 / 4 = 25.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'media', 'estatistica']
  },
  {
    id: 'q-t5-04',
    topicId: 'topico-5',
    subtopic: 'Diferença entre : e ;',
    question: 'Qual é a diferença fundamental entre as fórmulas =SOMA(B2:B6) e =SOMA(B2;B6) no Excel e Calc?',
    options: {
      a: 'Não existe qualquer diferença prática.',
      b: '=SOMA(B2:B6) soma todas as células do intervalo contínuo de B2 até B6 (B2, B3, B4, B5, B6), enquanto =SOMA(B2;B6) soma apenas as duas células individuais B2 e B6.',
      c: '=SOMA(B2:B6) subtrai os valores e =SOMA(B2;B6) divide os valores.',
      d: 'A primeira fórmula só aceita números inteiros e a segunda apenas texto.'
    },
    correctAnswer: 'b',
    explanation: 'Os dois pontos (:) representam "até" (intervalo contínuo), enquanto o ponto e vírgula (;) representa "e" (separador de argumentos/células individuais).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'soma', 'intervalos']
  },
  {
    id: 'q-t5-05',
    topicId: 'topico-5',
    subtopic: 'Funções Lógicas (SE)',
    question: 'Numa folha de cálculo, a célula C1 contém a nota 13. A fórmula inserida na célula D1 é: =SE(C1>=10; "Aprovado"; "Recurso"). Qual valor será exibido em D1?',
    options: {
      a: '13',
      b: 'Aprovado',
      c: 'Recurso',
      d: 'VERDADEIRO'
    },
    correctAnswer: 'b',
    explanation: 'A função SE avalia o teste lógico (13 >= 10, que é VERDADEIRO). Como a condição é satisfeita, retorna o segundo argumento ("Aprovado").',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'funcao-se', 'logica']
  },
  {
    id: 'q-t5-06',
    topicId: 'topico-5',
    subtopic: 'Ordem de Precedência de Operadores',
    question: 'Qual é o resultado exato calculado pela fórmula =5 + 2 * 3 ^ 2 no Excel / Calc?',
    options: {
      a: '63',
      b: '23',
      c: '41',
      d: '147'
    },
    correctAnswer: 'b',
    explanation: 'A ordem de precedência é: 1. Exponenciação (3^2 = 9), 2. Multiplicação (2 * 9 = 18), 3. Adição (5 + 18 = 23).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'precedencia', 'operadores']
  },
  {
    id: 'q-t5-07',
    topicId: 'topico-5',
    subtopic: 'Função CONT.SE',
    question: 'Para contar quantas células no intervalo A1:A10 contêm notas superiores ou iguais a 10, qual função deve ser utilizada?',
    options: {
      a: '=CONT.SE(A1:A10; ">=10")',
      b: '=SOMA.SE(A1:A10; ">=10")',
      c: '=TOTAL(A1:A10; 10)',
      d: '=NUM.SE(A1:A10; ">=10")'
    },
    correctAnswer: 'a',
    explanation: 'A função CONT.SE(intervalo; critérios) conta o número de células dentro de um intervalo que atendem a um critério especificado.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'cont-se', 'funcoes']
  },
  {
    id: 'q-t5-08',
    topicId: 'topico-5',
    subtopic: 'Funções MÁXIMO e MÍNIMO',
    question: 'Dadas as células B1=15, B2=8, B3=22, B4=4. Qual é o resultado da fórmula =MÁXIMO(B1:B4) - MÍNIMO(B1:B4)?',
    options: {
      a: '14',
      b: '18',
      c: '22',
      d: '26'
    },
    correctAnswer: 'b',
    explanation: '=MÁXIMO(B1:B4) retorna 22. =MÍNIMO(B1:B4) retorna 4. A subtração: 22 - 4 = 18.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'maximo', 'minimo']
  },
  {
    id: 'q-t5-09',
    topicId: 'topico-5',
    subtopic: 'Funções de Data',
    question: 'Qual função de folha de cálculo retorna a data e a hora atuais do sistema em constante atualização?',
    options: {
      a: '=HOJE()',
      b: '=AGORA()',
      c: '=DATA.ATUAL()',
      d: '=HORA()'
    },
    correctAnswer: 'b',
    explanation: 'A função =HOJE() retorna apenas a data atual (dia/mês/ano); a função =AGORA() retorna tanto a data quanto a hora atuais.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'data', 'agora', 'hoje']
  },
  {
    id: 'q-t5-10',
    topicId: 'topico-5',
    subtopic: 'Filtros e Ordenação',
    question: 'O recurso "Filtro Automático" (AutoFiltro) numa tabela do Excel/Calc permite:',
    options: {
      a: 'Eliminar permanentemente do disco as linhas que não interessam.',
      b: 'Exibir temporariamente apenas as linhas que cumprem critérios específicos, ocultando as restantes sem apagá-las.',
      c: 'Transformar a planilha num ficheiro de vídeo.',
      d: 'Aumentar a memória RAM do computador.'
    },
    correctAnswer: 'b',
    explanation: 'O filtro oculta temporariamente as linhas que não correspondem aos critérios selecionados pelo utilizador, preservando a integridade de todos os dados.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['excel', 'calc', 'filtros', 'tabelas']
  },

  // TÓPICO 6 – Internet e Serviços Web (10+ questões)
  {
    id: 'q-t6-01',
    topicId: 'topico-6',
    subtopic: 'HTTP vs HTTPS',
    question: 'A principal diferença de segurança entre o protocolo HTTP e o protocolo HTTPS na navegação Web reside no facto de que:',
    options: {
      a: 'O HTTP é mais seguro porque não utiliza portas TCP.',
      b: 'O HTTPS utiliza camadas criptográficas (SSL/TLS) para cifrar o tráfego de dados, protegendo a confidencialidade e a integridade da comunicação contra escutas e adulterações.',
      c: 'O HTTP só funciona em redes sem fios (Wi-Fi).',
      d: 'O HTTPS impede que o computador receba ficheiros em PDF.'
    },
    correctAnswer: 'b',
    explanation: 'O HTTPS (HTTP Secure) adiciona encriptação SSL/TLS sobre o HTTP, garantindo que palavras-passe e informações confidenciais trafeguem codificadas.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['http', 'https', 'seguranca', 'web']
  },
  {
    id: 'q-t6-02',
    topicId: 'topico-6',
    subtopic: 'Protocolo DNS',
    question: 'O serviço fundamental da Internet responsável por traduzir nomes de domínio legíveis por humanos (como www.governo.gov.ao) para os seus correspondentes endereços IP numéricos é o:',
    options: {
      a: 'DHCP (Dynamic Host Configuration Protocol)',
      b: 'DNS (Domain Name System)',
      c: 'FTP (File Transfer Protocol)',
      d: 'HTML (HyperText Markup Language)'
    },
    correctAnswer: 'b',
    explanation: 'O DNS atua como o catálogo telefónico da Internet, convertendo os nomes de domínio amigáveis nos endereços IP de roteamento dos servidores.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['dns', 'ip', 'dominio', 'internet']
  },
  {
    id: 'q-t6-03',
    topicId: 'topico-6',
    subtopic: 'Protocolos de E-mail (SMTP vs POP3 vs IMAP)',
    question: 'No serviço de correio eletrónico (E-mail), qual protocolo é utilizado especificamente para o ENVIO (transmissão de saída) de mensagens entre o cliente e o servidor?',
    options: {
      a: 'POP3',
      b: 'IMAP',
      c: 'SMTP (Simple Mail Transfer Protocol)',
      d: 'HTTP'
    },
    correctAnswer: 'c',
    explanation: 'SMTP é o protocolo responsável por ENVIAR e-mails. Já o POP3 e o IMAP são protocolos utilizados para RECEBER/consultar e-mails na caixa de entrada.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['smtp', 'pop3', 'imap', 'email']
  },
  {
    id: 'q-t6-04',
    topicId: 'topico-6',
    subtopic: 'Ameaças Digitais: Phishing',
    question: 'A técnica de crime cibernético e engenharia social em que invasores enviam mensagens falsas (fingindo ser bancos, instituições do governo ou serviços conhecidos) para enganar vítimas e obter senhas ou números de cartões bancários é chamada de:',
    options: {
      a: 'Phishing',
      b: 'Firewall',
      c: 'Backup em nuvem',
      d: 'Overclock'
    },
    correctAnswer: 'a',
    explanation: 'Phishing é a "pesca" fraudulenta de dados pessoais e credenciais através de comunicações forjadas que parecem autênticas e legítimas.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['phishing', 'seguranca', 'malware', 'ciberseguranca']
  },
  {
    id: 'q-t6-05',
    topicId: 'topico-6',
    subtopic: 'Computação em Nuvem (Cloud Computing)',
    question: 'A modalidade de computação em nuvem em que o utilizador consome diretamente aplicações prontas através do navegador da web sem precisar de instalar ou gerir servidores (ex: Google Docs, Gmail, Microsoft 365) classifica-se como:',
    options: {
      a: 'IaaS (Infraestrutura como Serviço)',
      b: 'PaaS (Plataforma como Serviço)',
      c: 'SaaS (Software como Serviço)',
      d: 'BaaS (Hardware como Serviço)'
    },
    correctAnswer: 'c',
    explanation: 'SaaS (Software as a Service) entrega a aplicação completa pronta para uso final sobre a Internet, ficando toda a infraestrutura e código sob gestão do provedor.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['cloud', 'saas', 'iaas', 'paas']
  },
  {
    id: 'q-t6-06',
    topicId: 'topico-6',
    subtopic: 'Estrutura de URL',
    question: 'No endereço web "https://educacao.cubango.gov.ao:443/provas/edital.pdf", qual elemento representa o número da porta de conexão e qual representa o protocolo?',
    options: {
      a: 'Porta: 443 | Protocolo: https',
      b: 'Porta: educacao | Protocolo: edital.pdf',
      c: 'Porta: https | Protocolo: 443',
      d: 'Porta: cubango | Protocolo: .pdf'
    },
    correctAnswer: 'a',
    explanation: 'O esquema/protocolo é "https", o domínio é "educacao.cubango.gov.ao", a porta padrão explicitada é "443" e o caminho do ficheiro é "/provas/edital.pdf".',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['url', 'portas', 'protocolos', 'web']
  },
  {
    id: 'q-t6-07',
    topicId: 'topico-6',
    subtopic: 'Ameaças Digitais: Ransomware',
    question: 'Um tipo de software malicioso (malware) que criptografa os ficheiros da vítima e exige o pagamento de uma quantia (resgate) para fornecer a chave de desbloqueio é denominado:',
    options: {
      a: 'Spyware',
      b: 'Ransomware',
      c: 'Adware',
      d: 'Spam'
    },
    correctAnswer: 'b',
    explanation: 'Ransomware (de "ransom", que significa resgate) sequestra digitalmente os dados do computador por meio de forte criptografia e chantageia a vítima.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ransomware', 'malware', 'seguranca']
  },
  {
    id: 'q-t6-08',
    topicId: 'topico-6',
    subtopic: 'Autenticação de Dois Fatores (2FA)',
    question: 'A Autenticação de Dois Fatores (2FA / MFA) aumenta a segurança do utilizador porque:',
    options: {
      a: 'Obriga a criar palavras-passe com mais de 100 caracteres.',
      b: 'Exige duas formas distintas de verificação de identidade (ex: palavra-passe conhecida + código temporário enviado ao telemóvel ou gerado em app).',
      c: 'Elimina a necessidade de utilizar palavras-passe em qualquer site.',
      d: 'Impede que o computador se conecte à Internet.'
    },
    correctAnswer: 'b',
    explanation: 'O 2FA combina dois fatores independentes: algo que o utilizador sabe (palavra-passe) e algo que o utilizador tem (telemóvel/token físico/biometria), dificultando o acesso de invasores.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['2fa', 'autenticacao', 'seguranca', 'senhas']
  },
  {
    id: 'q-t6-09',
    topicId: 'topico-6',
    subtopic: 'Download vs Upload',
    question: 'Quando um candidato envia o seu currículo e documento de identidade em PDF a partir do seu computador para o servidor do Concurso Público, esta operação é tecnicamente chamada de:',
    options: {
      a: 'Download',
      b: 'Upload (Carregamento)',
      c: 'Streaming',
      d: 'Cache'
    },
    correctAnswer: 'b',
    explanation: 'Upload é o envio de dados do computador local para um servidor remoto. Download é o descarregamento de dados do servidor para a máquina local.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['upload', 'download', 'internet']
  },
  {
    id: 'q-t6-10',
    topicId: 'topico-6',
    subtopic: 'Internet vs Web (WWW)',
    question: 'Sobre a relação entre a "Internet" e a "World Wide Web (WWW)", assinale a afirmação correta:',
    options: {
      a: 'A Internet e a Web são termos estritamente idênticos criados no mesmo ano.',
      b: 'A Internet é a infraestrutura física global de redes de computadores, enquanto a Web é um serviço que funciona sobre a Internet para compartilhamento de documentos hipertexto via HTTP.',
      c: 'A Web existe sem a Internet, mas a Internet necessita obrigatoriamente da Web para funcionar.',
      d: 'A Internet é exclusiva para computadores portáteis.'
    },
    correctAnswer: 'b',
    explanation: 'A Internet é a rede de redes global de transporte. A Web (WWW) é apenas uma das muitas aplicações que rodam sobre a Internet (ao lado de e-mail, SSH, FTP, streaming, etc.).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['internet', 'web', 'www', 'conceitos']
  },

  // TÓPICO 7 – Redes de Computadores (10+ questões)
  {
    id: 'q-t7-01',
    topicId: 'topico-7',
    subtopic: 'Classificação por Âmbito Geográfico (LAN/MAN/WAN)',
    question: 'Uma rede de computadores configurada para interligar computadores e impressoras situados no interior de uma única escola ou edifício administrativo é classificada como:',
    options: {
      a: 'PAN (Personal Area Network)',
      b: 'LAN (Local Area Network)',
      c: 'MAN (Metropolitan Area Network)',
      d: 'WAN (Wide Area Network)'
    },
    correctAnswer: 'b',
    explanation: 'LAN é uma rede local restrita a uma área geográfica limitada (uma sala, um prédio ou um campus universitário).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['redes', 'lan', 'classificacao-geografica']
  },
  {
    id: 'q-t7-02',
    topicId: 'topico-7',
    subtopic: 'Topologias de Rede',
    question: 'Na topologia de rede física em ESTRELA (Star Topology), qual é a principal vantagem em relação à topologia em Barramento?',
    options: {
      a: 'Não necessita de qualquer tipo de cabo.',
      b: 'Se o cabo de um computador individual se romper, apenas esse computador fica desconectado, mantendo todos os demais computadores da rede em pleno funcionamento.',
      c: 'Não precisa de nenhum concentrador ou Switch central.',
      d: 'A velocidade de transmissão diminui a cada novo nó inserido.'
    },
    correctAnswer: 'b',
    explanation: 'Na topologia em estrela, cada estação tem um cabo independente conectado ao Switch central. A falha num cabo individual afeta unicamente aquela estação.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['topologia', 'estrela', 'redes', 'switch']
  },
  {
    id: 'q-t7-03',
    topicId: 'topico-7',
    subtopic: 'Dispositivos: Switch vs Hub',
    question: 'Em redes Ethernet, qual é a vantagem crucial de um Switch (Comutador) em comparação a um Hub tradicional?',
    options: {
      a: 'O Switch envia o pacote de dados recebido cegamente para todas as suas portas conectadas.',
      b: 'O Switch lê o endereço MAC de destino do quadro e encaminha os dados exclusivamente para a porta onde se encontra o dispositivo destinatário, reduzindo colisões.',
      c: 'O Switch dispensa o uso de placas de rede nos computadores.',
      d: 'O Switch não consome energia elétrica.'
    },
    correctAnswer: 'b',
    explanation: 'O Switch é inteligente e mantém uma tabela CAM de endereços MAC, criando canais dedicados entre remetente e destinatário (Unicast) e eliminando domínios de colisão.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['switch', 'hub', 'mac', 'redes']
  },
  {
    id: 'q-t7-04',
    topicId: 'topico-7',
    subtopic: 'Endereço MAC vs Endereço IP',
    question: 'Quantos bits compõem, respetivamente, um endereço IPv4 tradicional e um endereço físico MAC (Media Access Control)?',
    options: {
      a: 'IPv4: 16 bits | MAC: 32 bits',
      b: 'IPv4: 32 bits | MAC: 48 bits',
      c: 'IPv4: 64 bits | MAC: 128 bits',
      d: 'IPv4: 128 bits | MAC: 48 bits'
    },
    correctAnswer: 'b',
    explanation: 'Um endereço IPv4 é formado por 32 bits (4 octetos, ex: 192.168.0.1). O endereço físico MAC gravado na placa de rede possui 48 bits (6 pares hexadecimais, ex: AA:BB:CC:11:22:33).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ipv4', 'mac-address', 'redes', 'bits']
  },
  {
    id: 'q-t7-05',
    topicId: 'topico-7',
    subtopic: 'Dispositivos: Router (Roteador)',
    question: 'A função primordial de um Router (Roteador) numa arquitetura de redes de computadores é:',
    options: {
      a: 'Imprimir relatórios de erros na impressora.',
      b: 'Interligar diferentes redes de comunicação e encaminhar pacotes de dados pela melhor rota com base nos endereços IP de destino.',
      c: 'Armazenar ficheiros de vídeo permanentemente.',
      d: 'Converter corrente alternada em contínua.'
    },
    correctAnswer: 'b',
    explanation: 'O Router opera na camada de rede (Camada 3) e é responsável por inspecionar os pacotes e roteá-los entre redes distintas (ex: ligar a rede LAN interna à rede WAN da Internet).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['router', 'roteamento', 'ip', 'redes']
  },
  {
    id: 'q-t7-06',
    topicId: 'topico-7',
    subtopic: 'Intranet vs Extranet',
    question: 'Uma rede privada baseada nos mesmos protocolos da Internet (TCP/IP, HTTP), cujo acesso é estritamente restrito aos funcionários internos de uma instituição governamental ou empresa, é denominada:',
    options: {
      a: 'Extranet',
      b: 'Intranet',
      c: 'Internet pública',
      d: 'Darknet'
    },
    correctAnswer: 'b',
    explanation: 'Intranet é uma rede corporativa privada interna, reservada apenas aos membros da organização. A Extranet permite acesso externo controlado a parceiros específicos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['intranet', 'extranet', 'redes-privadas']
  },
  {
    id: 'q-t7-07',
    topicId: 'topico-7',
    subtopic: 'Meios de Transmissão',
    question: 'Qual meio de transmissão físico utiliza feixes de luz guiados através de filamentos de vidro/plástico para transmitir dados a altíssimas velocidades e com imunidade total a interferências eletromagnéticas?',
    options: {
      a: 'Cabo de Par Trançado (UTP)',
      b: 'Cabo Coaxial',
      c: 'Fibra Óptica',
      d: 'Ondas de Rádio AM'
    },
    correctAnswer: 'c',
    explanation: 'A Fibra Óptica transmite pulsos de luz pelo princípio da reflexão interna total, oferecendo enorme largura de banda e total imunidade contra ruídos e interferências eletromagnéticas.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['fibra-optica', 'meios-transmissao', 'redes']
  },
  {
    id: 'q-t7-08',
    topicId: 'topico-7',
    subtopic: 'Endereçamento IPv6',
    question: 'Qual é o tamanho em bits do espaço de endereçamento do protocolo IPv6?',
    options: {
      a: '32 bits',
      b: '64 bits',
      c: '128 bits',
      d: '256 bits'
    },
    correctAnswer: 'c',
    explanation: 'O IPv6 foi criado com 128 bits de endereçamento (representados em formato hexadecimal), garantindo 2¹²⁸ endereços únicos e resolvendo o esgotamento do IPv4 (32 bits).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ipv6', 'enderecamento', 'bits', 'redes']
  },
  {
    id: 'q-t7-09',
    topicId: 'topico-7',
    subtopic: 'Topologia em Barramento (Bus)',
    question: 'Na topologia física em Barramento (Bus), o que é necessário colocar em cada uma das extremidades físicas do cabo principal para evitar a reflexão do sinal elétrico?',
    options: {
      a: 'Roteadores',
      b: 'Terminadores (Terminators)',
      c: 'Switches',
      d: 'Placas de vídeo'
    },
    correctAnswer: 'b',
    explanation: 'Em redes em barramento (cabo coaxial), terminadores resistivos são obrigatórios em ambas as extremidades para absorver o sinal e evitar reflexões e colisões destrutivas.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['barramento', 'topologias', 'terminador']
  },
  {
    id: 'q-t7-10',
    topicId: 'topico-7',
    subtopic: 'Segurança em Redes: Firewall',
    question: 'O dispositivo ou software de segurança que monitora e filtra o tráfego de entrada e saída numa rede com base em regras de segurança pré-estabelecidas denomina-se:',
    options: {
      a: 'Firewall (Muro de Fogo)',
      b: 'Modem',
      c: 'Repetidor de sinal',
      d: 'Driver de som'
    },
    correctAnswer: 'a',
    explanation: 'O Firewall inspeciona pacotes de rede e bloqueia conexões não autorizadas, atuando como uma barreira de defesa entre redes confiáveis e não confiáveis.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['firewall', 'seguranca-redes', 'portas']
  }
];

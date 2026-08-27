import { Question } from '../../types';

export const TOPIC_8_PARTS_QUESTIONS: Question[] = [
  // TÓPICO 8 – SGBD Geral
  {
    id: 'q-t8-01',
    topicId: 'topico-8',
    subtopic: 'Conceito de SGBD (DBMS)',
    question: 'Um Sistema de Gestão de Bases de Dados (SGBD / DBMS) tem como principal objetivo:',
    options: {
      a: 'Formatar textos com diferentes estilos tipográficos.',
      b: 'Prover uma interface de software para criar, armazenar, consultar, atualizar e garantir a segurança e integridade de conjuntos estruturados de dados.',
      c: 'Aumentar a velocidade física das ventoinhas do computador.',
      d: 'Substituir os cabos de rede por ligações sem fios.'
    },
    correctAnswer: 'b',
    explanation: 'O SGBD gere as bases de dados, controlando transações, evitando redundâncias inconsistentes e garantindo recuperação contra falhas e controlo de acessos.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['sgbd', 'dbms', 'bases-de-dados']
  },
  {
    id: 'q-t8-02',
    topicId: 'topico-8',
    subtopic: 'Chave Primária (Primary Key)',
    question: 'Numa base de dados relacional, uma Chave Primária (Primary Key) é caracterizada por:',
    options: {
      a: 'Poder conter valores duplicados para vários registos da mesma tabela.',
      b: 'Identificar de forma única e inequívoca cada registo (linha) da tabela, não aceitando valores repetidos nem valores nulos (NULL).',
      c: 'Ser obrigatoriamente um ficheiro de imagem.',
      d: 'Ser alterada automaticamente a cada reinicialização do computador.'
    },
    correctAnswer: 'b',
    explanation: 'A Chave Primária garante a unicidade da tupla na relação e integridade de entidade, sendo proibida qualquer duplicação ou ausência de valor (NULL).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['chave-primaria', 'sql', 'bases-de-dados']
  },
  {
    id: 'q-t8-03',
    topicId: 'topico-8',
    subtopic: 'Tabelas, Registos e Campos',
    question: 'Na terminologia clássica de bases de dados relacionais, as Linhas e as Colunas de uma tabela correspondem respetivamente a:',
    options: {
      a: 'Campos (Atributos) e Registos (Tuplas).',
      b: 'Registos (Tuplas/Instâncias) e Campos (Atributos/Propriedades).',
      c: 'Chaves estrangeiras e Índices secundários.',
      d: 'Consultas e Formulários.'
    },
    correctAnswer: 'b',
    explanation: 'Cada Linha representa um Registo ou Tupla individual (ex: os dados completos de um candidato); cada Coluna representa um Campo ou Atributo (ex: Nome, Idade, Nota).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['tabelas', 'registos', 'campos', 'tuplas']
  },

  // SUBÁREA 8.1 – Linguagens de Programação (15 questões)
  {
    id: 'q-t81-01',
    topicId: 'topico-8-1',
    subtopic: 'Níveis de Linguagem',
    question: 'Em relação aos níveis de linguagens de programação, qual das seguintes alternativas classifica corretamente uma linguagem de BAIXO NÍVEL?',
    options: {
      a: 'Python',
      b: 'Assembly (Linguagem Assembly)',
      c: 'Java',
      d: 'JavaScript'
    },
    correctAnswer: 'b',
    explanation: 'Linguagens de baixo nível (como Código de Máquina e Assembly) estão diretamente vinculadas à arquitetura do hardware e processador específico. Python, Java e C são de alto nível.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['baixo-nivel', 'assembly', 'linguagens']
  },
  {
    id: 'q-t81-02',
    topicId: 'topico-8-1',
    subtopic: 'Compilador vs Interpretador',
    question: 'A principal diferença no funcionamento entre um Compilador e um Interpretador reside em:',
    options: {
      a: 'O compilador traduz e executa o código linha a linha em tempo real; o interpretador traduz todo o programa de uma só vez.',
      b: 'O compilador traduz todo o código-fonte num ficheiro executável (.exe/binário) antes da execução; o interpretador lê, traduz e executa o código linha a linha durante a execução.',
      c: 'O interpretador só funciona sem eletricidade.',
      d: 'Não existe distinção; ambos realizam rigorosamente o mesmo processo mecânico.'
    },
    correctAnswer: 'b',
    explanation: 'O compilador gera o código objeto/executável antecipadamente (ex: C, C++). O interpretador executa a tradução e execução dinamicamente linha após linha (ex: Python, JS).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['compilador', 'interpretador', 'programacao']
  },
  {
    id: 'q-t81-03',
    topicId: 'topico-8-1',
    subtopic: 'Variáveis e Constantes',
    question: 'Qual é a diferença fundamental entre uma "Variável" e uma "Constante" num programa de computador?',
    options: {
      a: 'Uma variável mantém o mesmo valor inalterado do início ao fim da execução; uma constante muda a cada segundo.',
      b: 'Uma variável pode ter o seu valor modificado durante o tempo de execução do programa; uma constante recebe um valor na sua definição que não pode ser alterado.',
      c: 'Variáveis só podem guardar texto; constantes só guardam números decimais.',
      d: 'Variáveis são salvas no disco rígido; constantes são salvas no teclado.'
    },
    correctAnswer: 'b',
    explanation: 'Variáveis têm valores dinâmicos modificáveis pela lógica do programa. Constantes (ex: PI = 3.14159) são declaradas com valor fixo e imutável durante toda a execução.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['variaveis', 'constantes', 'logica']
  },
  {
    id: 'q-t81-04',
    topicId: 'topico-8-1',
    subtopic: 'Tipos Primitivos de Dados',
    question: 'Qual tipo de dado é o mais adequado para armazenar uma variável que indica se um candidato foi ou não aprovado ("Verdadeiro" ou "Falso")?',
    options: {
      a: 'Inteiro (Integer)',
      b: 'Booleano / Lógico (Boolean)',
      c: 'Real / Ponto Flutuante (Float)',
      d: 'Caractere único (Char)'
    },
    correctAnswer: 'b',
    explanation: 'O tipo Booleano (ou Lógico) aceita exclusivamente dois estados lógicos: Verdadeiro (True) ou Falso (False).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['tipos-dados', 'booleano', 'programacao']
  },
  {
    id: 'q-t81-05',
    topicId: 'topico-8-1',
    subtopic: 'Operadores Relacionais e Lógicos',
    question: 'Se as variáveis A=5 e B=10, qual será o resultado lógico da expressão: (A < B) E (B == 10)?',
    options: {
      a: 'Falso',
      b: 'Verdadeiro',
      c: '15',
      d: 'Nulo'
    },
    correctAnswer: 'b',
    explanation: 'A < B (5 < 10) é Verdadeiro. B == 10 (10 == 10) é Verdadeiro. O operador lógico E (AND) entre dois valores Verdadeiros resulta em VERDADEIRO.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['operadores-logicos', 'expressoes', 'programacao']
  },
  {
    id: 'q-t81-06',
    topicId: 'topico-8-1',
    subtopic: 'Estruturas Condicionais',
    question: 'A estrutura condicional "SE ... ENTÃO ... SENÃO" (IF ... THEN ... ELSE) é utilizada na programação para:',
    options: {
      a: 'Repetir um bloco de código infinitas vezes.',
      b: 'Executar um determinado bloco de comandos caso uma condição seja verdadeira e outro bloco alternativo caso seja falsa.',
      c: 'Criar uma nova pasta no sistema operativo.',
      d: 'Conectar o computador à Internet.'
    },
    correctAnswer: 'b',
    explanation: 'Estruturas condicionais criam desvios de fluxo no programa baseados na avaliação de uma expressão lógica ou relacional.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['condicionais', 'se-senao', 'fluxo']
  },
  {
    id: 'q-t81-07',
    topicId: 'topico-8-1',
    subtopic: 'Estruturas de Repetição (Laço Enquanto)',
    question: 'Em relação ao laço de repetição "ENQUANTO (condição) FAÇA", assinale a alternativa correta:',
    options: {
      a: 'O bloco de código interno é sempre executado obrigatoriamente pelo menos uma vez, mesmo se a condição for falsa de início.',
      b: 'O teste da condição é feito no início (pré-teste); se a condição for falsa logo na primeira vez, o bloco de código interno NUNCA será executado.',
      c: 'O laço só aceita variáveis do tipo texto.',
      d: 'O laço é encerrado apenas desligando o computador.'
    },
    correctAnswer: 'b',
    explanation: 'O laço "ENQUANTO" realiza pré-teste: primeiro avalia a condição; se for falsa, o corpo do laço não é executado sequer uma vez.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['enquanto', 'lacos-repeticao', 'pre-teste']
  },
  {
    id: 'q-t81-08',
    topicId: 'topico-8-1',
    subtopic: 'Estruturas de Repetição (Laço Para)',
    question: 'A estrutura de repetição "PARA variável DE início ATÉ fim COM PASSO passo FAÇA" é especialmente recomendada quando:',
    options: {
      a: 'Não se tem ideia de quantas repetições serão necessárias.',
      b: 'O número de repetições (iterações) é previamente conhecido ou determinado.',
      c: 'A condição depende de um sorteio aleatório desconhecido.',
      d: 'O programa não possui memória RAM disponível.'
    },
    correctAnswer: 'b',
    explanation: 'O laço PARA (FOR) é uma estrutura de repetição com variável de controlo / contador, ideal para situações em que se conhece de antemão o número de repetições.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['laco-para', 'for', 'repeticao', 'contador']
  },
  {
    id: 'q-t81-09',
    topicId: 'topico-8-1',
    subtopic: 'Funções e Procedimentos',
    question: 'Na programação estruturada e modular, a principal diferença entre uma "Função" e um "Procedimento" é que:',
    options: {
      a: 'A função não aceita parâmetros.',
      b: 'A função executa um conjunto de comandos e RETORNA obrigatoriamente um valor ao ponto que a chamou; o procedimento apenas executa ações sem retornar valor.',
      c: 'O procedimento só pode ser escrito em binário.',
      d: 'A função é executada apenas uma vez na vida do programa.'
    },
    correctAnswer: 'b',
    explanation: 'Funções calculam e devolvem um resultado (retorno de valor) para quem as invocou. Procedimentos (sub-rotinas) executam instruções sem devolver valor direto.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['funcoes', 'procedimentos', 'modularizacao']
  },
  {
    id: 'q-t81-10',
    topicId: 'topico-8-1',
    subtopic: 'Código-Fonte vs Código Objeto',
    question: 'O texto contendo as instruções escritas pelo programador numa linguagem de programação de alto nível (como C, Pascal ou Python) é denominado:',
    options: {
      a: 'Código-Fonte (Source Code)',
      b: 'Código de Máquina',
      c: 'Firmware',
      d: 'Bytecode binário puro'
    },
    correctAnswer: 'a',
    explanation: 'Código-fonte é o programa legível por humanos antes de ser compilado ou interpretado para a linguagem de máquina.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['codigo-fonte', 'programacao', 'desenvolvimento']
  },
  {
    id: 'q-t81-11',
    topicId: 'topico-8-1',
    subtopic: 'Operador de Módulo (Resto da Divisão)',
    question: 'Em muitas linguagens de programação e pseudocódigos, o operador "%" ou "MOD" calcula o resto da divisão inteira. Qual é o resultado de 17 MOD 5?',
    options: {
      a: '3',
      b: '2',
      c: '3.4',
      d: '0'
    },
    correctAnswer: 'b',
    explanation: '17 dividido por 5 resulta em quociente 3 com resto 2 (3 × 5 = 15; 17 - 15 = 2). Portanto, 17 MOD 5 = 2.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['mod', 'resto-divisao', 'operadores']
  },
  {
    id: 'q-t81-12',
    topicId: 'topico-8-1',
    subtopic: 'Estrutura Repita...Até_Que (Pós-teste)',
    question: 'Diferente da estrutura "ENQUANTO", a estrutura "REPITA ... ATÉ QUE (condição)" realiza o teste no final. Isso garante que o seu bloco de comandos interno:',
    options: {
      a: 'Nunca seja executado se a condição for verdadeira.',
      b: 'Seja executado no mínimo uma vez.',
      c: 'Seja cancelado imediatamente pelo sistema operativo.',
      d: 'Crie um loop infinito inevitável.'
    },
    correctAnswer: 'b',
    explanation: 'Por ser uma estrutura de pós-teste, os comandos internos são executados primeiro e só depois a condição é checada, garantindo ao menos uma execução.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['repita-ate', 'pos-teste', 'lacos']
  },
  {
    id: 'q-t81-13',
    topicId: 'topico-8-1',
    subtopic: 'Exemplos de Linguagens',
    question: 'Qual das linguagens a seguir é amplamente classificada como linguagem de programação de Alto Nível?',
    options: {
      a: 'Linguagem de Máquina (Código Binário puro)',
      b: 'Assembly x86',
      c: 'Python',
      d: 'Microcódigo de hardware'
    },
    correctAnswer: 'c',
    explanation: 'Python é uma linguagem de alto nível, caracterizada pela sua sintaxe intuitiva e abstração dos detalhes da máquina.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['python', 'alto-nivel', 'linguagens']
  },
  {
    id: 'q-t81-14',
    topicId: 'topico-8-1',
    subtopic: 'Operador Lógico NÃO (NOT)',
    question: 'Se a variável lógica "ativo" possui o valor FALSO, qual será o valor resultante da expressão: NÃO (ativo)?',
    options: {
      a: 'Falso',
      b: 'Verdadeiro',
      c: '0',
      d: 'Erro de compilação'
    },
    correctAnswer: 'b',
    explanation: 'O operador de negação lógica (NÃO / NOT) inverte o valor-verdade da proposição: NÃO(Falso) = Verdadeiro.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['nao', 'not', 'negacao-logica']
  },
  {
    id: 'q-t81-15',
    topicId: 'topico-8-1',
    subtopic: 'Interpretação de Código Simples',
    question: 'Analise o seguinte trecho:\nx <- 10\ny <- 20\nx <- y\ny <- 5\nQuais são os valores finais de x e y, respetivamente?',
    options: {
      a: 'x = 10 e y = 20',
      b: 'x = 20 e y = 5',
      c: 'x = 5 e y = 5',
      d: 'x = 20 e y = 20'
    },
    correctAnswer: 'b',
    explanation: '1. x recebe 10. 2. y recebe 20. 3. x recebe o valor de y (portanto x passa a valer 20). 4. y recebe 5. Resultado final: x = 20 e y = 5.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['atribuicao', 'variaveis', 'teste-mesa']
  },

  // SUBÁREA 8.2 – Sistemas de Numeração e Conversões (15 questões)
  {
    id: 'q-t82-01',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Decimal → Binário',
    question: 'Qual é a representação do número decimal 25 na base binária (Base 2)?',
    options: {
      a: '11001₂',
      b: '10101₂',
      c: '11100₂',
      d: '10011₂'
    },
    correctAnswer: 'a',
    explanation: 'Divisões sucessivas por 2:\n25 ÷ 2 = 12 (Resto 1)\n12 ÷ 2 = 6 (Resto 0)\n6 ÷ 2 = 3 (Resto 0)\n3 ÷ 2 = 1 (Resto 1)\n1 ÷ 2 = 0 (Resto 1)\nLendo os restos de baixo para cima: 11001₂.\nConferindo por potências: 16 + 8 + 0 + 0 + 1 = 25.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['conversao', 'decimal-binario', 'base-2']
  },
  {
    id: 'q-t82-02',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Binário → Decimal',
    question: 'Ao converter o número binário 10110₂ para o sistema decimal (Base 10), obtemos:',
    options: {
      a: '20',
      b: '22',
      c: '26',
      d: '30'
    },
    correctAnswer: 'b',
    explanation: 'Posições e potências de 2:\n1×2⁴ + 0×2³ + 1×2² + 1×2¹ + 0×2⁰\n= 16 + 0 + 4 + 2 + 0 = 22₁₀.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['conversao', 'binario-decimal', 'base-10']
  },
  {
    id: 'q-t82-03',
    topicId: 'topico-8-2',
    subtopic: 'Tabela Hexadecimal',
    question: 'No sistema de numeração Hexadecimal (Base 16), quais são os valores decimais representados pelas letras A, C e F, respetivamente?',
    options: {
      a: 'A = 1, C = 3, F = 6',
      b: 'A = 10, C = 12, F = 15',
      c: 'A = 11, C = 13, F = 16',
      d: 'A = 9, C = 11, F = 14'
    },
    correctAnswer: 'b',
    explanation: 'No sistema hexadecimal: 0-9 têm os seus valores comuns, e A=10, B=11, C=12, D=13, E=14, F=15.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['hexadecimal', 'tabela-hex', 'equivalencias']
  },
  {
    id: 'q-t82-04',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Binário → Hexadecimal',
    question: 'Qual é o valor hexadecimal equivalente ao número binário 11111010₂?',
    options: {
      a: 'FA₁₆',
      b: 'AF₁₆',
      c: 'E9₁₆',
      d: 'FB₁₆'
    },
    correctAnswer: 'a',
    explanation: 'Agrupa-se de 4 em 4 bits da direita para a esquerda:\n1111 1010\n1111₂ = 15 = F\n1010₂ = 10 = A\nResultado: FA₁₆.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['binario-hexadecimal', 'conversao-rapida', 'nibble']
  },
  {
    id: 'q-t82-05',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Hexadecimal → Decimal',
    question: 'O valor hexadecimal 2E₁₆ corresponde a qual valor no sistema decimal (Base 10)?',
    options: {
      a: '46',
      b: '30',
      c: '28',
      d: '62'
    },
    correctAnswer: 'a',
    explanation: '2E₁₆ = (2 × 16¹) + (E × 16⁰).\nComo E = 14: (2 × 16) + (14 × 1) = 32 + 14 = 46₁₀.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['hex-decimal', 'conversao', 'base-16']
  },
  {
    id: 'q-t82-06',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Decimal → Octal',
    question: 'Convertendo o número decimal 67₁₀ para a base Octal (Base 8), obtemos:',
    options: {
      a: '103₈',
      b: '76₈',
      c: '83₈',
      d: '112₈'
    },
    correctAnswer: 'a',
    explanation: 'Divisões sucessivas por 8:\n67 ÷ 8 = 8 com resto 3\n8 ÷ 8 = 1 com resto 0\n1 ÷ 8 = 0 com resto 1\nLendo de baixo para cima: 103₈.\nVerificação: 1×8² + 0×8¹ + 3×8⁰ = 64 + 0 + 3 = 67.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['decimal-octal', 'divisao-sucessiva', 'base-8']
  },
  {
    id: 'q-t82-07',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Binário → Octal',
    question: 'Qual é o valor em base Octal do número binário 110101₂?',
    options: {
      a: '65₈',
      b: '53₈',
      c: '71₈',
      d: '45₈'
    },
    correctAnswer: 'a',
    explanation: 'Agrupando de 3 em 3 bits (pois 8 = 2³):\n(110) (101)\n110₂ = 6\n101₂ = 5\nResultado: 65₈.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['binario-octal', 'agrupamento-3bits']
  },
  {
    id: 'q-t82-08',
    topicId: 'topico-8-2',
    subtopic: 'Adição Binária',
    question: 'Qual é o resultado da soma binária: 1011₂ + 0110₂?',
    options: {
      a: '10001₂',
      b: '10000₂',
      c: '11001₂',
      d: '11111₂'
    },
    correctAnswer: 'a',
    explanation: 'Em decimal: 1011₂ = 11 e 0110₂ = 6. A soma 11 + 6 = 17.\n17 em binário é 10001₂ (16 + 1).\nSoma bit a bit:\n  1011\n+ 0110\n= 10001₂ (com transporte "vai um").',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['adicao-binaria', 'operacoes-binarias']
  },
  {
    id: 'q-t82-09',
    topicId: 'topico-8-2',
    subtopic: 'Sistemas Posicionais',
    question: 'Quantos símbolos (algarismos) distintos são utilizados, respetivamente, nos sistemas Octal, Decimal e Hexadecimal?',
    options: {
      a: '8, 10 e 16',
      b: '7, 9 e 15',
      c: '8, 10 e 12',
      d: '2, 8 e 10'
    },
    correctAnswer: 'a',
    explanation: 'Octal utiliza 8 dígitos (0 a 7); Decimal utiliza 10 dígitos (0 a 9); Hexadecimal utiliza 16 símbolos (0 a 9 e A a F).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['bases-numericas', 'simbolos', 'algarismos']
  },
  {
    id: 'q-t82-10',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Decimal → Hexadecimal',
    question: 'Qual é a representação em hexadecimal do número decimal 255₁₀?',
    options: {
      a: 'FF₁₆',
      b: 'FE₁₆',
      c: 'AA₁₆',
      d: '100₁₆'
    },
    correctAnswer: 'a',
    explanation: '255 ÷ 16 = 15 com resto 15. Como 15 em hexadecimal é F, o quociente e resto resultam em FF₁₆ (15 × 16 + 15 = 240 + 15 = 255).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['decimal-hexadecimal', 'ff', '255']
  },
  {
    id: 'q-t82-11',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Hexadecimal → Binário',
    question: 'A sequência hexadecimal 3C₁₆ equivale a qual número no sistema binário?',
    options: {
      a: '00111100₂',
      b: '00101011₂',
      c: '11000011₂',
      d: '01001110₂'
    },
    correctAnswer: 'a',
    explanation: 'Converte-se cada dígito diretamente para 4 bits:\n3 = 0011\nC = 12 = 1100\nJuntando: 00111100₂ (ou 111100₂).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['hex-binario', 'conversao', 'nibbles']
  },
  {
    id: 'q-t82-12',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Octal → Decimal',
    question: 'Qual é o valor decimal do número octal 73₈?',
    options: {
      a: '59',
      b: '73',
      c: '64',
      d: '81'
    },
    correctAnswer: 'a',
    explanation: '73₈ = (7 × 8¹) + (3 × 8⁰) = (7 × 8) + (3 × 1) = 56 + 3 = 59₁₀.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['octal-decimal', 'conversao', 'potencias']
  },
  {
    id: 'q-t82-13',
    topicId: 'topico-8-2',
    subtopic: 'Subtração Binária Simples',
    question: 'Qual é o resultado da operação binária: 1010₂ - 0011₂?',
    options: {
      a: '0111₂',
      b: '0101₂',
      c: '1001₂',
      d: '0110₂'
    },
    correctAnswer: 'a',
    explanation: 'Em decimal: 1010₂ = 10 e 0011₂ = 3. A subtração 10 - 3 = 7.\n7 em binário é 0111₂ (4 + 2 + 1 = 7).',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['subtracao-binaria', 'operacoes']
  },
  {
    id: 'q-t82-14',
    topicId: 'topico-8-2',
    subtopic: 'Potências de Base 2',
    question: 'Quantos valores numéricos distintos podem ser representados exatamente com 8 bits (1 Byte)?',
    options: {
      a: '128 (de 0 a 127)',
      b: '256 (de 0 a 255)',
      c: '512 (de 0 a 511)',
      d: '1024 (de 0 a 1023)'
    },
    correctAnswer: 'b',
    explanation: 'Com n bits representam-se 2ⁿ combinações distintas. Com 8 bits: 2⁸ = 256 valores (no intervalo de 0 a 255 em inteiros sem sinal).',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['potencias-2', 'byte', 'combinacoes']
  },
  {
    id: 'q-t82-15',
    topicId: 'topico-8-2',
    subtopic: 'Conversão Octal ↔ Hexadecimal',
    question: 'Para converter o número octal 77₈ para hexadecimal, o procedimento mais direto consiste em converter primeiro para binário e depois agrupar em 4 bits. Qual é o resultado?',
    options: {
      a: '3F₁₆',
      b: '77₁₆',
      c: '4E₁₆',
      d: '2B₁₆'
    },
    correctAnswer: 'a',
    explanation: '1. 77₈ em binário (3 bits cada): 7=111, 7=111 → 111111₂.\n2. Agrupa-se em 4 bits da direita: (0011) (1111).\n3. 0011 = 3 e 1111 = F → 3F₁₆.\nVerificação: 77₈ = 7×8 + 7 = 63₁₀. 3F₁₆ = 3×16 + 15 = 63₁₀.',
    difficulty: 'dificil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['octal-hexadecimal', 'conversao-indireta']
  },

  // SUBÁREA 8.3 – Arquitetura dos Computadores
  {
    id: 'q-t83-01',
    topicId: 'topico-8-3',
    subtopic: 'Registos da CPU: Program Counter (PC)',
    question: 'Qual registo interno da CPU tem a função específica de armazenar o endereço de memória da PRÓXIMA instrução que deve ser buscada e executada?',
    options: {
      a: 'PC (Program Counter / Contador de Programa)',
      b: 'IR (Instruction Register / Registo de Instrução)',
      c: 'ACC (Acumulador)',
      d: 'MAR (Memory Address Register)'
    },
    correctAnswer: 'a',
    explanation: 'O Program Counter (PC) aponta sempre para o endereço da próxima instrução no fluxo do programa, sendo incrementado automaticamente a cada ciclo de busca.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['pc', 'registos', 'cpu', 'ciclo-instrucao']
  },
  {
    id: 'q-t83-02',
    topicId: 'topico-8-3',
    subtopic: 'Registo de Instrução (IR)',
    question: 'O registo interno da CPU que armazena a instrução que está ATUALMENTE a ser decodificada e executada pela Unidade de Controlo é o:',
    options: {
      a: 'IR (Instruction Register)',
      b: 'PC (Program Counter)',
      c: 'MBR (Memory Buffer Register)',
      d: 'Stack Pointer'
    },
    correctAnswer: 'a',
    explanation: 'O IR guarda a instrução corrente após ter sido buscada na RAM, permitindo que a Unidade de Controlo a decodifique.',
    difficulty: 'medio',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['ir', 'instrucao', 'cpu', 'registos']
  },
  {
    id: 'q-t83-03',
    topicId: 'topico-8-3',
    subtopic: 'Papel da ALU na CPU',
    question: 'Na arquitetura dos computadores, a ALU (Unidade Lógica e Aritmética) recebe os seus operandos a partir dos registos e:',
    options: {
      a: 'Salva os ficheiros em formato PDF.',
      b: 'Executa operações fundamentais como soma, subtração, deslocamento de bits (shift), AND, OR e NOT lógicos.',
      c: 'Controla a velocidade do ventilador.',
      d: 'Gera endereços de IP.'
    },
    correctAnswer: 'b',
    explanation: 'A ALU é a calculadora central da CPU, executando todas as operações aritméticas e lógicas solicitadas pelo código de operação da instrução.',
    difficulty: 'facil',
    source: 'Questão gerada para estudo – não oficial.',
    createdAt: '2026-08-26',
    tags: ['alu', 'operacoes-logicas', 'cpu']
  }
];

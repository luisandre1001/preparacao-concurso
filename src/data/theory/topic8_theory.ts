import { StudyMaterial } from '../../types';

export const TOPIC_8_THEORY: StudyMaterial = {
  topicId: 'topico-8',
  title: 'Tópico 8 – Sistemas de Gestão de Bases de Dados, Linguagens de Programação e Sistemas de Numeração',
  overview: 'Tópico trifásico crucial do programa: Módulo A (Bases de Dados e SQL), Módulo B (Linguagens de Programação e Compiladores) e Módulo C (Sistemas de Numeração: Decimal, Binário, Octal e Hexadecimal com conversões passo a passo).',
  introduction: `O Tópico 8 é o módulo mais denso e abrangente de todo o programa do 6.º Grau, subdividido em três grandes pilares técnicos essenciais para a formação do candidato:

• **Módulo A – Sistemas de Gestão de Bases de Dados (SGBD)**: Estrutura relacional de dados, tabelas, campos, registos, chaves primárias e estrangeiras, integridade referencial e comandos SQL (SELECT, INSERT, UPDATE, DELETE).
• **Módulo B – Linguagens de Programação**: Classificação de linguagens (baixo vs alto nível), paradigmas de tradução (Compilador vs Interpretador), tipos de dados, operadores e estruturas lógicas.
• **Módulo C – Sistemas de Numeração**: O núcleo matemático digital. Compreensão aprofundada das bases 10 (Decimal), 2 (Binário), 8 (Octal) e 16 (Hexadecimal), dominando todos os métodos de conversão entre bases com dezenas de exercícios práticos resolvidos passo a passo.`,
  learningObjectives: [
    'Módulo A: Definir Base de Dados e SGBD (ex: MySQL, PostgreSQL, Access, Oracle).',
    'Módulo A: Compreender a anatomia relacional: Tabela (Entidade), Campo (Coluna/Atributo), Registo (Linha/Tuplo), Chave Primária (Primary Key) e Chave Estrangeira (Foreign Key).',
    'Módulo A: Identificar os quatro comandos SQL fundamentais: SELECT, INSERT, UPDATE e DELETE.',
    'Módulo B: Diferenciar linguagens de baixo nível (Assembly/Máquina) de linguagens de alto nível (Python, C, Java, Pascal).',
    'Módulo B: Comparar rigorosamente o funcionamento de Compiladores (geram código executável único) com Interpretadores (traduzem linha a linha em tempo real).',
    'Módulo C: Dominar a representação posicional dos sistemas Decimal (0-9), Binário (0-1), Octal (0-7) e Hexadecimal (0-9, A-F onde A=10 a F=15).',
    'Módulo C: Executar com rapidez e sem erro as 8 rotas de conversão numérica: Decimal <-> Binário, Decimal <-> Octal, Decimal <-> Hexadecimal e Binário <-> Hexadecimal.'
  ],
  subtopics: [
    {
      subtopicId: '8.1',
      title: '8.1 Módulo A: Sistemas de Gestão de Bases de Dados (SGBD)',
      whatIs: 'Uma Base de Dados é uma coleção estruturada, organizada e integrada de dados inter-relacionados. Um SGBD (Sistema de Gestão de Bases de Dados ou DBMS) é o software responsável por criar, manter, consultar e controlar a segurança e o acesso a esses dados.',
      purpose: 'Eliminar redundâncias desnecessárias, garantir a integridade dos dados e permitir consultas instantâneas a milhões de registos.',
      howItWorks: 'O modelo mais utilizado é o Modelo Relacional, onde os dados são organizados em Tabelas bidimensionais ligadas entre si.',
      keyCharacteristics: [
        'Tabela (ou Relação): Estrutura formada por linhas e colunas que armazena dados sobre uma entidade (ex: Tabela "Alunos", Tabela "Cursos").',
        'Campo (ou Atributo/Coluna): A menor unidade com significado atómico (ex: Nome, Idade, Bilhete_Identidade).',
        'Registo (ou Tuplo/Linha): O conjunto completo de todos os campos que descrevem um elemento individual específico (ex: a linha com os dados completos do aluno João Manuel).',
        'Chave Primária (Primary Key - PK): Campo (ou conjunto de campos) cujo valor é estritamente ÚNICO e NÃO-NULO em toda a tabela, servindo para identificar de forma exclusiva cada registo (ex: Número do Bilhete de Identidade ou ID_Aluno).',
        'Chave Estrangeira (Foreign Key - FK): Campo numa tabela que faz referência à Chave Primária de outra tabela, criando um relacionamento e garantindo a Integridade Referencial.',
        'Linguagem SQL (Structured Query Language): Padrão mundial de comunicação com bases de dados relacionais.\n  • SELECT: Consulta e recupera dados (ex: SELECT * FROM Alunos WHERE Nota >= 10;)\n  • INSERT: Insere novos registos (ex: INSERT INTO Alunos VALUES (\'Manuel\', 14);)\n  • UPDATE: Atualiza registos existentes (ex: UPDATE Alunos SET Nota = 16 WHERE ID = 1;)\n  • DELETE: Elimina registos da tabela (ex: DELETE FROM Alunos WHERE ID = 5;).'
      ],
      practicalExamples: [
        'Numa escola, a tabela "Matriculas" contém o campo ID_Aluno (Chave Estrangeira) que se liga à tabela "Alunos" (onde ID_Aluno é Chave Primária). O SGBD não permite matricular um aluno que não exista previamente na tabela Alunos.'
      ],
      comparisonNotes: 'Chave Primária identifica a linha atual de forma única; Chave Estrangeira cria a ponte com outra tabela.',
      whatToMemorize: [
        'Tabela = Relação; Coluna = Campo/Atributo; Linha = Registo/Tuplo.',
        'Chave Primária não pode ter valores repetidos nem vazios (Nulos).',
        'Os 4 comandos SQL essenciais são: SELECT (consultar), INSERT (inserir), UPDATE (atualizar) e DELETE (apagar).'
      ]
    },
    {
      subtopicId: '8.2',
      title: '8.2 Módulo B: Linguagens de Programação, Compiladores e Interpretadores',
      whatIs: 'Linguagem de programação é um conjunto formal de regras sintáticas e semânticas utilizado por programadores para escrever instruções (código-fonte) que o computador deve executar.',
      purpose: 'Construir programas, sistemas operativos, jogos e soluções de software.',
      howItWorks: 'Como a CPU física só entende impulsos de 0 e 1 (Linguagem de Máquina), as linguagens humanas precisam de ser traduzidas através de Compiladores ou Interpretadores.',
      keyCharacteristics: [
        'Linguagens de Baixo Nível: Muito próximas dos circuitos elétricos da máquina. Exemplos: Linguagem de Máquina (código binário puro) e Linguagem Assembly (código mnemónico, ex: MOV, ADD). Vantagem: Máxima velocidade e controlo. Desvantagem: Dificuldade extrema de leitura humana e dependência total da arquitetura do chip.',
        'Linguagens de Alto Nível: Próximas da linguagem humana e do inglês formal. Exemplos: Python, C, C++, Java, Pascal, C#, JavaScript. Vantagem: Fácil aprendizagem e portabilidade entre computadores diferentes.',
        'Compilador: Traduz TODO o código-fonte de uma só vez antes da execução, gerando um ficheiro executável independente (.exe). Se houver erros, interrompe a compilação. Exemplos: C, C++, Pascal, Rust. Vantagem: Execução rápida.',
        'Interpretador: Lê, traduz e executa o código-fonte linha a linha, em tempo real, cada vez que o programa é aberto. Exemplos: Python, JavaScript, PHP. Vantagem: Facilidade de testes e desenvolvimento ágil.'
      ],
      practicalExamples: [
        'Escrever um programa em C e compilar com gcc para gerar o programa.exe (Compilação).\nEscrever um script em Python e executá-lo diretamente com python script.py (Interpretação).'
      ],
      comparisonNotes: 'Compilador analisa o programa todo antes de rodar; Interpretador traduz e executa linha por linha.',
      whatToMemorize: [
        'Linguagem de Máquina é a única compreendida diretamente pela CPU sem tradução.',
        'Compilador gera ficheiro executável (.exe); Interpretador executa linha a linha.'
      ]
    },
    {
      subtopicId: '8.3',
      title: '8.3 Módulo C: Sistemas de Numeração (Decimal, Binário, Octal e Hexadecimal)',
      whatIs: 'Sistemas matemáticos de base posicional que representam quantidades numéricas através de um conjunto finito de símbolos (algarismos).',
      purpose: 'Permitir a representação, cálculo e codificação de estados lógicos e circuitos eletrónicos.',
      howItWorks: 'O valor de cada dígito depende da sua posição, multiplicado pela base elevada à potência da posição (da direita para a esquerda, começando na potência 0).',
      keyCharacteristics: [
        'Sistema Decimal (Base 10): O sistema humano do dia a dia. Utiliza 10 algarismos: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.',
        'Sistema Binário (Base 2): O sistema nativo dos circuitos digitais. Utiliza apenas 2 algarismos: 0 e 1.',
        'Sistema Octal (Base 8): Utiliza 8 algarismos: 0, 1, 2, 3, 4, 5, 6, 7 (não existem os algarismos 8 nem 9). Cada dígito octal representa exatamente 3 bits binários (2^3 = 8).',
        'Sistema Hexadecimal (Base 16): Utiliza 16 símbolos: os dígitos de 0 a 9 e as letras A, B, C, D, E, F.\n  • A = 10\n  • B = 11\n  • C = 12\n  • D = 13\n  • E = 14\n  • F = 15\nCada dígito hexadecimal representa exatamente 4 bits binários (um Nibble, 2^4 = 16).'
      ],
      practicalExamples: [
        'A cor branca em código HTML/CSS: #FFFFFF (Hexadecimal).\nO número 10 em decimal equivale a 1010 em binário, 12 em octal e A em hexadecimal.'
      ],
      comparisonNotes: 'Na base 8 o maior algarismo é o 7; na base 16 a letra F vale 15.',
      whatToMemorize: [
        'Base 2: {0, 1}',
        'Base 8: {0, 1, 2, 3, 4, 5, 6, 7}',
        'Base 10: {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}',
        'Base 16: {0..9, A=10, B=11, C=12, D=13, E=14, F=15}',
        '1 dígito Hexadecimal = 4 bits; 1 dígito Octal = 3 bits.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Tabela de Equivalência Numérica Fundamental (0 a 15)', explanation: 'Dec 0 = Bin 0000 = Oct 00 = Hex 0\nDec 1 = Bin 0001 = Oct 01 = Hex 1\nDec 2 = Bin 0010 = Oct 02 = Hex 2\nDec 3 = Bin 0011 = Oct 03 = Hex 3\nDec 4 = Bin 0100 = Oct 04 = Hex 4\nDec 5 = Bin 0101 = Oct 05 = Hex 5\nDec 6 = Bin 0110 = Oct 06 = Hex 6\nDec 7 = Bin 0111 = Oct 07 = Hex 7\nDec 8 = Bin 1000 = Oct 10 = Hex 8\nDec 9 = Bin 1001 = Oct 11 = Hex 9\nDec 10 = Bin 1010 = Oct 12 = Hex A\nDec 11 = Bin 1011 = Oct 13 = Hex B\nDec 12 = Bin 1100 = Oct 14 = Hex C\nDec 13 = Bin 1101 = Oct 15 = Hex D\nDec 14 = Bin 1110 = Oct 16 = Hex E\nDec 15 = Bin 1111 = Oct 17 = Hex F' },
    { title: 'Integridade Referencial', explanation: 'Regra de base de dados que garante que uma Chave Estrangeira não pode apontar para um registo inexistente na tabela mãe.' },
    { title: 'Bytecode e Máquina Virtual', explanation: 'Código intermediário gerado por linguagens como Java ou C# que é executado por uma Máquina Virtual (JVM/.NET CLR) combinando compilação prévia com interpretação Just-In-Time (JIT).' }
  ],
  comparativeTables: [
    {
      title: 'Tabela de Métodos de Conversão entre Bases Numéricas',
      headers: ['Conversão Pretendida', 'Método Matemático Aplicado', 'Regra de Ouro'],
      rows: [
        ['Decimal -> Binário', 'Divisões sucessivas por 2', 'Juntar os restos da última divisão para a primeira (de baixo para cima)'],
        ['Binário -> Decimal', 'Soma das potências de base 2 (2^n)', 'Multiplicar cada bit pela sua potência 2^0, 2^1, 2^2, 2^3... da direita para a esquerda'],
        ['Decimal -> Octal', 'Divisões sucessivas por 8', 'Juntar os restos das divisões por 8 de baixo para cima'],
        ['Octal -> Decimal', 'Soma das potências de base 8 (8^n)', 'Multiplicar cada dígito por 8^0, 8^1, 8^2...'],
        ['Decimal -> Hexadecimal', 'Divisões sucessivas por 16', 'Converter restos de 10 a 15 nas letras A a F, lidos de baixo para cima'],
        ['Hexadecimal -> Decimal', 'Soma das potências de base 16 (16^n)', 'Multiplicar os valores numéricos dos dígitos/letras por 16^0, 16^1, 16^2...'],
        ['Binário -> Hexadecimal', 'Agrupamento de 4 em 4 bits', 'Agrupar bits em quartetos da direita para a esquerda e converter cada grupo para dígito/letra Hex'],
        ['Hexadecimal -> Binário', 'Expansão direta de cada dígito em 4 bits', 'Substituir cada dígito/letra Hex pelo seu valor binário exato de 4 bits']
      ]
    },
    {
      title: 'Tabela Comparativa: Compilador vs Interpretador',
      headers: ['Característica', 'Compilador', 'Interpretador'],
      rows: [
        ['Processamento', 'Analisa e traduz todo o código antes da execução', 'Traduz e executa linha por linha em tempo real'],
        ['Ficheiro de Saída', 'Gera um ficheiro binário executável (.exe / objeto)', 'Não gera executável, requer o interpretador sempre presente'],
        ['Velocidade de Execução', 'Muito rápida (código de máquina nativo)', 'Mais lenta (overhead de tradução contínua)'],
        ['Deteção de Erros', 'Apresenta todos os erros de sintaxe de uma só vez', 'Interrompe o programa no momento exato em que encontra o erro'],
        ['Linguagens de Exemplo', 'C, C++, Pascal, Fortran, Go, Rust', 'Python, JavaScript, PHP, Ruby']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Manual Completo de Conversões Passo a Passo',
      content: `1. Decimal para Binário:
Exemplo: Converter (25)₁₀ para Binário.
• 25 ÷ 2 = 12 (Resto = 1)
• 12 ÷ 2 = 6  (Resto = 0)
• 6 ÷ 2 = 3   (Resto = 0)
• 3 ÷ 2 = 1   (Resto = 1)
• 1 ÷ 2 = 0   (Resto = 1)
Lendo os restos de baixo para cima: (11001)₂.

2. Binário para Decimal:
Exemplo: Converter (11001)₂ para Decimal.
= 1×2⁴ + 1×2³ + 0×2² + 0×2¹ + 1×2⁰
= 1×16 + 1×8 + 0×4 + 0×2 + 1×1
= 16 + 8 + 0 + 0 + 1 = (25)₁₀.

3. Decimal para Hexadecimal:
Exemplo: Converter (188)₁₀ para Hexadecimal.
• 188 ÷ 16 = 11 (Resto = 12).
Como 11 = B e 12 = C na base 16, o resultado é: (BC)₁₆.

4. Hexadecimal para Decimal:
Exemplo: Converter (2F)₁₆ para Decimal.
Lembrar que F = 15.
= 2×16¹ + 15×16⁰ = 32 + 15 = (47)₁₀.

5. Binário para Hexadecimal (Método Rápido por Quartetos):
Exemplo: Converter (11010110)₂ para Hexadecimal.
Passo 1: Separar em grupos de 4 bits da direita para a esquerda: [1101] [0110]
Passo 2: Converter cada quarteto:
• 1101 = 8+4+0+1 = 13 = D
• 0110 = 0+4+2+0 = 6
Resultado: (D6)₁₆.`,
      codeOrFormula: 'Potências de 2: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024'
    }
  ],
  practicalExamples: [
    {
      title: 'Conversão Prática de Binário para Octal',
      scenario: 'Converter o número binário (101110)₂ para a base Octal (Base 8).',
      solution: '1. Agrupar em trios de bits (3 em 3) da direita para a esquerda: [101] [110].\n2. Converter cada trio:\n• 101 = 4+0+1 = 5\n• 110 = 4+2+0 = 6\n3. Juntar os dígitos: (56)₈.\nVerificação em decimal: 101110₂ = 32+8+4+2 = 46₁₀; 56₈ = 5×8 + 6 = 46₁₀. Correto!'
    }
  ],
  keyMemorizationPoints: [
    '1. Chave Primária identifica um registo de forma única e nunca aceita valores Nulos.',
    '2. Chave Estrangeira cria relacionamentos entre tabelas garantindo a integridade referencial.',
    '3. Comandos SQL: SELECT (pesquisa), INSERT (adiciona), UPDATE (altera), DELETE (remove).',
    '4. Compilador traduz o programa inteiro de uma vez; Interpretador traduz linha por linha.',
    '5. As bases numéricas são: Binário (2), Octal (8), Decimal (10) e Hexadecimal (16).',
    '6. Em Hexadecimal: A=10, B=11, C=12, D=13, E=14, F=15.',
    '7. Para converter Decimal para qualquer base, realizam-se divisões sucessivas pela base de destino e leem-se os restos de baixo para cima.',
    '8. Para converter qualquer base para Decimal, faz-se a soma ponderada dos dígitos pelas potências da base.',
    '9. 1 dígito Hexadecimal corresponde a um grupo exato de 4 bits binários.',
    '10. 1 dígito Octal corresponde a um grupo exato de 3 bits binários.'
  ],
  summaryBulletPoints: [
    'SGBDs gerem com segurança grandes volumes de dados através do modelo relacional.',
    'Linguagens de alto nível aproximam a programação do raciocínio humano.',
    'O domínio da matemática binária e hexadecimal é a chave para a pontuação máxima nas questões de cálculo da prova.'
  ],
  commonMistakes: [
    {
      mistake: 'Escrever dígitos 8 ou 9 num número do sistema Octal.',
      correction: 'A base Octal possui apenas os dígitos de 0 a 7. Um número como "487" é INVÁLIDO em Octal.'
    },
    {
      mistake: 'Esquecer que a letra A em hexadecimal vale 10 e não 1.',
      correction: 'Na base 16: A=10, B=11, C=12, D=13, E=14 e F=15.'
    },
    {
      mistake: 'Ler os restos das divisões sucessivas de cima para baixo.',
      correction: 'A leitura correta dos restos deve ser feita SEMPRE de baixo para cima (do último quociente/resto até ao primeiro resto obtido).'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual o valor decimal do número binário (1011)₂?',
      answer: '(1011)₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11 em decimal.'
    },
    {
      question: 'Converta o número decimal 45 para o sistema binário.',
      answer: '45 ÷ 2 = 22 (resto 1); 22 ÷ 2 = 11 (resto 0); 11 ÷ 2 = 5 (resto 1); 5 ÷ 2 = 2 (resto 1); 2 ÷ 2 = 1 (resto 0); 1 ÷ 2 = 0 (resto 1). Lendo de baixo para cima: (101101)₂.'
    },
    {
      question: 'Qual a diferença entre uma Chave Primária e uma Chave Estrangeira numa base de dados?',
      answer: 'A Chave Primária identifica unicamente cada registo dentro da sua própria tabela, sem duplicações ou valores nulos. A Chave Estrangeira é um campo que estabelece a ligação referencial com a chave primária de outra tabela.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-8-1',
      title: 'Exercício 1: Conversão Decimal para Hexadecimal',
      statement: 'Converta o número decimal (254)₁₀ para o sistema Hexadecimal.',
      stepByStepSolution: [
        '1. Dividir 254 por 16: 254 ÷ 16 = 15 com resto 14.',
        '2. Dividir o quociente 15 por 16: 15 ÷ 16 = 0 com resto 15.',
        '3. Converter os restos para os símbolos hexadecimais correspondentes:\n   • Resto 15 = F\n   • Resto 14 = E',
        '4. Ler os símbolos de baixo para cima: FE.'
      ],
      finalAnswer: '(FE)₁₆',
      pedagogicalTip: 'Para conferir: F×16¹ + E×16⁰ = 15×16 + 14×1 = 240 + 14 = 254. Perfeito!'
    },
    {
      id: 'ex-8-2',
      title: 'Exercício 2: Conversão de Hexadecimal para Binário',
      statement: 'Converta o número hexadecimal (3B)₁₆ diretamente para o sistema Binário.',
      stepByStepSolution: [
        '1. Isolar cada dígito hexadecimal: \'3\' e \'B\'.',
        '2. Converter o dígito 3 para 4 bits binários: 3 = 0011.',
        '3. Converter o símbolo B (que vale 11) para 4 bits: 11 = 8+2+1 = 1011.',
        '4. Juntar os blocos: 0011 1011.'
      ],
      finalAnswer: '(00111011)₂ ou (111011)₂',
      pedagogicalTip: 'A conversão direta por quartetos evita passar pelo sistema decimal e poupa tempo precioso na prova.'
    }
  ],
  keywords: ['SGBD', 'Base de Dados', 'Tabela', 'Campo', 'Registo', 'Chave Primária', 'Chave Estrangeira', 'SQL', 'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'Compilador', 'Interpretador', 'Linguagem de Alto Nível', 'Sistema Binário', 'Sistema Octal', 'Sistema Hexadecimal', 'Conversão de Bases', 'Divisões Sucessivas']
};

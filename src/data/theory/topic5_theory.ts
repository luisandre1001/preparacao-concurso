import { StudyMaterial } from '../../types';

export const TOPIC_5_THEORY: StudyMaterial = {
  topicId: 'topico-5',
  title: 'Tópico 5 – Folhas de Cálculo (Microsoft Excel & LibreOffice Calc)',
  overview: 'Estrutura de grelha, células e intervalos, operadores matemáticos e lógicos, referências relativas vs absolutas ($), e domínio rigoroso das funções SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONTAR, CONT.VALORES, SE, E e OU.',
  introduction: `As Folhas de Cálculo (ou Planilhas Eletrónicas) são ferramentas informáticas poderosas para a organização, manipulação, cálculo matemático, análise estatística e representação gráfica de dados numéricos e textuais.

No setor da Educação, são utilizadas diariamente para pautas de notas, médias de turmas, controlo de assiduidade e orçamentos escolares. As duas ferramentas de referência são o **Microsoft Excel** (formato .xlsx) e o **LibreOffice Calc** (formato .ods).

Neste tópico, o candidato aprenderá a mecânica de cálculo, o uso indispensável do sinal de igual (=), o travamento de referências com o símbolo de cifrão ($), e a sintaxe exata das fórmulas e funções lógicas mais exigidas em exames de concurso.`,
  learningObjectives: [
    'Compreender a hierarquia: Livro de Trabalho (Pasta de Trabalho) -> Folhas (Planilhas) -> Linhas, Colunas e Células.',
    'Identificar a notação correta de endereços de célula (Letra da Coluna + Número da Linha, ex: B4).',
    'Diferenciar a notação de dois pontos (:) para intervalos contínuos de ponto e vírgula (;) para elementos isolados.',
    'Dominar a diferença vital entre Referências Relativas (A1), Referências Absolutas ($A$1) e Referências Mistas ($A1 ou A$1).',
    'Dominar a sintaxe e resolução de fórmulas com as funções: SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONTAR, CONT.VALORES, SE, E, OU.',
    'Compreender a precedência de operadores aritméticos (^ antes de * e /, e estes antes de + e -).',
    'Aplicar filtros automáticos, ordenação de dados e geração de gráficos (Barras, Colunas, Linhas, Setores/Pizza).'
  ],
  subtopics: [
    {
      subtopicId: '5.1',
      title: '5.1 Estrutura Fundamental: Livro, Folha, Célula e Intervalos',
      whatIs: 'Um Livro de Trabalho é o ficheiro completo (ex: Pauta_Final.xlsx). Uma Folha é uma grelha individual dentro do livro. Uma Célula é a interseção entre uma Coluna vertical (identificada por letras A, B, C...) e uma Linha horizontal (identificada por números 1, 2, 3...).',
      purpose: 'Armazenar dados em posições unívocas e coordenadas matriciais para rápido cálculo.',
      howItWorks: 'Cada célula possui um endereço único formado pela letra da coluna seguido pelo número da linha (ex: C5 é a célula na coluna C e linha 5).',
      keyCharacteristics: [
        'Endereço de Célula: Ex: A1, D10, AA50.',
        'Intervalo Contínuo (: dois pontos): Representa "DE... ATÉ". Ex: A1:A5 engloba todas as células A1, A2, A3, A4 e A5.',
        'Seleção Discreta / Isolada (; ponto e vírgula): Representa "E". Ex: A1;A5 engloba APENAS as duas células A1 e A5.',
        'Barra de Fórmulas: Mostra o conteúdo real ou a fórmula por trás do valor exibido na célula selecionada.'
      ],
      practicalExamples: [
        'A pauta da 6.ª classe tem nomes nas colunas A (A2 a A30) e notas na coluna B (B2 a B30). O intervalo de notas da turma é B2:B30.'
      ],
      comparisonNotes: 'A1:A5 soma 5 células; A1;A5 soma apenas 2 células! Esta é uma das distinções mais cobradas em provas.',
      whatToMemorize: [
        ': (dois pontos) = "até" (intervalo contínuo).',
        '; (ponto e vírgula) = "e" (separador de argumentos/células isoladas).',
        'Toda fórmula ou função DEVE começar obrigatoriamente pelo sinal de igual (=).'
      ]
    },
    {
      subtopicId: '5.2',
      title: '5.2 Referências Relativas, Absolutas ($) e Mistas',
      whatIs: 'O modo como as referências a células se comportam quando uma fórmula é copiada ou arrastada (através da alça de preenchimento) para outras linhas ou colunas.',
      purpose: 'Permitir que fórmulas se ajustem automaticamente para linhas seguintes, ou manter uma célula de referência fixa (como uma taxa de imposto ou percentual fixo).',
      howItWorks: 'O símbolo de cifrão ($) colocado antes da letra fixa a coluna; colocado antes do número fixa a linha.',
      keyCharacteristics: [
        'Referência Relativa (ex: A1): Ao arrastar para baixo, vira A2, A3; ao arrastar para a direita, vira B1, C1.',
        'Referência Absoluta (ex: $A$1): Totalmente travada. Ao arrastar para qualquer direção, permanece rigorosamente $A$1.',
        'Referência Mista (ex: $A1): Coluna A travada, linha 1 livre para mudar ($A2, $A3).',
        'Referência Mista (ex: A$1): Coluna A livre (B$1, C$1), linha 1 travada.',
        'Tecla de atalho: A tecla F4 (no Excel) alterna rapidamente entre os tipos de referência (A1 -> $A$1 -> A$1 -> $A1).'
      ],
      practicalExamples: [
        'Se a célula B2 contém a fórmula =A1*2 e for copiada para a célula B3, a fórmula ajusta-se para =A2*2.\nSe a célula B2 contém =$A$1*2 e for copiada para B3, a fórmula continua =$A$1*2.'
      ],
      comparisonNotes: 'Sem o $, a fórmula acompanha o deslocamento relativo; com o $, a posição onde está o $ fica congelada.',
      whatToMemorize: [
        'O símbolo $ (cifrão) é o operador de fixação/congelamento de referências.',
        '$A$1 congela linha e coluna; $A1 congela apenas a coluna; A$1 congela apenas a linha.'
      ]
    },
    {
      subtopicId: '5.3',
      title: '5.3 Secção Especial: Funções que o Candidato Deve Dominar',
      whatIs: 'Fórmulas predefinidas no software que realizam cálculos complexos simplificando a escrita.',
      purpose: 'Calcular totais, médias, estatísticas e avaliações lógicas condicionais de forma instantânea.',
      howItWorks: 'Toda a função possui o formato: =NOME_DA_FUNÇÃO(argumento1; argumento2; ...)',
      keyCharacteristics: [
        '1. =SOMA(intervalo): Soma todos os valores numéricos contidos no intervalo. Ex: =SOMA(A1:A4).',
        '2. =MÉDIA(intervalo): Calcula a média aritmética simples dos valores numéricos. Ex: =MÉDIA(B1:B10).',
        '3. =MÁXIMO(intervalo): Retorna o maior valor numérico contido no intervalo. Ex: =MÁXIMO(C1:C20).',
        '4. =MÍNIMO(intervalo): Retorna o menor valor numérico contido no intervalo. Ex: =MÍNIMO(C1:C20).',
        '5. =CONTAR(intervalo) / CONT.NÚM: Conta quantas células no intervalo contêm números (ignora texto e células vazias).',
        '6. =CONT.VALORES(intervalo): Conta quantas células NÃO estão vazias (conta texto, números, erros e datas).',
        '7. =SE(teste_lógico; valor_se_verdadeiro; valor_se_falso): Avalia uma condição. Se for verdadeira retorna o segundo argumento; se falsa, retorna o terceiro.',
        '8. =E(condição1; condição2): Retorna VERDADEIRO apenas se TODAS as condições forem verdadeiras.',
        '9. =OU(condição1; condição2): Retorna VERDADEIRO se PELO MENOS UMA das condições for verdadeira.'
      ],
      practicalExamples: [
        'Cálculo de situação de aprovação de um aluno com nota na célula B2:\n=SE(B2>=10; "Aprovado"; "Reprovado")\nSe B2 valer 14, o ecrã mostra "Aprovado". Se valer 8, mostra "Reprovado".'
      ],
      comparisonNotes: 'CONTAR conta apenas células com números; CONT.VALORES conta qualquer célula preenchida (texto ou número).',
      whatToMemorize: [
        '=SOMA, =MÉDIA, =MÁXIMO e =MÍNIMO ignoram células com texto.',
        'A estrutura da função SE é: =SE(Teste; Se_Verdadeiro; Se_Falso).',
        'Operadores de comparação: = (igual), > (maior), < (menor), >= (maior ou igual), <= (menor ou igual), <> (diferente).'
      ]
    },
    {
      subtopicId: '5.4',
      title: '5.4 Operadores Aritméticos e Ordem de Precedência',
      whatIs: 'Símbolos matemáticos utilizados em fórmulas para indicar a operação a realizar.',
      purpose: 'Construir expressões matemáticas personalizadas com rigor na ordem de resolução.',
      howItWorks: 'O software resolve as operações seguindo estritamente as regras da matemática elementar.',
      keyCharacteristics: [
        'Operadores: + (Adição), - (Subtração), * (Multiplicação - usa asterisco), / (Divisão - usa barra), ^ (Exponenciação/Potência - usa acento circunflexo).',
        'Ordem de Precedência Matemática:\n1.º: Parênteses ( ) - do mais interno para o mais externo.\n2.º: Exponenciação (^).\n3.º: Multiplicação (*) e Divisão (/) - na ordem em que aparecem da esquerda para a direita.\n4.º: Adição (+) e Subtração (-) - na ordem em que aparecem da esquerda para a direita.'
      ],
      practicalExamples: [
        'Fórmula: =2 + 3 * 4\nResultado: 14 (resolve primeiro 3 * 4 = 12 e depois soma 2).\nFórmula: =(2 + 3) * 4\nResultado: 20 (os parênteses forçam a soma 2 + 3 = 5 primeiro, e depois multiplica por 4).'
      ],
      comparisonNotes: 'Nunca use a letra "x" para multiplicar nem ":" para dividir em fórmulas de Excel/Calc; use sempre * e /.',
      whatToMemorize: [
        '* é multiplicação; / é divisão; ^ é potência.',
        'A multiplicação e a divisão têm prioridade sobre a adição e a subtração.'
      ]
    },
    {
      subtopicId: '5.5',
      title: '5.5 Ordenação, Filtros e Gráficos',
      whatIs: 'Recursos para organizar grandes volumes de linhas e ilustrar visualmente tendências.',
      purpose: 'Facilitar a leitura de relatórios e a tomada de decisões pedagógicas.',
      howItWorks: 'O utilizador seleciona os dados e aplica ferramentas da barra de dados ou do menu Inserir.',
      keyCharacteristics: [
        'Ordenação (Sort): Classificar dados em ordem Crescente (A a Z, 1 a 9) ou Decrescente (Z a A, 9 a 1).',
        'AutoFiltro (Filter): Insere setas no cabeçalho das colunas para exibir apenas as linhas que cumprem determinados critérios (ex: mostrar apenas alunos com nota < 10), ocultando temporariamente as restantes.',
        'Gráfico de Colunas / Barras: Ideal para comparar valores entre diferentes categorias (ex: notas por disciplina).',
        'Gráfico de Setores (Pizza / Circular): Ideal para mostrar a proporção das partes em relação a um todo de 100% (ex: percentagem de aprovados vs reprovados).',
        'Gráfico de Linhas: Ideal para acompanhar a evolução de valores ao longo do tempo (ex: médias ao longo dos 3 trimestres).'
      ],
      practicalExamples: [
        'Ativar o filtro na coluna "Município" da tabela do concurso e selecionar apenas "Menongue" para ver os candidatos da capital provincial.'
      ],
      comparisonNotes: 'O filtro não apaga dados; apenas oculta temporariamente as linhas que não atendem ao critério selecionado.',
      whatToMemorize: [
        'Filtro oculta linhas temporariamente sem apagar nada.',
        'Gráfico de Pizza/Setores é apropriado para proporções percentuais de um total de 100%.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Alça de Preenchimento (Fill Handle)', explanation: 'O pequeno quadrado preto/verde no canto inferior direito da célula ativa que, quando arrastado, copia a fórmula ou completa séries automáticas (dias da semana, meses, números sequenciais).' },
    { title: 'Erro #DIV/0!', explanation: 'Erro gerado na folha de cálculo quando uma fórmula tenta dividir qualquer número por zero (0) ou por uma célula em branco.' },
    { title: 'Erro #VALOR!', explanation: 'Ocorre quando uma fórmula espera um número mas recebe um texto no seu argumento (ex: =A1+B1 onde B1 contém a palavra "Dez").' }
  ],
  comparativeTables: [
    {
      title: 'Tabela de Funções Essenciais do Concurso',
      headers: ['Função', 'Sintaxe Exata', 'O que faz', 'Exemplo Prático (A1=10, A2=20, A3=Texto)'],
      rows: [
        ['SOMA', '=SOMA(núm1; [núm2]; ...)', 'Soma todos os números do intervalo', '=SOMA(A1:A2) -> Resultado: 30'],
        ['MÉDIA', '=MÉDIA(núm1; [núm2]; ...)', 'Calcula a média aritmética', '=MÉDIA(A1:A2) -> Resultado: 15'],
        ['MÁXIMO', '=MÁXIMO(intervalo)', 'Devolve o maior valor numérico', '=MÁXIMO(A1:A2) -> Resultado: 20'],
        ['MÍNIMO', '=MÍNIMO(intervalo)', 'Devolve o menor valor numérico', '=MÍNIMO(A1:A2) -> Resultado: 10'],
        ['CONTAR', '=CONTAR(intervalo)', 'Conta células com números', '=CONTAR(A1:A3) -> Resultado: 2 (ignora texto)'],
        ['CONT.VALORES', '=CONT.VALORES(intervalo)', 'Conta células não vazias (números e texto)', '=CONT.VALORES(A1:A3) -> Resultado: 3'],
        ['SE', '=SE(teste; valor_se_v; valor_se_f)', 'Condicional: se teste for verdadeiro faz X, senão Y', '=SE(A1>=10; "Apto"; "Não") -> "Apto"']
      ]
    },
    {
      title: 'Tabela Comparativa: Excel (.xlsx) vs Calc (.ods)',
      headers: ['Característica', 'Microsoft Excel', 'LibreOffice Calc'],
      rows: [
        ['Desenvolvedor', 'Microsoft Corporation', 'The Document Foundation'],
        ['Formato Padrão', '.xlsx (OpenXML)', '.ods (OpenDocument Spreadsheet)'],
        ['Licença', 'Comercial / Proprietária', 'Software Livre / Código Aberto / Gratuita'],
        ['Separador de Argumentos', 'Ponto e vírgula (;) no padrão português', 'Ponto e vírgula (;)'],
        ['Início de Fórmulas', 'Obrigatório sinal de igual (=)', 'Obrigatório sinal de igual (=)']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Guia de Resolução de Questões com Fórmulas e Cifrão ($)',
      content: `Passo a passo infalível para resolver questões de arrasto de fórmulas em concurso:
1. Identifique a célula de origem e a célula de destino (ex: fórmula em B2 arrastada para D4).
2. Calcule o deslocamento de colunas e linhas:
   • Coluna B para D = avançou 2 colunas para a direita (+2).
   • Linha 2 para 4 = avançou 2 linhas para baixo (+2).
3. Aplique o deslocamento nas referências da fórmula que NÃO têm cifrão ($):
   • Se a fórmula for =$A$1 + B2:
     - $A$1 tem $ na coluna e na linha -> Permanece rigorosamente $A$1.
     - B2 não tem $: a coluna B (+2) vira D; a linha 2 (+2) vira 4 -> vira D4.
4. Fórmula final em D4: =$A$1 + D4.`,
      codeOrFormula: '=$A$1 + B2 (em B2) arrastada para D4 torna-se: =$A$1 + D4'
    }
  ],
  practicalExamples: [
    {
      title: 'Cálculo de Média Ponderada e Avaliação com Função SE Composta',
      scenario: 'Um aluno tem Nota de Trabalho = 12 (célula A1) com peso 40%, e Nota de Prova = 15 (célula B1) com peso 60%. Calcular a média final em C1 e em D1 indicar "Aprovado" se a média for >= 10 ou "Recurso" se for menor.',
      solution: '1. Fórmula na célula C1 (Média Ponderada): =A1*0,4 + B1*0,6 (Resultado: 4,8 + 9,0 = 13,8).\n2. Fórmula na célula D1 (Avaliação): =SE(C1>=10; "Aprovado"; "Recurso")\n3. Resultado final exibido em D1: Aprovado.'
    },
    {
      title: 'Diferença entre : e ; numa Folha de Cálculo',
      scenario: 'Dadas as células A1=5, A2=10, A3=15, A4=20. Qual o resultado de =SOMA(A1:A3) e de =SOMA(A1;A3)?',
      solution: '• =SOMA(A1:A3) usa dois pontos (intervalo contínuo): soma A1 + A2 + A3 = 5 + 10 + 15 = 30.\n• =SOMA(A1;A3) usa ponto e vírgula (células isoladas): soma apenas A1 + A3 = 5 + 15 = 20.'
    }
  ],
  keyMemorizationPoints: [
    '1. Toda fórmula ou função começa obrigatoriamente pelo sinal de igual (=).',
    '2. : (dois pontos) significa intervalo contínuo de células (ex: A1:A10 significa de A1 até A10).',
    '3. ; (ponto e vírgula) separa argumentos ou células isoladas (ex: A1;A10 significa apenas A1 e A10).',
    '4. O símbolo $ trava a referência ao copiar: $A$1 trava tudo; $A1 trava coluna; A$1 trava linha.',
    '5. =SOMA soma valores; =MÉDIA calcula a média aritmética simples.',
    '6. =MÁXIMO retorna o maior número; =MÍNIMO retorna o menor número.',
    '7. =CONTAR conta apenas células com números; =CONT.VALORES conta células com qualquer valor (número ou texto).',
    '8. A função =SE tem 3 partes: =SE(Condição; Se_Verdadeiro; Se_Falso).',
    '9. Ordem de operações: Parênteses -> Potência (^) -> Multiplicação (*) e Divisão (/) -> Adição (+) e Subtração (-).',
    '10. Formato padrão do Excel é .xlsx; do LibreOffice Calc é .ods.'
  ],
  summaryBulletPoints: [
    'Folhas de cálculo são grelhas matriciais de células coordenadas por letras e números.',
    'O cifrão ($) é a ferramenta de fixação de referências para cópia de fórmulas.',
    'Funções estatísticas e lógicas permitem automatizar o cálculo de pautas e médias escolares.',
    'Filtros facilitam a pesquisa de subconjuntos de dados sem alterar a estrutura da tabela.'
  ],
  commonMistakes: [
    {
      mistake: 'Esquecer o sinal de igual (=) no início da fórmula.',
      correction: 'Sem o sinal de igual (=), o Excel/Calc interpreta o que foi digitado como mero texto comum e não executa o cálculo.'
    },
    {
      mistake: 'Confundir a função CONTAR com a função SOMA.',
      correction: 'A função SOMA calcula o total aritmético somando os valores (ex: 5 + 10 = 15); a função CONTAR apenas conta a quantidade de células preenchidas com números (ex: 2 células).'
    },
    {
      mistake: 'Escrever =SE(A1>=10; Aprovado; Reprovado) sem aspas no texto.',
      correction: 'Valores de texto inseridos dentro de fórmulas no Excel/Calc DEVEM obrigatoriamente estar entre aspas duplas: =SE(A1>=10; "Aprovado"; "Reprovado").'
    }
  ],
  reviewQuestions: [
    {
      question: 'Se a célula A1 contém 10, A2 contém 20 e A3 contém 30, qual o resultado da fórmula =MÉDIA(A1:A3)?',
      answer: 'O intervalo A1:A3 abrange os números 10, 20 e 30. A média é (10 + 20 + 30) / 3 = 60 / 3 = 20.'
    },
    {
      question: 'Se a fórmula na célula C1 for =$A1 + B$1 e for arrastada para a célula D2, qual será a nova fórmula resultante?',
      answer: 'Ao mover de C1 para D2 (1 coluna para a direita e 1 linha para baixo): no termo $A1 a coluna A está travada ($), mas a linha 1 vira 2 ($A2); no termo B$1 a coluna B vira C (+1), mas a linha 1 está travada ($1) -> ficando C$1. A fórmula resultante em D2 será: =$A2 + C$1.'
    },
    {
      question: 'Qual a diferença entre a função CONTAR e a função CONT.VALORES?',
      answer: 'A função CONTAR conta exclusivamente as células que contêm valores numéricos. A função CONT.VALORES conta todas as células que não estejam vazias, incluindo células que contenham textos, letras ou símbolos.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-5-1',
      title: 'Exercício 1: Cálculo com Precedência de Operadores',
      statement: 'Qual o valor resultante exibido na célula que contém a fórmula: =10 + 2 * 3 ^ 2 - 4 / 2 ?',
      stepByStepSolution: [
        '1. Resolver primeiro a Potência (^): 3 ^ 2 = 9. A fórmula fica: =10 + 2 * 9 - 4 / 2',
        '2. Resolver as Multiplicações e Divisões (* e /) da esquerda para a direita:\n   • 2 * 9 = 18\n   • 4 / 2 = 2\n   A fórmula fica: =10 + 18 - 2',
        '3. Resolver Adições e Subtrações (+ e -) da esquerda para a direita:\n   • 10 + 18 = 28\n   • 28 - 2 = 26'
      ],
      finalAnswer: '26',
      pedagogicalTip: 'A regra de ouro é sempre a ordem PEMDAS: Parênteses, Exponenciação, Multiplicação/Divisão, Adição/Subtração.'
    }
  ],
  keywords: ['Excel', 'LibreOffice Calc', 'Folha de Cálculo', '.xlsx', '.ods', 'Célula', 'Linha', 'Coluna', 'Intervalo', 'Referência Absoluta', 'Cifrão $', 'SOMA', 'MÉDIA', 'MÁXIMO', 'MÍNIMO', 'CONTAR', 'CONT.VALORES', 'SE', 'E', 'OU', 'Filtros', 'Gráficos']
};

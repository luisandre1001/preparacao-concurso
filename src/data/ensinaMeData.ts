import { EnsinaMeModule } from '../types';

export const ENSINA_ME_MODULES: EnsinaMeModule[] = [
  {
    id: 'ensina-numeracao',
    title: 'Sistemas de Numeração e Conversões Passo a Passo',
    topicId: 'topico-8-2',
    description: 'Aprende a converter entre Decimal, Binário, Octal e Hexadecimal com explicações visuais, tabelas de equivalência e passo a passo detalhado.',
    interactiveType: 'numeracao',
    steps: [
      {
        title: 'Por que usamos a Base 2 (Binário)?',
        content: `Os circuitos eletrónicos dos computadores operam com transístores que reconhecem apenas dois estados elétricos fundamentais:
- **0 (Falso / Nível Baixo / Sem Tensão)**
- **1 (Verdadeiro / Nível Alto / Com Tensão)**

Por essa razão, toda e qualquer informação (textos, imagens, programas) é codificada na **Base 2**.`,
        example: 'Exemplo: A letra "A" na tabela ASCII é representada pelo código decimal 65, que em binário de 8 bits é 01000001₂.'
      },
      {
        title: 'Conversão Decimal → Binário (Divisões Sucessivas)',
        content: `Para converter um número decimal para binário:
1. Divide o número decimal por **2**.
2. Anota o **resto** (sempre 0 ou 1).
3. Divide o quociente obtido sucessivamente por 2 até chegar a 0.
4. O número binário é formado pelos restos lidos **de baixo para cima (da última divisão para a primeira)**.`,
        example: 'Convertendo 13₁₀:\n- 13 ÷ 2 = 6 (Resto 1)\n- 6 ÷ 2 = 3 (Resto 0)\n- 3 ÷ 2 = 1 (Resto 1)\n- 1 ÷ 2 = 0 (Resto 1)\nLendo de baixo para cima: 1101₂.'
      },
      {
        title: 'Conversão Binário → Decimal (Soma de Potências de 2)',
        content: `Cada dígito binário possui um peso de acordo com a sua posição (da direita para a esquerda, iniciando na potência 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, etc.).

Multiplica cada bit pela sua respetiva potência de 2 e soma todos os resultados.`,
        example: 'Convertendo 10110₂ para decimal:\n(1×2⁴) + (0×2³) + (1×2²) + (1×2¹) + (0×2⁰)\n= 16 + 0 + 4 + 2 + 0 = 22₁₀.'
      },
      {
        title: 'Hexadecimal (Base 16) e Agrupamento de 4 Bits',
        content: `A base 16 utiliza 16 símbolos: **0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F**.
- **A = 10**, **B = 11**, **C = 12**, **D = 13**, **E = 14**, **F = 15**.

Como 16 = 2⁴, cada dígito hexadecimal equivale exatamente a **4 bits (1 Nibble)** em binário.
Para converter Binário → Hexadecimal, basta agrupar os bits de 4 em 4 da direita para a esquerda.`,
        example: 'Convertendo 11111010₂:\n- Grupo 1 (direita): 1010₂ = 10 = A\n- Grupo 2 (esquerda): 1111₂ = 15 = F\nResultado: FA₁₆.'
      }
    ]
  },
  {
    id: 'ensina-algoritmos',
    title: 'Lógica de Algoritmos & Teste de Mesa Interativo',
    topicId: 'topico-12',
    description: 'Compreende como o computador executa algoritmos linha após linha e domina a técnica de Teste de Mesa com variáveis e laços de repetição.',
    interactiveType: 'algoritmo',
    steps: [
      {
        title: 'Estruturas de Controlo: Sequência, Decisão e Repetição',
        content: `Todo algoritmo computacional é construído combinando apenas 3 estruturas fundamentais:
1. **Sequência**: Instruções executadas estritamente de cima para baixo.
2. **Decisão (SE / SENÃO)**: Desvio condicional baseado num teste lógico.
3. **Repetição (ENQUANTO / PARA)**: Execução repetida de um bloco enquanto uma condição for satisfeita.`,
        example: 'Exemplo de Condicional:\nSE (nota >= 10) ENTAO\n  status <- "Aprovado"\nSENAO\n  status <- "Recurso"\nFIM_SE'
      },
      {
        title: 'O que é o Teste de Mesa (Dry Run)?',
        content: `O Teste de Mesa é a simulação manual da execução do código. Desenhamos uma tabela onde cada coluna representa uma variável e cada linha representa um passo do programa.
Permite encontrar erros lógicos (bugs) e antecipar a saída do programa sem precisar de um computador.`,
        example: 'Tabela de Teste de Mesa:\n| Passo | Linha de Código | Variável X | Variável Y | Saída |\n| 1 | X <- 5 | 5 | - | - |\n| 2 | Y <- X * 2 | 5 | 10 | - |\n| 3 | ESCREVA(Y) | 5 | 10 | "10" |'
      },
      {
        title: 'Rastreando o Laço PARA (FOR)',
        content: `No laço PARA, a variável de controlo inicia num valor, é incrementada a cada volta e encerra ao atingir o limite estipulado.`,
        example: 'soma <- 0\nPARA k DE 1 ATE 3 FACA\n  soma <- soma + k\nFIM_PARA\n\nRastreio:\n- Início: soma=0\n- k=1: soma = 0+1 = 1\n- k=2: soma = 1+2 = 3\n- k=3: soma = 3+3 = 6\nFim! Valor final impresso: 6.'
      }
    ]
  },
  {
    id: 'ensina-cpu',
    title: 'O Ciclo de Instrução da CPU (Fetch-Decode-Execute)',
    topicId: 'topico-2',
    description: 'Entende a mecânica interna da CPU, o papel do Program Counter (PC), Registo de Instrução (IR), Unidade de Controlo e ALU.',
    interactiveType: 'cpu',
    steps: [
      {
        title: 'Os Componentes Centrais da CPU',
        content: `- **PC (Program Counter)**: Registo que guarda o endereço da próxima instrução na RAM.
- **IR (Instruction Register)**: Guarda a instrução que está a ser executada no momento.
- **UC (Unidade de Controlo)**: O "cérebro" que decodifica a instrução e emite pulsos para a ALU e barramentos.
- **ALU (Unidade Lógica e Aritmética)**: O executor físico de somas, subtrações e comparações lógicas.
- **Registadores Gerais**: Pequenas memórias de altíssima velocidade para guardar operandos e resultados imediatos.`,
        example: 'Fluxo contínuo: PC indica endereço → Busca na RAM → Guarda no IR → UC decodifica → ALU calcula → Guarda no Registador/RAM.'
      },
      {
        title: 'As 3 Fases do Ciclo de Máquina',
        content: `1. **Busca (Fetch)**: A CPU lê a instrução da memória RAM no endereço apontado pelo PC e coloca-a no IR. O PC é incrementado para apontar para a instrução seguinte.
2. **Decodificação (Decode)**: A Unidade de Controlo interpreta o código de operação (OpCode) contido no IR para saber qual comando executar (ex: SOMAR, CARREGAR, DESVIAR).
3. **Execução (Execute)**: A ALU executa a operação matemática/lógica e os dados são gravados nos registadores ou na memória.`,
        example: 'Ciclo: Fetch (Busca) → Decode (Decodificação) → Execute (Execução) → Repete para a próxima instrução.'
      }
    ]
  },
  {
    id: 'ensina-planilhas',
    title: 'Fórmulas e Referências de Folhas de Cálculo',
    topicId: 'topico-5',
    description: 'Domina referências relativas vs absolutas ($A$1), precedência de operadores e as funções mais cobradas (SE, MÉDIA, CONT.SE).',
    interactiveType: 'planilha',
    steps: [
      {
        title: 'O Mistério do Cifrão ($) nas Fórmulas',
        content: `- **Referência Relativa (A1)**: Quando arrastada/copiada para outra célula, a coluna e a linha mudam automaticamente em relação à nova posição.
- **Referência Absoluta ($A$1)**: O cifrão antes da letra fixa a coluna A; o cifrão antes do número fixa a linha 1. Ao copiar, $A$1 NUNCA se altera.
- **Referência Mista ($A1 ou A$1)**: Fixa apenas a coluna ($A1) ou apenas a linha (A$1).`,
        example: 'Se B2 tem a fórmula =$A$1+C1 e é copiada para B3, a fórmula resultante em B3 será =$A$1+C2 (pois $A$1 ficou fixo e C1 desceu 1 linha para C2).'
      },
      {
        title: 'Sintaxe das Principais Funções',
        content: `- **=SOMA(A1:A5)**: Soma do intervalo de A1 até A5.
- **=MÉDIA(A1:A5)**: Calcula a média aritmética dos valores.
- **=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)**: Avalia uma condição lógica.
- **=CONT.SE(intervalo; critério)**: Conta quantas células atendem ao critério (ex: =CONT.SE(B1:B10; ">=10")).`,
        example: 'Exemplo SE:\n=SE(E2>=10; "Aprovado"; "Reprovado")'
      }
    ]
  }
];

import { StudyMaterial } from '../../types';

export const TOPIC_4_THEORY: StudyMaterial = {
  topicId: 'topico-4',
  title: 'Tópico 4 – Processadores de Texto e Apresentações Gráficas',
  overview: 'Dominando o Microsoft Word, LibreOffice Writer, Microsoft PowerPoint e LibreOffice Impress: criação, edição, formatação avançada, regras tipográficas, transições, animações e atalhos de teclado obrigatórios.',
  introduction: `Os processadores de texto e as aplicações de apresentações gráficas integram as ferramentas essenciais de produtividade e escritório (Office Suites) mais cobradas em concursos públicos do setor da educação.

O candidato deve dominar tanto o ecossistema comercial da Microsoft (**Word e PowerPoint**) quanto o ecossistema livre e gratuito da The Document Foundation (**LibreOffice Writer e Impress**).

Neste tópico, exploraremos a fundo a estrutura de documentos, paginação, margens, cabeçalhos, tabelas, formatação de parágrafos, atalhos universais de teclado e as diferenças fundamentais entre transições de diapositivos e animações de objetos.`,
  learningObjectives: [
    'Comparar as interfaces e formatos padrão do Microsoft Word (.docx) e LibreOffice Writer (.odt).',
    'Dominar as técnicas de formatação de fontes (tipo, tamanho, negrito, itálico, sublinhado, cor) e parágrafos (alinhamentos, recuos, espaçamento entrelinhas).',
    'Configurar estrutura de página: margens, orientação (Retrato vs Paisagem), tamanho de papel (A4), quebras de página e de secção, cabeçalhos e rodapés com numeração automática.',
    'Criar e manipular tabelas, imagens e caixas de texto em documentos.',
    'Memorizar rigorosamente a tabela completa de atalhos de teclado (Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z, Ctrl+S/Ctrl+G, Ctrl+P, Ctrl+A/Ctrl+T, Ctrl+F/Ctrl+L).',
    'Comparar o Microsoft PowerPoint (.pptx) e LibreOffice Impress (.odp).',
    'Diferenciar com precisão Transições de Diapositivos (efeito entre telas) de Animações de Objetos (efeito dentro do diapositivo).'
  ],
  subtopics: [
    {
      subtopicId: '4.1',
      title: '4.1 Processadores de Texto: Microsoft Word vs LibreOffice Writer',
      whatIs: 'Aplicações destinadas à criação, edição, revisão, formatação e impressão de documentos textuais profissionais (relatórios, ofícios, provas escolares, atas).',
      purpose: 'Produzir documentos estruturados com alto padrão estético e ortográfico.',
      howItWorks: 'Operam no paradigma WYSIWYG ("What You See Is What You Get" - O que vê no ecrã é exatamente o que sai na folha impressa).',
      keyCharacteristics: [
        'Microsoft Word: Formato padrão atual .docx (OpenXML) e antigo .doc. Barra de ferramentas em Faixa de Opções (Ribbon).',
        'LibreOffice Writer: Formato padrão livre .odt (OpenDocument Text). Interface modular, software livre gratuito.',
        'Extensões compatíveis: .pdf (formato universal não editável diretamente), .rtf (Rich Text Format), .txt (texto puro sem formatação).'
      ],
      practicalExamples: [
        'Um professor redige a prova trimestral no Word ou Writer, insere o logótipo da escola no cabeçalho e exporta o documento final para .pdf antes de enviar para a gráfica.'
      ],
      comparisonNotes: 'Word usa por padrão .docx; Writer usa por padrão .odt. Ambos conseguem abrir e guardar no formato do outro.',
      whatToMemorize: [
        'Formato nativo do Word = .docx.',
        'Formato nativo do LibreOffice Writer = .odt.',
        'PDF é formato de documento portátil ideal para visualização e impressão protegida.'
      ]
    },
    {
      subtopicId: '4.2',
      title: '4.2 Formatação de Texto, Parágrafos e Estrutura de Página',
      whatIs: 'Conjunto de parâmetros visuais aplicados aos caracteres, blocos de texto e à folha de papel.',
      purpose: 'Garantir legibilidade, hierarquia visual e conformidade com normas técnicas de redação.',
      howItWorks: 'O utilizador seleciona o texto e aplica estilos ou atributos através dos menus de formatação.',
      keyCharacteristics: [
        'Formatação de Fonte: Família da fonte (ex: Arial, Times New Roman, Calibri), tamanho em pontos (pt), estilos (Negrito, Itálico, Sublinhado, Rasurado, Subscrito H₂O, Sobrescrito X²).',
        'Alinhamento de Parágrafos: Alinhar à Esquerda (padrão ocidental), Centrado (títulos e capas), Alinhar à Direita (datas e assinaturas), Justificado (ambas as margens retas e alinhadas, padrão de textos formais).',
        'Espaçamento e Recuos: Espaçamento entre linhas (Simples 1.0, 1.15, 1.5, Duplo 2.0); Espaçamento antes e depois de parágrafos; Recuo de primeira linha (avanço do parágrafo) e Recuo Francês (Pendência).',
        'Configuração de Página: Tamanho de papel (A4: 210 x 297 mm), Orientação (Retrato - vertical; Paisagem - horizontal), Margens (Superior, Inferior, Esquerda, Direita).',
        'Cabeçalho e Rodapé: Áreas repetidas automaticamente no topo e na base de todas as páginas do documento (ou configuradas para serem diferentes na primeira página).'
      ],
      practicalExamples: [
        'Configurar uma folha de prova escolar com margens de 2 cm em todos os lados, orientação Retrato, texto justificado com espaçamento 1,15 e número de página inserido no rodapé à direita.'
      ],
      comparisonNotes: 'Alinhamento Justificado preenche as linhas com pequenos espaços extras entre palavras para que comecem e terminem exatamente nas margens esquerda e direita.',
      whatToMemorize: [
        'Texto Justificado alinha perfeitamente em ambas as margens (esquerda e direita).',
        'Cabeçalho fica no topo; Rodapé fica na base da folha.',
        'Orientação Retrato = folha em pé; Orientação Paisagem = folha deitada.'
      ]
    },
    {
      subtopicId: '4.3',
      title: '4.3 Atalhos de Teclado Essenciais que o Candidato Deve Dominar',
      whatIs: 'Combinações de teclas premidas simultaneamente para executar comandos de forma rápida sem recorrer ao rato.',
      purpose: 'Aumentar a produtividade e agilidade na edição de documentos.',
      howItWorks: 'O sistema operativo e a aplicação intercetam as teclas modificadoras (Ctrl, Alt, Shift) em conjunto com letras ou números.',
      keyCharacteristics: [
        'Atenção aos idiomas: No Word em Português de Portugal e no LibreOffice existem ligeiras variações que a banca adora cobrar.',
        'Atalhos Universais: Ctrl+C (Copiar), Ctrl+V (Colar), Ctrl+X (Cortar), Ctrl+Z (Desfazer), Ctrl+Y (Refazer).',
        'Atalhos de Ficheiro: Ctrl+S / Ctrl+G (Guardar / Salvar), Ctrl+O / Ctrl+A (Abrir documento), Ctrl+N / Ctrl+U (Novo documento), Ctrl+P (Imprimir).',
        'Atalhos de Formatação: Ctrl+B / Ctrl+N (Negrito), Ctrl+I (Itálico), Ctrl+U / Ctrl+S (Sublinhado), Ctrl+J (Justificar), Ctrl+E / Ctrl+T (Centrar).'
      ],
      practicalExamples: [
        'Selecionar um texto, premir Ctrl+C, clicar noutro local do documento e premir Ctrl+V para duplicar a informação instantaneamente.'
      ],
      comparisonNotes: 'Cortar (Ctrl+X) move o texto para a Área de Transferência apagando-o da origem; Copiar (Ctrl+C) duplica mantendo o original intacto.',
      whatToMemorize: [
        'Ctrl+C = Copiar; Ctrl+X = Cortar; Ctrl+V = Colar.',
        'Ctrl+Z = Desfazer; Ctrl+Y = Refazer.',
        'Ctrl+P = Imprimir (universal).'
      ]
    },
    {
      subtopicId: '4.4',
      title: '4.4 Apresentações Gráficas: Microsoft PowerPoint vs LibreOffice Impress',
      whatIs: 'Software desenhado para criar apresentações multimédia através de uma sequência de diapositivos (slides) projetados em ecrãs ou retroprojetores.',
      purpose: 'Comunicar ideias, apresentar aulas, palestras e conferências com recurso a texto resumido, imagens, esquemas, gráficos e áudio/vídeo.',
      howItWorks: 'O utilizador estrutura diapositivos individuais organizados linearmente numa apresentação.',
      keyCharacteristics: [
        'PowerPoint: Formato nativo .pptx (moderno) e .ppsx (apresentação de execução automática que abre diretamente em ecrã inteiro).',
        'LibreOffice Impress: Formato nativo .odp (OpenDocument Presentation).',
        'Diapositivo Mestre (Slide Master): Diapositivo especial que define o esquema padrão, fontes, cores e logótipos para toda a apresentação automaticamente.',
        'Layout de Diapositivo: Estrutura predefinida (Título, Título e Conteúdo, Duas Colunas, Em Branco).'
      ],
      practicalExamples: [
        'Um professor cria uma aula de 15 diapositivos no PowerPoint, insere o logotipo no Diapositivo Mestre para que apareça em todas as lâminas e ativa a projeção com a tecla F5.'
      ],
      comparisonNotes: 'A tecla F5 inicia a apresentação a partir do primeiro diapositivo; Shift+F5 inicia a apresentação a partir do diapositivo atual selecionado.',
      whatToMemorize: [
        'Formato nativo do PowerPoint = .pptx; do Impress = .odp.',
        'F5 = Iniciar apresentação do início; Shift+F5 = Iniciar do slide atual.',
        '.ppsx = Apresentação de diapositivos que abre diretamente em modo de exibição.'
      ]
    },
    {
      subtopicId: '4.5',
      title: '4.5 Transições de Diapositivos vs Animações de Objetos',
      whatIs: 'Efeitos visuais dinâmicos aplicados aos elementos de uma apresentação.',
      purpose: 'Tornar a apresentação dinâmica, prender a atenção da plateia e revelar pontos tópicos gradualmente.',
      howItWorks: 'A aplicação renderiza efeitos de movimento e transição gráfica entre cenas ou em objetos selecionados.',
      keyCharacteristics: [
        'Transição de Diapositivos (Slide Transition): O efeito visual e sonoro que ocorre na passagem de um diapositivo para o seguinte (ex: Esmaecer, Empurrar, Revelar, Cortina, Desvanecer). Aplica-se à tela/lâmina inteira.',
        'Animação de Objetos (Custom Animation): O efeito de movimento aplicado a um elemento específico DENTRO do diapositivo (uma caixa de texto, uma imagem, um gráfico ou uma forma). Tipos de animação: Entrada (o objeto surge no ecrã), Ênfase (o objeto muda de cor ou pisca), Saída (o objeto desaparece) e Caminho de Movimento (o objeto percorre uma trajetória desenhada).'
      ],
      practicalExamples: [
        'Ao mudar da página 1 para a página 2, o ecrã desvanece suavemente (Transição).\nNa página 2, cada frase do texto surge uma a uma ao clicar no rato (Animação de Entrada).'
      ],
      comparisonNotes: 'Transição = entre diapositivos inteiros; Animação = em objetos individuais dentro do mesmo diapositivo.',
      whatToMemorize: [
        'Transição ocorre na MUDANÇA entre diapositivos.',
        'Animação aplica-se a OBJETOS individuais (textos, imagens, ícones) dentro do diapositivo.',
        'Tipos de animação: Entrada, Ênfase, Saída e Trajetória.'
      ]
    }
  ],
  fundamentalConcepts: [
    { title: 'Área de Transferência (Clipboard)', explanation: 'Área de memória temporária do sistema onde os textos ou ficheiros copiados (Ctrl+C) ou cortados (Ctrl+X) ficam guardados até serem colados (Ctrl+V).' },
    { title: 'Diapositivo Mestre (Slide Master)', explanation: 'O diapositivo modelo que controla o design global, fontes e posicionamento de elementos de toda a apresentação.' },
    { title: 'Quebra de Página vs Quebra de Secção', explanation: 'Quebra de página apenas força o texto a continuar na página seguinte; Quebra de secção permite alterar configurações estruturais (como margens, cabeçalhos ou orientação de Retrato para Paisagem) numa parte específica do documento.' }
  ],
  comparativeTables: [
    {
      title: 'Tabela de Atalhos de Teclado Fundamentais para a Prova',
      headers: ['Ação Desejada', 'Atalho Padrão (Word PT / Universal)', 'Atalho no Writer / Alternativo'],
      rows: [
        ['Copiar para Área de Transferência', 'Ctrl + C', 'Ctrl + C'],
        ['Colar da Área de Transferência', 'Ctrl + V', 'Ctrl + V'],
        ['Cortar (Mover)', 'Ctrl + X', 'Ctrl + X'],
        ['Desfazer última ação', 'Ctrl + Z', 'Ctrl + Z'],
        ['Refazer ação desfeita', 'Ctrl + Y', 'Ctrl + Y'],
        ['Guardar / Salvar Documento', 'Ctrl + S (ou Ctrl + G)', 'Ctrl + S'],
        ['Imprimir Documento', 'Ctrl + P', 'Ctrl + P'],
        ['Selecionar Todo o Documento', 'Ctrl + A (ou Ctrl + T)', 'Ctrl + A'],
        ['Localizar / Pesquisar Palavra', 'Ctrl + F (ou Ctrl + L)', 'Ctrl + F'],
        ['Aplicar Negrito ao texto', 'Ctrl + B (ou Ctrl + N)', 'Ctrl + B'],
        ['Aplicar Itálico ao texto', 'Ctrl + I', 'Ctrl + I'],
        ['Aplicar Sublinhado ao texto', 'Ctrl + U (ou Ctrl + S)', 'Ctrl + U'],
        ['Alinhamento Justificado', 'Ctrl + J', 'Ctrl + J'],
        ['Alinhamento Centrado', 'Ctrl + E', 'Ctrl + E']
      ]
    },
    {
      title: 'Tabela Comparativa: Processadores e Apresentadores',
      headers: ['Programa', 'Fabricante', 'Formato Padrão', 'Licença', 'Categoria'],
      rows: [
        ['Microsoft Word', 'Microsoft', '.docx', 'Comercial / Paga', 'Processador de Texto'],
        ['LibreOffice Writer', 'The Document Foundation', '.odt', 'Software Livre / Gratuita', 'Processador de Texto'],
        ['Microsoft PowerPoint', 'Microsoft', '.pptx', 'Comercial / Paga', 'Apresentações Gráficas'],
        ['LibreOffice Impress', 'The Document Foundation', '.odp', 'Software Livre / Gratuita', 'Apresentações Gráficas']
      ]
    }
  ],
  detailedSections: [
    {
      title: 'Regras de Ouro de Formatação Documental',
      content: `1. Formatação de Parágrafos: Em documentos oficiais de Angola e teses académicas, utilize margens padrão (Superior/Esquerda: 3 cm; Inferior/Direita: 2 cm), fonte sóbria (Arial ou Times New Roman tamanho 12 pt), espaçamento entre linhas 1,5 e alinhamento JUSTIFICADO.
2. Numeração de Páginas: Habitualmente inserida no Rodapé à direita ou ao centro, excluindo a capa através da opção "Primeira Página Diferente" ou através de Quebra de Secção.
3. Teclas de Função em Apresentações:
   • F5: Inicia a apresentação a partir do diapositivo 1.
   • Shift + F5: Inicia a apresentação a partir do diapositivo corrente.
   • Esc: Encerra a apresentação imediatamente.
   • B ou . (ponto): Coloca a tela totalmente preta durante a apresentação.
   • W ou , (vírgula): Coloca a tela totalmente branca.`,
      codeOrFormula: 'F5 = Início | Shift+F5 = Diapositivo Atual | Esc = Sair da Apresentação'
    }
  ],
  practicalExamples: [
    {
      title: 'Configuração de um Diapositivo com Transição e Animação',
      scenario: 'Um candidato quer que na sua aula os três pontos do edital apareçam um por um na tela ao clicar, e que a troca de slide seja feita por um efeito de rolagem.',
      solution: '1. Para a troca de tela: Aceder ao menu "Transições" e escolher "Empurrar" (Push).\n2. Para os três pontos: Selecionar a caixa de texto, aceder ao menu "Animações", escolher o efeito de Entrada "Surgir" (Fly In) e configurar "Iniciar: Ao Clicar".\n3. Resultado: Transição cuida da mudança do slide e a Animação controla o aparecimento sequencial dos pontos.'
    }
  ],
  keyMemorizationPoints: [
    '1. Word (.docx) e Writer (.odt) são processadores de texto; PowerPoint (.pptx) e Impress (.odp) são apresentadores.',
    '2. O alinhamento Justificado (Ctrl+J) alinha o texto tanto na margem esquerda quanto na direita.',
    '3. Ctrl+C (Copiar), Ctrl+X (Cortar), Ctrl+V (Colar), Ctrl+Z (Desfazer), Ctrl+P (Imprimir).',
    '4. Transição de Diapositivos é o efeito na mudança de um diapositivo para o outro.',
    '5. Animação é o efeito aplicado a objetos individuais (títulos, textos, imagens) dentro do mesmo diapositivo.',
    '6. As quatro categorias de animação são: Entrada, Ênfase, Saída e Trajetórias de Movimento.',
    '7. A tecla F5 inicia a apresentação a partir do início; Shift+F5 a partir do diapositivo atual.',
    '8. O Diapositivo Mestre padroniza elementos e logótipos em todos os diapositivos da apresentação.',
    '9. Quebra de Secção permite criar páginas com orientações diferentes (uma em Retrato e outra em Paisagem) no mesmo documento.',
    '10. Cabeçalho situa-se no topo da página e Rodapé na parte inferior.'
  ],
  summaryBulletPoints: [
    'Word e Writer são ferramentas de processamento de texto indispensáveis na administração escolar.',
    'O domínio de atalhos de teclado poupa tempo e é objeto recorrente de perguntas de concurso.',
    'PowerPoint e Impress facilitam a comunicação visual pedagógica através de diapositivos estruturados.',
    'Diferenciar transições (entre telas) de animações (dentro da tela) é essencial para não cair em pegadinhas de prova.'
  ],
  commonMistakes: [
    {
      mistake: 'Confundir Transição de Diapositivos com Animação.',
      correction: 'Transição ocorre na troca entre um diapositivo e o seguinte; Animação é aplicada aos elementos (textos, figuras) dentro do próprio diapositivo.'
    },
    {
      mistake: 'Achar que pressionar F5 no PowerPoint inicia a apresentação no slide atual.',
      correction: 'A tecla F5 SEMPRE inicia do primeiro slide. Para iniciar do slide atual deve-se usar Shift + F5.'
    },
    {
      mistake: 'Pensar que o formato .odt pertence ao Microsoft Word.',
      correction: 'O formato .odt é o padrão aberto do LibreOffice Writer; o padrão do Microsoft Word é .docx.'
    }
  ],
  reviewQuestions: [
    {
      question: 'Qual a diferença entre a operação Copiar (Ctrl+C) e a operação Cortar (Ctrl+X)?',
      answer: 'Copiar cria uma réplica do texto na Área de Transferência mantendo o texto original no seu lugar. Cortar remove o texto da sua posição original e coloca-o na Área de Transferência para ser movido para outro sítio.'
    },
    {
      question: 'Qual a extensão de ficheiro padrão do LibreOffice Writer e do LibreOffice Impress?',
      answer: 'LibreOffice Writer: .odt (OpenDocument Text); LibreOffice Impress: .odp (OpenDocument Presentation).'
    },
    {
      question: 'Explique a utilidade da ferramenta Diapositivo Mestre no PowerPoint / Impress.',
      answer: 'O Diapositivo Mestre serve para definir um padrão visual global (como logótipo da escola, tipo e tamanho de fonte, cores de fundo e rodapé) que é replicado automaticamente em todos os diapositivos da apresentação, evitando ter de formatar um a um.'
    }
  ],
  solvedExercises: [
    {
      id: 'ex-4-1',
      title: 'Exercício 1: Identificação de Atalhos de Teclado',
      statement: 'Um professor está a preparar uma prova no Microsoft Word e deseja rapidamente imprimir o documento. Qual combinação de teclas deve utilizar?\nA) Ctrl + I\nB) Ctrl + P\nC) Ctrl + O\nD) Ctrl + S',
      stepByStepSolution: [
        '1. Analisar os atalhos: Ctrl + I aplica Itálico.',
        '2. Ctrl + O abre um documento existente.',
        '3. Ctrl + S guarda o documento.',
        '4. Ctrl + P (de "Print") é o comando universal para Imprimir.',
        '5. Resposta correta: Opção B.'
      ],
      finalAnswer: 'Opção B (Ctrl + P)',
      pedagogicalTip: 'Ctrl+P vem do inglês "Print" e funciona no Word, Writer, Excel, navegadores web e quase todos os programas.'
    }
  ],
  keywords: ['Microsoft Word', 'LibreOffice Writer', 'PowerPoint', 'LibreOffice Impress', '.docx', '.odt', '.pptx', '.odp', 'Atalhos de Teclado', 'Ctrl+C', 'Ctrl+V', 'Ctrl+X', 'Ctrl+Z', 'Ctrl+P', 'Alinhamento Justificado', 'Cabeçalho e Rodapé', 'Transições', 'Animações', 'Diapositivo Mestre', 'F5']
};

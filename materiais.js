// ============================================================
//  MATERIAIS DAS AULAS — é só este ficheiro que tens de editar
// ============================================================
//
//  Para acrescentar um material:
//    1. copia o PDF para a pasta certa (ex.: U2-Estatistica/)
//    2. acrescenta uma linha à lista MATERIAIS, lá em baixo
//
//  Campos de cada material:
//    tema     tem de ser igual ao nome de um dos TEMAS
//    titulo   o que os alunos veem
//    tipo     "slides", "ficha", "resolucao", "video", "teste", "resumo", "app" ou "outro"
//    ficheiro caminho do PDF, com a pasta (ou um link completo, começado por https://)
//    data     "AAAA-MM-DD" — materiais dos últimos 7 dias aparecem como NOVO
//    nota     (opcional) texto curto que aparece por baixo do título
//    separador (opcional) "fichas" ou "testes" — põe o material nesse separador
//             em vez de na unidade (aí o tema não é preciso)
//    grupo    (opcional) bloco onde o material aparece dentro da unidade.
//             Se nenhum material da unidade tiver grupo, aparecem por tipo
//             (Slides, Fichas, ...). Materiais sem grupo numa unidade com
//             grupos vão para "Outros".
//
//  Para esconder um material sem o apagar, põe // no início da linha.
//  Use nomes de ficheiros e pastas sem acentos nem espaços.
// ============================================================

const CONFIG = {
  titulo: "Matemática A · 10.º ano",
  subtitulo: "Prof. Cláudia Diegues · Escola Secundária Carlos Amarante · 2026/27",
  diasNovo: 7,
};

// Temas, pela ordem em que aparecem na grelha.
// "simbolo" é o que aparece em grande no cartão (pode ser texto curto).
// Temas sem materiais também aparecem (como "em breve").
// "grupos" (opcional) fixa a ordem dos grupos dentro da unidade;
// sem isso, aparecem pela ordem em que surgem na lista de materiais.
const TEMAS = [
  { codigo: "U1", nome: "Modelos",             simbolo: "≈",
    grupos: ["Sistemas eleitorais", "Modelos de partilha", "Modelos financeiros", "Python"] },
  { codigo: "U2", nome: "Estatística",         simbolo: "x̄" },
  { codigo: "U3", nome: "Geometria Sintética", simbolo: "△",
    grupos: ["Apresentações", "Vídeos das aulas", "Vídeos de exercícios"] },
  { codigo: "U4", nome: "Funções",             simbolo: "f(x)" },
  { codigo: "U5", nome: "Geometria Analítica", simbolo: "(x,y)" },
  { codigo: "U6", nome: "Vetores",             simbolo: "→" },
];

// Separadores extra, ao lado de "Unidades".
// Um material vai para um destes separadores se tiver  separador: "fichas"
// (ou "testes"); lá dentro aparece organizado pelo seu "grupo".
const SEPARADORES = [
  { id: "fichas", nome: "Fichas de trabalho" },
  { id: "testes", nome: "Testes" },
];

// ---------- EXEMPLOS: substitui pelos teus materiais ----------
const MATERIAIS = [
  // ---------- U1 – Modelos ----------
  { tema: "Modelos", grupo: "Sistemas eleitorais", titulo: "Sistemas maioritários", tipo: "slides", ficheiro: "U1-Modelos/Apresentacoes/1-SistemasMaioritarios.pdf" },
  { tema: "Modelos", grupo: "Sistemas eleitorais", titulo: "Sistemas preferenciais", tipo: "slides", ficheiro: "U1-Modelos/Apresentacoes/2-SistemasPreferenciais.pdf" },
  { tema: "Modelos", grupo: "Modelos de partilha", titulo: "Modelos de partilha", tipo: "slides", ficheiro: "U1-Modelos/Apresentacoes/3-ModelosPartilha.pdf" },
  { tema: "Modelos", grupo: "Modelos financeiros", titulo: "Modelos de salários", tipo: "slides", ficheiro: "U1-Modelos/Apresentacoes/4-ModelosSalarios.pdf" },
  { tema: "Modelos", grupo: "Python", titulo: "Python", tipo: "slides", ficheiro: "U1-Modelos/Apresentacoes/5-Python.pdf" },

  // ---------- U2 – Estatística ----------
  { tema: "Estatística", titulo: "Recordar", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/0-Recordar.pdf" },
  { tema: "Estatística", titulo: "Organização de dados", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/1-OrganizacaoDados.pdf" },
  { tema: "Estatística", titulo: "Média, moda e mediana", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/2-MediaModaMediana.pdf" },
  { tema: "Estatística", titulo: "Percentis", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/3-Percentis.pdf" },
  { tema: "Estatística", titulo: "Medidas de dispersão", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/4-MedidasDispersao.pdf" },
  { tema: "Estatística", titulo: "Dados bidimensionais", tipo: "slides", ficheiro: "U2-Estatistica/Apresentacoes/5-Bidimensionais.pdf" },

  // ---------- U3 – Geometria Sintética ----------
  { tema: "Geometria Sintética", grupo: "Apresentações", titulo: "Pontos notáveis do triângulo", tipo: "slides", ficheiro: "U3-Geometria-Sintetica/Apresentacoes/1-PontosNotaveis.pdf" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Mediatriz", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/1_mediatriz.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Bissetriz", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/2_bissetriz.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Incentro", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/3_incentro.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Circuncentro", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/4_circuncentro.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Ortocentro", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/5_ortocentro.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Ortocentro com o aristo", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/5b_ortocentro_aristo.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Baricentro", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/6_baricentro.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos das aulas", titulo: "Ortocentro de um triângulo obtusângulo", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Aulas/8_ortocentro_obtusangulo.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 13 — exercício 6", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagina13-Exercicio6.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 23 — exercício 8", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagina23-Exercicio08.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 23 — exercício 9", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagina23-Exercicio9.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 23 — exercício 10", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagina23-Exercicio10.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 46 — exercício 11 (ortocentro)", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagin46-Exercicio11_ortocentro.mp4" },
  { tema: "Geometria Sintética", grupo: "Vídeos de exercícios", titulo: "Página 46 — exercício 12 (baricentro)", tipo: "video", ficheiro: "U3-Geometria-Sintetica/Videos/Exercicios/Pagina46-Exercicio12_baricentro.mp4" },

  // ---------- U4 – Funções ----------

  // ---------- U5 – Geometria Analítica ----------

  // ---------- U6 – Vetores ----------

  // ---------- Fichas de trabalho ----------
  { separador: "fichas", grupo: "U1 · Modelos", titulo: "Ficha de apoio 1 — Partilha", tipo: "ficha", ficheiro: "Fichas-Trabalho/FA1-Partilha.pdf" },
  { separador: "fichas", grupo: "U1 · Modelos", titulo: "Ficha de apoio 2 — Python", tipo: "ficha", ficheiro: "Fichas-Trabalho/FA2-Python.pdf" },
  { separador: "fichas", grupo: "U1 · Modelos", titulo: "Ficha de trabalho 1 — Modelos matemáticos", tipo: "ficha", ficheiro: "Fichas-Trabalho/FT1-Modelos.pdf" },
  { separador: "fichas", grupo: "U1 · Modelos", titulo: "Resolução da ficha de trabalho 1", tipo: "resolucao", ficheiro: "Fichas-Trabalho/FT1-Modelos-Resolucao.pdf" },
  { separador: "fichas", grupo: "U2 · Estatística", titulo: "Ficha de trabalho 2 — Estatística", tipo: "ficha", ficheiro: "Fichas-Trabalho/FT2-Estatistica.pdf" },
  { separador: "fichas", grupo: "U2 · Estatística", titulo: "Resolução da ficha de trabalho 2", tipo: "resolucao", ficheiro: "Fichas-Trabalho/FT2-Estatistica-Resolucao.pdf" },

  // ---------- Testes ----------
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º H (versão A)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10H.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º H (versão B)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10H-Versao2.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º Q (versão A)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10Q.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º Q (versão B)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10Q-Versao2.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º S (versão A)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10S.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Teste AU1 — 10.º S (versão B)", tipo: "teste", ficheiro: "Testes/AU1/AU1-10S-versaoB.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Resolução — 10.º H (versão A)", tipo: "resolucao", ficheiro: "Testes/AU1/Resolucao-AU1-10H-VersaoA.pdf" },
   { separador: "testes", grupo: "Teste AU1", titulo: "Resolução — 10.º H (versão B)", tipo: "resolucao", ficheiro: "Testes/AU1/Resolucao-AU1-10H-VersaoB.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Resolução — 10.º Q (versão A)", tipo: "resolucao", ficheiro: "Testes/AU1/Resolucao-AU1-10Q-VersaoA.pdf" },
  { separador: "testes", grupo: "Teste AU1", titulo: "Resolução — 10.º Q (versão B)", tipo: "resolucao", ficheiro: "Testes/AU1/Resolucao-AU1-10Q-VersaoB.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Teste AU2 — 10.º H (versão A)", tipo: "teste", ficheiro: "Testes/AU2/AU2-10H.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Teste AU2 — 10.º H (versão B)", tipo: "teste", ficheiro: "Testes/AU2/AU2-10H-B.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Teste AU2 — 10.º S (versão A)", tipo: "teste", ficheiro: "Testes/AU2/AU2-10S.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Teste AU2 — 10.º S (versão B)", tipo: "teste", ficheiro: "Testes/AU2/AU2-10S-B.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Resolução — 10.º H (versão A)", tipo: "resolucao", ficheiro: "Testes/AU2/Resolucao-AU2-10H-VersaoA.pdf" },
  { separador: "testes", grupo: "Teste AU2", titulo: "Resolução — 10.º H (versão B)", tipo: "resolucao", ficheiro: "Testes/AU2/Resolucao-AU2-10H-VersaoB.pdf" },
    { separador: "testes", grupo: "Teste AU2", titulo: "Resolução — 10.º QS (versão A)", tipo: "resolucao", ficheiro: "Testes/AU2/Resolucao-AU2-10QS-VersaoA.pdf" },
      { separador: "testes", grupo: "Teste AU2", titulo: "Resolução — 10.º QS (versão B)", tipo: "resolucao", ficheiro: "Testes/AU2/Resolucao-AU2-10QS-VersaoB.pdf" },
];

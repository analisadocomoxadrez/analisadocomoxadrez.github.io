// ============================================================
//  EDITE AQUI os links da página.
//  Para trocar um link, mude só o "url". Para adicionar, copie
//  um bloco { ... } e cole na posição que quiser.
//
//  "nota" é o selo de lance que aparece no botão (cores do canal):
//    "livro" teoria (marrom, o logo do canal)
//    "!!"    brilhante (verde-água)
//    "!"     ótimo (azul)
//    "★"     melhor lance (verde)
//    "✓"     bom lance (verde-claro)
//    "?!"    imprecisão (amarelo)
//    "?"     erro (laranja)
//    "??"    capivarada (vermelho)
//
//  "destaque: true" deixa o botão dourado. Use em um só link.
// ============================================================

const PERFIL = {
  nome: "Analisado como Xadrez",
  frase: "Cenas de filmes e séries, lance a lance",
  chamada: "Vídeo novo todos os dias",
  foto: "img/logo.png",
};

const LINKS = [
  {
    nota: "!!",
    titulo: "Apoie o canal",
    descricao: "Ajude a manter vídeo novo todo dia",
    url: "https://buymeacoffee.com/analisadocomoxadrez",
    destaque: true,
  },
  // Escondido até o clube de membros ser ativado. Para mostrar, apague as barras //.
  // {
  //   nota: "★",
  //   titulo: "Seja membro no YouTube",
  //   descricao: "Vídeos antecipados e voto na próxima cena",
  //   url: "https://www.youtube.com/@analisadocomoxadrez/join",
  // },
  {
    nota: "✓",
    titulo: "Parcerias e contato",
    descricao: "contatoanalisadocxadrez@gmail.com",
    url: "mailto:contatoanalisadocxadrez@gmail.com",
  },
];

// Lojinha: produtos com link de afiliado. Enquanto a lista estiver
// vazia, a seção não aparece na página. Para adicionar um produto,
// copie o modelo abaixo para dentro dos colchetes, sem as barras //.
//
//  {
//    nome: "Tabuleiro de xadrez",
//    loja: "Amazon",
//    url: "https://...",             (o seu link de afiliado)
//    foto: "img/tabuleiro.jpg",      (opcional: sem foto, mostra um peão)
//  },
//
// Fotos: use fotos suas. A Amazon não permite baixar as imagens dela
// e guardar aqui. Nas outras lojas, confira as regras antes.
// Em "loja", escreva "Amazon" nos produtos dela: isso liga o aviso
// que o contrato da Amazon exige.
const PRODUTOS = [
  // Filmes e séries do canal
  {
    nome: "Boina estilo Peaky Blinders",
    loja: "Shopee",
    url: "https://s.shopee.com.br/4VfTTZlzpu",
    foto: "img/produto-boina-peaky-blinders.jpg",
  },
  {
    nome: "Caderno Death Note com pena",
    loja: "Shopee",
    url: "https://s.shopee.com.br/6q3OFttu87",
    foto: "img/produto-caderno-death-note.jpg",
  },
  {
    nome: "Camiseta Los Pollos Hermanos",
    loja: "Shopee",
    url: "https://s.shopee.com.br/4B2d5CTwDC",
    foto: "img/produto-camiseta-pollos.jpg",
  },
  {
    nome: "Bonecos de Breaking Bad",
    loja: "Shopee",
    url: "https://s.shopee.com.br/907jo9mLRV",
    foto: "img/produto-bonecos-breaking-bad.jpg",
  },
  {
    nome: "Copo do Saul Goodman",
    loja: "Shopee",
    url: "https://s.shopee.com.br/8AYcocpW8I",
    foto: "img/produto-copo-saul.jpg",
  },
  {
    nome: "Caneca de mentalista",
    loja: "Shopee",
    url: "https://s.shopee.com.br/LplPo2QYj",
    foto: "img/produto-caneca-mentalista.jpg",
  },
  {
    nome: "Quadros de O Poderoso Chefão",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5qAr45nxy6",
    foto: "img/produto-quadro-chefao.jpg",
  },
  {
    nome: "Caneca do Dr. House",
    loja: "Shopee",
    url: "https://s.shopee.com.br/40jCsvG9YV",
    foto: "img/produto-caneca-house.jpg",
  },
  {
    nome: "Quadro do Scarface",
    loja: "Shopee",
    url: "https://s.shopee.com.br/70MoSGzyLV",
    foto: "img/produto-quadro-scarface.jpg",
  },
  {
    nome: "Livro Oppenheimer",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5LEaTH9RfF",
    foto: "img/produto-livro-oppenheimer.jpg",
  },
  {
    nome: "Livro Laranja Mecânica",
    loja: "Shopee",
    url: "https://s.shopee.com.br/8poSdfjjGa",
    foto: "img/produto-livro-laranja-mecanica.jpg",
  },
  {
    nome: "Caneca de Suits",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5VY0fhwuxe",
    foto: "img/produto-caneca-suits.jpg",
  },
  {
    nome: "Camiseta O Silêncio dos Inocentes",
    loja: "Shopee",
    url: "https://s.shopee.com.br/3qPmcbKzNx",
    foto: "img/produto-camiseta-silencio-inocentes.jpg",
  },
  {
    nome: "Os Segredos do Lobo, de Jordan Belfort",
    loja: "Shopee",
    url: "https://s.shopee.com.br/4fytg52NKD",
    foto: "img/produto-livro-segredos-do-lobo.jpg",
  },
  {
    nome: "As 48 Leis do Poder",
    loja: "Shopee",
    url: "https://s.shopee.com.br/8Ks30vosnJ",
    foto: "img/produto-48-leis.jpg",
  },
  // Xadrez
  {
    nome: "Tabuleiros e peças de xadrez",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5qAhxbX5Hh",
    foto: "img/produto-xadrez.jpg",
  },
  {
    nome: "Tabuleiro magnético dobrável",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5qAhzuJnXt",
    foto: "img/produto-tabuleiro-magnetico.jpg",
  },
  {
    nome: "Relógio de xadrez digital",
    loja: "Shopee",
    url: "https://s.shopee.com.br/9ARA0Sli6W",
    foto: "img/produto-relogio-digital.jpg",
  },
  {
    nome: "Xadrez magnético de viagem",
    loja: "Shopee",
    url: "https://s.shopee.com.br/80FCcJq9TH",
    foto: "img/produto-xadrez-viagem.jpg",
  },
  // Escondido em 22/12/2026: a Shopee responde "O produto não existe".
  // {
  //   nome: "Cartão do Saul",
  //   loja: "Shopee",
  //   url: "https://s.shopee.com.br/2LapnWKGbO",
  // },
];

// Ícones das redes no rodapé. Apague a linha da rede que não usar.
const REDES = [
  { rede: "youtube",   url: "https://www.youtube.com/@analisadocomoxadrez" },
  { rede: "instagram", url: "https://www.instagram.com/analisadocomoxadrez" },
  { rede: "tiktok",    url: "https://www.tiktok.com/@analisadocomoxadrez" },
];

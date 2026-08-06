// Acervo inicial da biblioteca: os dez livros do Anexo 8.1 do enunciado.
//
// Este array é o único estado da aplicação. Todos os módulos importam esta mesma
// referência, então um empréstimo feito pela opção 5 já aparece na opção 3 e na
// opção 7 dentro da mesma execução, sem nenhum mecanismo de sincronização.
//
// O array é sempre MODIFICADO — com push() no cadastro e alterando a propriedade
// disponivel no empréstimo e na devolução — e nunca REATRIBUÍDO: em módulos ESM
// o nome importado é somente leitura no arquivo que o importa.

export const dadosLivros = [
  {
    titulo: "JavaScript para Iniciantes",
    autor: "Ana Souza",
    categoria: "Programação",
    paginas: 280,
    disponivel: true
  },
  {
    titulo: "CSS Moderno",
    autor: "Carlos Lima",
    categoria: "Web Design",
    paginas: 190,
    disponivel: false
  },
  {
    titulo: "HTML Essencial",
    autor: "Fernanda Rocha",
    categoria: "Programação",
    paginas: 250,
    disponivel: true
  },
  {
    titulo: "Lógica de Programação",
    autor: "Marcos Silva",
    categoria: "Programação",
    paginas: 320,
    disponivel: true
  },
  {
    titulo: "Banco de Dados",
    autor: "Juliana Costa",
    categoria: "Banco de Dados",
    paginas: 410,
    disponivel: false
  },
  {
    titulo: "Git e GitHub",
    autor: "Lucas Pereira",
    categoria: "Ferramentas",
    paginas: 170,
    disponivel: true
  },
  {
    titulo: "Node.js na Prática",
    autor: "Eduardo Martins",
    categoria: "Programação",
    paginas: 360,
    disponivel: true
  },
  {
    titulo: "UX Design",
    autor: "Patrícia Alves",
    categoria: "Design",
    paginas: 220,
    disponivel: false
  },
  {
    titulo: "Angular Completo",
    autor: "Roberto Santos",
    categoria: "Programação",
    paginas: 430,
    disponivel: true
  },
  {
    titulo: "React para Web",
    autor: "Camila Ferreira",
    categoria: "Programação",
    paginas: 390,
    disponivel: true
  }
];

// RF04 — Listar apenas os livros disponíveis. Chamada pela opção 3 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function listarDisponiveis() {
  console.log("=== LIVROS DISPONÍVEIS ===");
  console.log("");

  // O "filter" monta um novo array só com os livros que passam na condição.
  // O acervo original continua intacto.
  const disponiveis = dadosLivros.filter((livro) => livro.disponivel === true);

  // Se todos estiverem emprestados, avisa e encerra a função aqui.
  if (disponiveis.length === 0) {
    console.log("Nenhum livro disponível no momento.");
    return;
  }

  // O "forEach" repete a mesma exibição para cada livro do array filtrado.
  disponiveis.forEach((livro) => {
    const situacao = livro.disponivel ? "Disponível" : "Indisponível";

    console.log(`Título: ${livro.titulo.toUpperCase()}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Categoria: ${livro.categoria}`);
    console.log(`Páginas: ${livro.paginas}`);
    console.log(`Disponibilidade: ${situacao}`);
    console.log("");
  });
}

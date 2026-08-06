// RF03 — Buscar um livro pelo título. Chamada pela opção 2 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function buscarLivro(titulo) {
  // O trim() remove espaços sobrando e o toLowerCase() iguala a caixa das letras.
  // Como os dois lados da comparação recebem o mesmo tratamento, digitar
  // "  css moderno  " encontra o livro guardado como "CSS Moderno".
  const procurado = titulo.trim().toLowerCase();

  // O "find" devolve o primeiro livro que satisfaz a condição.
  // Se nenhum satisfizer, ele devolve undefined.
  const livro = dadosLivros.find((l) => l.titulo.trim().toLowerCase() === procurado);

  if (livro) {
    const situacao = livro.disponivel ? "Disponível" : "Indisponível";

    console.log(`Título: ${livro.titulo.toUpperCase()}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Categoria: ${livro.categoria}`);
    console.log(`Páginas: ${livro.paginas}`);
    console.log(`Disponibilidade: ${situacao}`);
  } else {
    console.log("Livro não encontrado!");
  }
}

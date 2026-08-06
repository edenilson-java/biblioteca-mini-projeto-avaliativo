// RF02 — Listar todos os livros do acervo. Chamada pela opção 1 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function listarLivros() {
  console.log("=== LISTA DE LIVROS ===");
  console.log("");

  // O "for" com índice percorre o acervo do primeiro ao último livro.
  for (let i = 0; i < dadosLivros.length; i++) {
    const livro = dadosLivros[i];

    // O ternário traduz o booleano "disponivel" em um texto legível.
    const situacao = livro.disponivel ? "Disponível" : "Indisponível";

    // O toUpperCase() é aplicado só aqui, na exibição: o título guardado
    // no array continua com a escrita original.
    console.log(`Título: ${livro.titulo.toUpperCase()}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Categoria: ${livro.categoria}`);
    console.log(`Páginas: ${livro.paginas}`);
    console.log(`Disponibilidade: ${situacao}`);
    console.log("");
  }
}

// RF07 — Realizar a devolução de um livro. Chamada pela opção 6 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function realizarDevolucao(titulo) {
  // A busca normaliza os dois lados com trim() e toLowerCase(), como no RF03 e no RF06.
  const procurado = titulo.trim().toLowerCase();
  const livro = dadosLivros.find((l) => l.titulo.trim().toLowerCase() === procurado);

  // Aqui basta o livro existir: a devolução não depende da disponibilidade atual.
  if (livro) {
    livro.disponivel = true;
    console.log("Livro devolvido com sucesso!");
  } else {
    console.log("Livro não encontrado!");
  }
}

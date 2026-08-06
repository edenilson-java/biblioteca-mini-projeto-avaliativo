// RF06 — Realizar o empréstimo de um livro. Chamada pela opção 5 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function realizarEmprestimo(titulo) {
  // A busca normaliza os dois lados com trim() e toLowerCase(), como no RF03.
  const procurado = titulo.trim().toLowerCase();
  const livro = dadosLivros.find((l) => l.titulo.trim().toLowerCase() === procurado);

  // O operador && exige as duas coisas ao mesmo tempo: o livro existir E estar disponível.
  // Se qualquer uma faltar, o empréstimo não acontece.
  if (livro && livro.disponivel === true) {
    livro.disponivel = false;
    console.log("Livro emprestado com sucesso!");
  } else {
    console.log("Livro indisponível!");
  }
}

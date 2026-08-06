// RF05 — Cadastrar um novo livro no acervo. Chamada pela opção 4 do menu.

import promptSync from "prompt-sync";
import { Livro } from "./Livro.js";
import { dadosLivros } from "./dadosLivros.js";

// Este módulo lê os dados por conta própria porque a função exigida não recebe
// parâmetros: quem conversa com o usuário no cadastro é o próprio cadastrarLivro().
const prompt = promptSync();

export function cadastrarLivro() {
  console.log("=== CADASTRAR NOVO LIVRO ===");
  console.log("");

  // Cada leitura é conferida contra null antes de qualquer método de texto,
  // porque prompt() devolve null quando o usuário cancela com Ctrl+C.
  const titulo = prompt("Digite o título do livro: ");
  if (titulo === null) {
    console.log("Cadastro cancelado.");
    return;
  }

  const autor = prompt("Digite o autor: ");
  if (autor === null) {
    console.log("Cadastro cancelado.");
    return;
  }

  const categoria = prompt("Digite a categoria: ");
  if (categoria === null) {
    console.log("Cadastro cancelado.");
    return;
  }

  // O número de páginas é lido dentro de um laço: só se sai dele com um número válido.
  let paginas = 0;
  let paginasValidas = false;

  while (!paginasValidas) {
    const entrada = prompt("Digite o número de páginas: ");
    if (entrada === null) {
      console.log("Cadastro cancelado.");
      return;
    }

    // Number() converte o texto digitado em número e isNaN() acusa o que não virou número.
    paginas = Number(entrada);

    if (isNaN(paginas) || paginas <= 0) {
      console.log("Número de páginas inválido. Digite um número maior que zero.");
    } else {
      paginasValidas = true;
    }
  }

  // O livro nasce disponível e entra no fim do acervo com push().
  const novoLivro = new Livro(
    titulo.trim().toUpperCase(),
    autor.trim(),
    categoria.trim(),
    paginas,
    true
  );

  dadosLivros.push(novoLivro);

  console.log("Livro cadastrado com sucesso!");
}

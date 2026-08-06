// RF08 — Exibir as estatísticas do acervo. Chamada pela opção 7 do menu.

import { dadosLivros } from "./dadosLivros.js";

export function exibirEstatisticas() {
  console.log("=== ESTATÍSTICAS DO ACERVO ===");
  console.log("");

  const totalLivros = dadosLivros.length;

  // Sem livros não há média a calcular: a divisão por zero é evitada aqui.
  if (totalLivros === 0) {
    console.log("Nenhum livro cadastrado.");
    return;
  }

  // "filter" separa os disponíveis; os indisponíveis são o que sobra do total.
  const livrosDisponiveis = dadosLivros.filter((livro) => livro.disponivel === true).length;
  const livrosIndisponiveis = totalLivros - livrosDisponiveis;

  // "reduce" percorre o acervo somando as páginas em um acumulador que começa em 0.
  const totalPaginas = dadosLivros.reduce((acumulador, livro) => acumulador + livro.paginas, 0);

  // toFixed(2) devolve a média já formatada com duas casas decimais.
  const mediaPaginas = (totalPaginas / totalLivros).toFixed(2);

  console.log(`Total de livros cadastrados: ${totalLivros}`);
  console.log(`Livros disponíveis: ${livrosDisponiveis}`);
  console.log(`Livros indisponíveis: ${livrosIndisponiveis}`);
  console.log(`Total de páginas: ${totalPaginas}`);
  console.log(`Média de páginas por livro: ${mediaPaginas}`);
}

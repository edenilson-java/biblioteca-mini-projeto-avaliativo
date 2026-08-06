// RF01 — Menu do sistema. Este é o ponto de entrada da aplicação.
// Aqui só existe menu, leitura da opção e chamada da função correspondente:
// nenhuma regra de negócio mora neste arquivo.

import promptSync from "prompt-sync";
import { listarLivros } from "./listarLivros.js";
import { buscarLivro } from "./buscarLivro.js";
import { listarDisponiveis } from "./listarDisponiveis.js";
import { cadastrarLivro } from "./cadastrarLivro.js";
import { realizarEmprestimo } from "./realizarEmprestimo.js";
import { realizarDevolucao } from "./realizarDevolucao.js";
import { exibirEstatisticas } from "./exibirEstatisticas.js";

const prompt = promptSync();

// do-while: o menu aparece pelo menos uma vez e volta a aparecer
// depois de cada operação, até o usuário escolher a opção 0.
let continuar = true;

do {
  console.log("===============================");
  console.log("     SISTEMA DE BIBLIOTECA");
  console.log("===============================");
  console.log("1 - Listar livros");
  console.log("2 - Buscar livro");
  console.log("3 - Listar livros disponíveis");
  console.log("4 - Cadastrar livro");
  console.log("5 - Realizar empréstimo");
  console.log("6 - Realizar devolução");
  console.log("7 - Exibir estatísticas");
  console.log("0 - Sair");
  console.log("");

  const opcao = prompt("Escolha uma opção: ");

  // Cancelar a leitura do menu encerra o programa de forma limpa.
  if (opcao === null) {
    console.log("Encerrando o programa.");
    break;
  }

  // A opção lida é texto, então o switch compara strings. Assim, qualquer
  // valor fora da lista — inclusive letras e entrada vazia — cai no default.
  switch (opcao) {
    case "1":
      listarLivros();
      break;

    case "2": {
      const tituloBusca = prompt("Digite o título do livro: ");
      if (tituloBusca === null) {
        console.log("Busca cancelada.");
      } else {
        buscarLivro(tituloBusca);
      }
      break;
    }

    case "3":
      listarDisponiveis();
      break;

    case "4":
      cadastrarLivro();
      break;

    case "5": {
      const tituloEmprestimo = prompt("Digite o título do livro: ");
      if (tituloEmprestimo === null) {
        console.log("Empréstimo cancelado.");
      } else {
        realizarEmprestimo(tituloEmprestimo);
      }
      break;
    }

    case "6": {
      const tituloDevolucao = prompt("Digite o título do livro: ");
      if (tituloDevolucao === null) {
        console.log("Devolução cancelada.");
      } else {
        realizarDevolucao(tituloDevolucao);
      }
      break;
    }

    case "7":
      exibirEstatisticas();
      break;

    case "0":
      console.log("Encerrando o programa.");
      continuar = false;
      break;

    default:
      console.log("Opção inválida! Tente novamente.");
  }

  console.log("");
} while (continuar);

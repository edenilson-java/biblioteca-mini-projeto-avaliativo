// RF09 — Classe Livro.
// É o molde dos livros criados durante a execução, no cadastro do menu (opção 4).

export class Livro {
  // O construtor recebe os cinco dados de um livro e os guarda na própria
  // instância com "this", nas mesmas cinco propriedades usadas pelo acervo.
  constructor(titulo, autor, categoria, paginas, disponivel) {
    this.titulo = titulo;
    this.autor = autor;
    this.categoria = categoria;
    this.paginas = paginas;
    this.disponivel = disponivel;
  }
}

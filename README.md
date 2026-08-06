# Sistema de Biblioteca em JavaScript

**Autor:** Edenilson Alves Gonçalves
**GitHub:** `edenilson-java`
**Curso/Disciplina:** Desenvolvedor Front-End Angular
**Módulo:** Módulo 01 — Semana 06
**Repositório:** https://github.com/edenilson-java/biblioteca-mini-projeto-avaliativo

## Sobre o projeto

Aplicação de console que simula a rotina de uma pequena biblioteca. O acervo começa com dez
livros já cadastrados e o usuário interage com ele por um menu numérico que continua na tela
até que a opção de saída seja escolhida.

Pelo menu é possível listar todo o acervo, buscar um livro pelo título, listar apenas os
livros disponíveis, cadastrar um livro novo, registrar um empréstimo, registrar uma devolução
e consultar as estatísticas do acervo.

Todo o estado vive em memória durante a execução: as alterações feitas em uma sessão valem
enquanto o programa estiver aberto, e o acervo volta ao estado inicial a cada nova execução.
Não há banco de dados nem gravação em arquivo, porque nenhum dos dois faz parte do conteúdo
do módulo.

## Objetivo

**Objetivo funcional.** Gerenciar o acervo de uma biblioteca: controlar a disponibilidade dos
livros, permitir o cadastro de novos títulos, registrar empréstimos e devoluções e gerar
estatísticas sobre o acervo.

**Objetivo pedagógico.** Praticar, em um contexto de uso realista, os fundamentos de
JavaScript estudados no Módulo 01 — dos tipos de dados às classes e aos módulos —, escrevendo
um código simples o bastante para ser explicado linha a linha.

## Conceitos praticados

| Conceito | Onde é exercido no código |
|---|---|
| Tipos de dados | strings, números e booleanos nos registros de livro |
| Variáveis `const` e `let`, sem `var` | todos os arquivos |
| Condicionais: `if`, ternário e `switch-case` | `if` nas regras de empréstimo e devolução; ternário na exibição da disponibilidade; `switch-case` no despacho do menu |
| Repetição: `for`, `while` e `do-while` | `for` em `listarLivros.js`; `while` na validação das páginas em `cadastrarLivro.js`; `do-while` no laço do menu |
| Operadores lógicos e matemáticos | o `&&` da regra de empréstimo; as contas das estatísticas |
| Funções e arrow functions | uma função por requisito; arrow functions nos callbacks dos métodos de array |
| Arrays e seus métodos | `find`, `filter`, `forEach`, `reduce`, `push` e `length` |
| Objetos, chaves e valores | leitura por notação de ponto e alteração direta de propriedade |
| Classes, `constructor` e `this` | a classe `Livro`, usada no cadastro de novos livros |
| Módulos | `export` e `import` no padrão ESM, com um arquivo por responsabilidade |

## Como executar

**Pré-requisito:** [Node.js](https://nodejs.org/) instalado, com o `npm` que o acompanha.

A partir da pasta do projeto, execute:

```bash
npm install
node index.js
```

**Por que o `npm install` é necessário.** Ele lê o `package.json` e instala o **`prompt-sync`**,
a única dependência do projeto. É essa biblioteca que permite ler o que o usuário digita no
console de forma **síncrona**, ou seja, esperando a resposta antes de seguir para a próxima
linha — sem recorrer a `async`/`await` ou a Promises, que estão fora do conteúdo do módulo.
Sem esse passo, `node index.js` falha ao importar o módulo.

O `node index.js` sobe o menu. A partir daí, basta digitar o número da opção desejada e
pressionar Enter. A opção `0` encerra o programa.

**Orientação de ambiente.** No Windows PowerShell, caso caracteres acentuados não sejam aceitos
durante a digitação dos dados, execute `chcp 65001` antes de `node index.js`. O comando ajusta
a página de código do terminal para UTF-8 e diz respeito apenas ao que o console aceita receber
pelo teclado — não é falha do código nem do `prompt-sync`.

## Estrutura do projeto

Estrutura plana, sem subpastas de código: cada requisito funcional vive em seu próprio arquivo.

```
biblioteca-mini-projeto-avaliativo/
├── index.js                 Ponto de entrada: exibe o menu, lê a opção e chama a função correspondente
├── listarLivros.js          Lista todos os livros do acervo, com os cinco campos de cada um
├── buscarLivro.js           Busca um livro pelo título e exibe seus dados, ou avisa que não existe
├── listarDisponiveis.js     Lista apenas os livros com disponibilidade verdadeira
├── cadastrarLivro.js        Coleta os dados de um livro novo, valida as páginas e o adiciona ao acervo
├── realizarEmprestimo.js    Marca um livro disponível como emprestado
├── realizarDevolucao.js     Marca um livro como disponível novamente
├── exibirEstatisticas.js    Calcula e exibe totais, disponibilidade e média de páginas do acervo
├── dadosLivros.js           Acervo inicial com os dez livros, compartilhado por todos os módulos
├── Livro.js                 Classe Livro, molde usado para criar os livros cadastrados pelo usuário
├── package.json             Manifesto do projeto, com o tipo de módulo e a dependência do prompt-sync
├── package-lock.json        Versões exatas resolvidas pelo npm na instalação
├── .gitignore               Mantém a pasta node_modules fora do versionamento
├── README.md                Este arquivo
└── node_modules/            Dependências instaladas pelo npm — artefato local, NÃO versionado
```

São **14 arquivos versionados**. A pasta `node_modules/` aparece na árvore apenas para deixar
claro o que existe na máquina depois do `npm install`: ela é um artefato local, está listada no
`.gitignore` e **nunca é enviada ao repositório**.

## Extensões do VS Code

O editor utilizado no desenvolvimento foi o **Visual Studio Code**.

As extensões são um item **opcional** do quadro de requisitos técnicos e estão citadas aqui
apenas para completar a documentação — não constituem, por si mesmas, pontuação da atividade.

- **Live Server** — extensão apresentada como recomendada no material da Semana 1. Ela serve
  páginas HTML em um servidor local com recarregamento automático. Vale registrar que **este
  projeto não precisa dela para rodar**: por ser uma aplicação de console, sua execução é feita
  pelo Node.js, com `node index.js`.
- Além dela, o material da Semana 1 trata as extensões em duas categorias gerais: as que
  oferecem apoio específico a uma linguagem e as que alteram o visual do editor, como temas de
  cores e de ícones. A escolha dentro dessas categorias fica a critério de quem desenvolve.

## Vídeo de apresentação

[LINK DO VÍDEO A SER INSERIDO]

<a href="https://pepemacedo.github.io"><picture><source media="(max-width: 600px)" srcset="assets/capa-celular.webp"><img src="assets/capa.webp" width="100%" alt="Capa do projeto hub-de-leitura-teste-ui, com link para o meu portfólio"></picture></a>

# Hub de Leitura: testes de UI com Cypress

Testes automatizados de **Contato, Login, Cadastro e Catálogo** do site Hub de Leitura, feitos durante o curso de Qualidade de Software da EBAC.

## Cenários cobertos
| Arquivo | O que cobre |
|---|---|
| `contato.cy.js` | envio com sucesso e validação de campo obrigatório vazio: nome, e-mail, assunto e mensagem |
| `login.cy.js` | login com sucesso, direto e com o custom command `cy.login` (usuário padrão e admin) |
| `cadastro.cy.js` | cadastro com sucesso com dados fixos, com Faker e com o custom command `cy.preencherCadastro` |
| `catalogo.cy.js` | adicionar livros à cesta conferindo o contador, e abrir a página de um livro |

> Um teste do catálogo está com `it.skip` e não roda.

## Como rodar
1. Inicie o site (projeto do módulo 2 do curso) na porta 3000.
2. Neste projeto:
```bash
npm install
npm run abrir   # modo interativo
npm test        # modo headless
```

> Projeto de estudo, em andamento: novos cenários serão adicionados conforme o curso avança.

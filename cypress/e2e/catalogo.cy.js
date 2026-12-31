///<reference types="cypress" />
describe("Funcionalidade: Catálogo de livros", () => {
  beforeEach(() => {
    cy.visit("catalog.html");
  });

  it("Deve clicar no botão de Adicionar à cesta", () => {
    cy.get(
      ":nth-child(1) > .card > .card-body > .mt-auto > .d-grid > .btn-primary",
    ).click();
    cy.get("#cart-count").should("contain", 1);
  });

  it("Deve clicar em todos os botoes Adicionar à cesta", () => {
    cy.get(".btn-primary").then((botoes) => {
      cy.wrap(botoes).click({ multiple: true });
      cy.get("#cart-count").should("contain", botoes.length);
    });
  });

  it("Deve clicar no primeiro botao Adicionar à cesta", () => {
    cy.get(".btn-primary").first().click();
    cy.get("#cart-count").should("contain", 1);
  });

  it("Deve clicar no ultimo botao Adicionar à cesta", () => {
    cy.get(".btn-primary").last().click();
    cy.get("#cart-count").should("contain", 1);
  });

  it.skip("Deve clicar no terceiro botao Adicionar à cesta", () => {
    cy.get(".btn-primary").eq(2).click();
    cy.get("#cart-count").should("contain", 1);
  });

  //teste avulso para ver se entendi a lógica do eq
  it("Deve clicar no décimo botao Adicionar à cesta", () => {
    cy.get(".btn-primary").eq(9).click();
    cy.get("#cart-count").should("contain", 1);
  });

  it("Deve clicar no nome do livro e direcionar para a tela do livro", () => {
    cy.contains("Dom Casmurro").click();
    cy.url().should("include", "book-details");
    cy.get("#add-to-cart-btn").click();
    cy.get("#add-to-cart-btn").should("contain", "Adicionado!");
  });
});

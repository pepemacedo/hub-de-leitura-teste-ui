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
    cy.get(".btn-primary").click({ multiple: true });
  });

  it("Deve clicar no primeiro botao Adicionar à cesta", () => {
    cy.get(".btn-primary").first().click();
  });

  it("Deve clicar no ultimo botao Adicionar à cesta", () => {
    cy.get(".btn-primary").last().click();
  });

  it.skip("Deve clicar no terceiro botao Adicionar à cesta", () => {
    cy.get(".btn-primary").eq(2).click();
  });

  //teste avulso para ver se entendi a lógica do eq
  it("Deve clicar no décimo botao Adicionar à cesta", () => {
    cy.get(".btn-primary").eq(9).click();
  });

  it.only("Deve clicar no noe do livro e direcionar para a tela do livro", () => {
    cy.contains("Dom Casmurro").click();
    cy.url().should("include", "book-details");
    cy.get("#add-to-cart-btn").click();
  });
});

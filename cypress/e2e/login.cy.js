///<reference types="cypress" />

describe("Funcionalidade: Login", () => {
  beforeEach(() => {
    cy.visit("login.html");
  });

  it("deve fazer login com sucesso", () => {
    cy.get("#email").type("usuario@teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();
    cy.url().should("include", "dashboard");
  });


  it('Deve fazer login com sucesso usando custom command', () => {
  cy.login('usuario@teste.com', 'user123')
  }); 

  it.only('deve fazer login com sucesso com conta admin - custom command', () => {
    cy.login('admin@biblioteca.com', 'admin123')
  });
  

     });
















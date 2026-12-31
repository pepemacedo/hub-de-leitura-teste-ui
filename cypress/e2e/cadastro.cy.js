///<reference types="cypress" />
import { faker } from "@faker-js/faker";

describe("Funcionalidade: Cadastro no Hub de leitura", () => {
  beforeEach(() => {
    cy.visit("register.html");
  });

  it("Deve fazer cadastro com sucesso, usando função JavaScript", () => {
    let email = `teste${Date.now()}@teste.com`;
    cy.get("#name").type("Pedro Macedo");
    cy.get("#email").type(email);
    cy.get("#phone").type("11987654321");
    cy.get("#password").type("123456");
    cy.get("#confirm-password").type("123456");
    cy.get("#terms-agreement").click();
    cy.get("#register-btn").click();
    //Resultado esperado//
    cy.url().should("include", "dashboard");
  });

  it("Deve fazer cadastro com sucesso, usando Faker", () => {
    let nome = faker.person.fullName();
    let email = faker.internet.email();
    let telefone = faker.phone.number("119########");
    cy.get("#name").type(nome);
    cy.get("#email").type(email);
    cy.get("#phone").type(telefone);
    cy.get("#password").type("123456");
    cy.get("#confirm-password").type("123456");
    cy.get("#terms-agreement").click();
    cy.get("#register-btn").click();
    //Resultado esperado//
    cy.url().should("include", "dashboard");
    cy.get("#user-name").should("contain", nome);
  });

it("Deve fazer cadastro com sucesso, usando custom commands", () => {
  let nome = faker.person.fullName();
  let email = `teste${Date.now()}@teste.com`;

  cy.preencherCadastro(
    nome,
    email,
    "11987654321",
    "Teste@123",
    "Teste@123");

  cy.url().should("include", "dashboard");
  cy.get("#user-name").should("contain", nome);
});

  });


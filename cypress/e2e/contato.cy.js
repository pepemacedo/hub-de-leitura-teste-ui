describe("Funcionalidade: Contato", () => {

  beforeEach(() => {
    cy.visit("index.html");
  }); 

  it("Deve preencher formulário de contato com sucesso", () => {
    
    cy.get('[name="name"]').type("Pedro");
    cy.get('[name="email"]').type("pedromacedo@gmail.com");
    cy.get('[name="subject"]').select("Parcerias");
    cy.get('[name="message"]').type(
      "Olá, gostaria de fazer uma parceria com vocês.",
    );
    cy.get("#btn-submit").click();
    //Resultado esperado//
    cy.contains("Contato enviado com sucesso!").should("exist");
  });

  it("Deve validar mensagem de erro enviar sem preencher nome", () => {
    
    cy.get('[name="name"]').clear();
    cy.get('[name="email"]').type("pedromacedo@gmail.com");
    cy.get('[name="subject"]').select("Parcerias");
    cy.get('[name="message"]').type(
      "Olá, gostaria de fazer uma parceria com vocês.",
    );
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, preencha o campo Nome.",
    );
  });

  it("Deve validar mensagem de erro enviar sem preencher email", () => {
    
    cy.get('[name="name"]').type("Pedro");
    cy.get('[name="email"]').clear();
    cy.get('[name="subject"]').select("Parcerias");
    cy.get('[name="message"]').type(
      "Olá, gostaria de fazer uma parceria com vocês.",
    );
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, preencha o campo E-mail.",
    );
  });


it("Deve validar mensagem de erro enviar sem selecionar o assunto", () => {
  
  cy.get('[name="name"]').type("Pedro");
  cy.get('[name="email"]').type("pedromacedo@gmail.com");
  //cy.get('[name="subject"]').select("Parcerias");
  cy.get('[name="message"]').type(
    "Olá, gostaria de fazer uma parceria com vocês.",
  );
  cy.get("#btn-submit").click();
  cy.get("#alert-container").should(
    "contain",
    "Por favor, selecione o Assunto.",
  );
});

it("Deve validar mensagem de erro enviar sem preencher a mensagem", () => {
  
  cy.get('[name="name"]').type("Pedro");
  cy.get('[name="email"]').type("pedromacedo@gmail.com");
  cy.get('[name="subject"]').select("Parcerias");
  cy.get('[name="message"]').clear();
  cy.get("#btn-submit").click();
  cy.get("#alert-container").should(
    "contain",
    "Por favor, escreva sua Mensagem.",
  );
});
});
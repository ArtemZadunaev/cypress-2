const mainPage = require("../fixtures/mainCinema.json");
const adminPage = require("../fixtures/adminPanel.json");
const seats = require("../fixtures/seats.json");

describe("Test Booking cinema service", () => {
  it("main page visability", () => {
    cy.visit(mainPage.url);
    cy.get(mainPage.title).should("have.text", mainPage.expectedMainTitle);
  });
  it("should login to admin panel", () => {
    cy.visit(adminPage.url);
    cy.loginToAdminPanel(adminPage.email, adminPage.password);
    cy.get(adminPage.adminPageTitle).should(
      "have.text",
      adminPage.expectedAdminPageTitle,
    );
  });
  it("should  NOT login to admin panel with invalid password", () => {
    cy.visit(adminPage.url);

    cy.loginToAdminPanel(adminPage.email, adminPage.invalidPassword);
    cy.contains("Ошибка авторизации!").should("be.visible");
  });
  
});

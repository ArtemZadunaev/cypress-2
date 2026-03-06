const mainPage = require("../fixtures/mainCinema.json");
const adminPage = require("../fixtures/adminPanel.json");
const seats = require("../fixtures/seats.json");
Cypress.Commands.add("selectMovieAndTime", (title, expTime) => {
  cy.contains("h2.movie__title", title)
    .should("exist")
    .closest("section.movie")
    .within(() => {
      cy.contains("a.movie-seances__time", expTime).should("exist").click();
    });
});
Cypress.Commands.add("loginToAdminPanel", (email, password) => {
  cy.get(adminPage.emailSelector).click();
  cy.get(adminPage.emailSelector).type(email);
  cy.get(adminPage.passwordSelector).click();
  cy.get(adminPage.passwordSelector).type(password);
  cy.get(adminPage.loginButton).click();
});
Cypress.Commands.add("selectSeats", (...seats) => {
  for (let seat of seats) {
    cy.get(`div:nth-child(${seat.row}) span:nth-child(${seat.seat})`).click();
  }
});

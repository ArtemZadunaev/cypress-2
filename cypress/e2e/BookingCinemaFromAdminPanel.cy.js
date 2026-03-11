const mainPage = require("../fixtures/mainCinema.json");
const adminPage = require("../fixtures/adminPanel.json");
const seats = require("../fixtures/seats.json");
it("should booking cinema with movie from admin panel", () => {
    let movieTitle;
    cy.visit(adminPage.url);

    cy.loginToAdminPanel(adminPage.email, adminPage.password);

    cy.get(adminPage.MovieSelector)
      .find("h3")
      .invoke("text")
      .then((text) => {
        movieTitle = text.trim();
      })
      .then(() => {
        cy.visit(mainPage.url);
        cy.get(mainPage.tommorow).click();
        cy.selectMovieAndTime(movieTitle, "20:00");
      });
    cy.selectSeats(...seats);
    cy.get(mainPage.acceptButton).click();
    cy.get(mainPage.expectBookingAcceptSelector).should(
      "have.text",
      mainPage.expectedBookingAcceptTitle,
    );
  });
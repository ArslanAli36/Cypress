// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//require('cypress-iframe');

// import 'cypress-iframe';

// Cypress.Commands.add('blockPopup', () => {

//   cy.intercept('POST', 'https://api.mergn.com/sdk-management/api/v2/event/record-event', {

//     statusCode: 200,

//     body: {} // Return an empty response

//   }).as('blockPopupRequest');

// });


Cypress.Commands.add('login_staging', () => {

  cy.session('user', () => {


    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/login');

    cy.viewport(1200, 1000);

    cy.wait(6000);

    cy.xpath("//*[@id='button-1']").click();

    cy.xpath("//*[@id='outlined-number']").type('3144209707');

    cy.xpath("//*[@id='root']/div[2]/div[2]/div[2]/div[2]/div/div[4]/button").click();

    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[1]").type('0');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[2]").type('7');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[3]").type('0');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[4]").type('7');

    cy.wait(6000);

    cy.url().should('include', '/menu');

  },

    {
      cacheAcrossSpecs: true // Persist session across specs

    });

});


Cypress.Commands.add('login_production', () => {

  cy.session('user', () => {

     cy.visit('https://www.kfcpakistan.com/login');

    cy.viewport(1200, 1000);

    cy.wait(6000);

    cy.xpath("//*[@id='button-1']").click();

    cy.xpath("//*[@id='outlined-number']").type('3144209707');

    cy.xpath("//*[@id='root']/div[2]/div[2]/div[2]/div[2]/div/div[4]/button").click();

    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[1]").type('0');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[2]").type('7');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[3]").type('0');
    cy.xpath("/html/body/div[3]/div/div/div[3]/div[1]/div/div[1]/input[4]").type('7');

    cy.wait(6000);

    cy.url().should('include', '/menu');

  },

    {
      cacheAcrossSpecs: true // Persist session across specs

    });

});

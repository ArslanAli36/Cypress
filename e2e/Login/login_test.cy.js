import Login from "./login.cy.js";

describe('Login Test', () => {
   
    it.only('First test', () => {

    cy.visit("https://portal.thefreedomunit.com/login");
    const ln = new Login();
    ln.setUserName("admin2@test.com");
    ln.setPassword("admin2@test.com");
    ln.login();
    cy.wait(12000);
    ln.verifyLogin();


       })
  })

  
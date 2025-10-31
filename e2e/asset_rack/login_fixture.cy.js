import Login from "./login.cy.js";

describe('Login Test', () => {


it.only('Login from fixture data', () => {

    cy.viewport(1366, 768);  

cy.visit("https://assets.arhamsoft.dev/auth");

    const ln = new Login();
    
//    cy.readFile('path/to/message.txt').should('eq', 'My name is Arslan Ali.');
//    cy.readFile('path/to/user data.json').its('email').should('eq', 'arslan.ali.ghost@gmail.com');
    
    cy.fixture('user data').then((user) => {

       // "this" is still the test context object
       // this.user = user
        ln.enter_email(user.email);
        ln.enter_password(user.password);
      
    })
  
    ln.login();
//    cy.wait(7000);
//    ln.verify_login();
   
})

})

  
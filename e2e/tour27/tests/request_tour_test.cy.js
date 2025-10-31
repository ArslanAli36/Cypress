import Login from "../pages/login.cy.js";  // npx cypress run --reporter mochawesome
import request_tour from "../pages/request_tour.cy.js";

describe('Login Test', () => {

    const ln = new Login();
    const req_t = new request_tour();
   
    it('Login and Request a tour', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://tour27.prod.arhamsoft.dev/login");

 cy.wait(3000);

  //  const ln = new Login();
    ln.select_country("Pakistan");
    cy.wait(3000);
    ln.enter_number("3281427144");
    ln.enter_password("Yakman@15");
    ln.login();    
    cy.wait(3000);

   
})


  })

  
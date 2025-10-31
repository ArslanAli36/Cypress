import Login from "./login.cy.js";

describe('Login Test', () => {
   
    it('Login and verify successful login', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://thecaremd.arhamsoft.net/login");

    const ln = new Login();
   ln.enter_email("khaliqmahmood720@gmail.com");
   ln.enter_password("Pakistan@786");
   cy.wait(4000);
// ln.user_login();
// ln.click_show_password();
// ln.click_forgot_pss();
// ln.register();
   
    cy.wait(7000);
 // ln.verify_login();
   
})
      

  })

  
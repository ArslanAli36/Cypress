import Login from "./login.cy.js";

describe('Login Test', () => {
   
    it('First test', () => {

    cy.viewport(1366, 768);  

 //   cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});

    cy.visit("https://counter-strike-xdi.vercel.app/auth/login/?after_sign_in_url=%2F&after_sign_up_url=%2F&redirect_url=%2F", {failOnStatusCode: false});

 //   cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});

 //   cy.xpath("/html/body/nav/div/div[3]/button").click();

  //  cy.wait(12000);

    const ln = new Login();
    
 //   ln.select_gmail();
 //   ln.select_linkedin();
 //   ln.select_hotmail();
 //   ln.use_phone();
    ln.enter_email("arslanali_3@hotmail.com");
    ln.click_continue();
 //   ln.click_signup();
    cy.wait(2000);
   
       })

       
   it.only('Verify Email error text', () => {

         
      cy.viewport(1366, 768);  
     
      cy.visit("https://counter-strike-xdi.vercel.app/auth/login/?after_sign_in_url=%2F&after_sign_up_url=%2F&redirect_url=%2F", {failOnStatusCode: false});
          
  
          cy.wait(12000);
      const ln = new Login();
    
         ln.enter_email("arslanali_3@hotmail.com");
         ln.click_continue();
         cy.wait(12000);
         ln.verify_email_error(); 
       //  cy.wait(20000);


       })


  })

  
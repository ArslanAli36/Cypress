import Login from "./login.cy.js";  // npx cypress run --reporter mochawesome

describe('Login Test', () => {
   
    it.only('Login and verify successful login', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://int.nexaitsm.fr/");

    
    cy.wait(7000);
    const ln = new Login();
    ln.enter_email("daneesh");
    ln.enter_password("NexaTest@2024");

    ln.click_login();
    cy.wait(3000);
    ln.verify_login();
    ln.click_portal_admin();
    cy.wait(3000);
    ln.click_categories_section();
    ln.add_category();
    ln.search_category();
    
})

       
   it('Verify "Wrong email format" Error text', () => {
         
      cy.viewport(1366, 768);  
      cy.visit("https://int.nexaitsm.fr/");
      const ln = new Login();
      ln.enter_email("arslanali_3");
      ln.enter_password("123456");
      ln.verify_email_error_text();
          
       })
    

   it('Verify "User not exist!" Error text', () => {
         
        cy.viewport(1366, 768);  
        cy.visit("https://int.nexaitsm.fr/");
        const ln = new Login();
        ln.enter_email("arslanali_3@hotmail.com");
        ln.enter_password("123456");
        ln.login();
        ln.user_not_exist_error_text();
            
         })
         
   it('Verify "Invalid credentials!" Error text', () => {
         
        cy.viewport(1366, 768);  
        cy.visit("https://int.nexaitsm.fr/");
        const ln = new Login();
        ln.enter_email("arslan.ali.ghost@gmail.com");
        ln.enter_password("123456");
        ln.login();
        ln.invalid_credentials_error_text();
                
        })
             

  })

  
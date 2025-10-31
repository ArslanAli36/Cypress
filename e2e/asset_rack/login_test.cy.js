import Login from "./login.cy.js";  // npx cypress run --reporter mochawesome

describe('Login Test', () => {
   
    it('Login and verify successful login', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://assets.arhamsoft.dev/auth");

    const ln = new Login();
    ln.enter_email("arslan.ali.ghost@gmail.com");
    ln.enter_password("Arslanali127@");
//  ln.click_show_password();   
//  ln.click_forgot_pss();
    ln.login();
    cy.wait(7000);
    ln.verify_login();
   
})


// Wrong email format
// User not exist!
// Invalid credentials!
// Password is required
// Minimum 3 symbols

       
   it('Verify "Wrong email format" Error text', () => {
         
      cy.viewport(1366, 768);  
      cy.visit("https://assets.arhamsoft.dev/auth");
      const ln = new Login();
      ln.enter_email("arslanali_3");
      ln.enter_password("123456");
      ln.verify_email_error_text();
          
       })
    

   it('Verify "User not exist!" Error text', () => {
         
        cy.viewport(1366, 768);  
        cy.visit("https://assets.arhamsoft.dev/auth");
        const ln = new Login();
        ln.enter_email("arslanali_3@hotmail.com");
        ln.enter_password("123456");
        ln.login();
        ln.user_not_exist_error_text();
            
         })
         
   it('Verify "Invalid credentials!" Error text', () => {
         
        cy.viewport(1366, 768);  
        cy.visit("https://assets.arhamsoft.dev/auth");
        const ln = new Login();
        ln.enter_email("arslan.ali.ghost@gmail.com");
        ln.enter_password("123456");
        ln.login();
        ln.invalid_credentials_error_text();
                
        })
             

  })

  
import Signup from "./signup.cy.js";

describe('Signup Test', () => {

   


   
    it('Successful SignUp', () => {

      cy.visit("https://assets.arhamsoft.dev/auth/registration");
      cy.viewport(1366, 768);
       
      const sign_up = new Signup();

    sign_up.enter_first_name("Arslan");
    sign_up.enter_last_name("Ali");
    sign_up.enter_email("arslan.ali.sqa@gmail.com");
    sign_up.enter_password("Arslanali128@");
 
 // sign_up.click_show_password();
    sign_up.enter_confirm_password("Arslanali128@");
 
 // sign_up.click_show_password_2();
    sign_up.agree_terms_service();
    sign_up.click_submit();

 //  sign_up.click_cancel();
 // sign_up.verify_error_text();

    cy.wait(3000);
   
       })

   
   it('Confirm password error', () => {

         
      cy.visit("https://assets.arhamsoft.dev/auth/registration");
      cy.viewport(1366, 768);
       
      const sign_up = new Signup();


         sign_up.enter_first_name("Arslan");
         
         sign_up.enter_last_name("Ali");
         
         sign_up.enter_email("arslan.ali.sqa@gmail.com");
      
         sign_up.enter_password("Arslanali125@");
     
         sign_up.enter_confirm_password("Arslanali126@");

         sign_up.agree_terms_service();
     
      //   sign_up.click_submit();
      
      cy.xpath("//*[@id='kt_login_signup_form']/div[6]/div/div/div/span").should('have.text', "Password and Confirm Password didn't match");
           
         cy.wait(3000);
        
            })


  
   it('Invalid Email error', () => {

      cy.visit("https://assets.arhamsoft.dev/auth/registration");
      cy.viewport(1366, 768);
       
      const sign_up = new Signup();

      sign_up.enter_first_name("Arslan");
               
      sign_up.enter_last_name("Ali");
               
      sign_up.enter_email("arslan.ali.sqa");
            
      sign_up.enter_password("Arslanali125@");
           
      sign_up.enter_confirm_password("Arslanali125@");
           
      sign_up.agree_terms_service();
                   
      cy.xpath("//*[@id='kt_login_signup_form']/div[4]/div/div/span").should('have.text', 'Invalid email address');
           
      cy.wait(3000);
              
})


it('Weak Password error', () => {

   cy.visit("https://assets.arhamsoft.dev/auth/registration");
   cy.viewport(1366, 768);
    
   const sign_up = new Signup();

   sign_up.enter_first_name("Arslan");
            
   sign_up.enter_last_name("Ali");
            
   sign_up.enter_email("arslan.ali.sqa@gmail.com");
         
   sign_up.enter_password("123456");
        
   sign_up.enter_confirm_password("123456");
        
   sign_up.agree_terms_service();
        
   cy.xpath("//*[@id='kt_login_signup_form']/div[5]/div[1]/div[1]/div/div/span").should('have.text', 'Password must be at least 8 characters');
        
   cy.wait(3000);
           
})

   
it('First and last name error', () => {

      cy.visit("https://assets.arhamsoft.dev/auth/registration");
      cy.viewport(1366, 768);
    
      const sign_up = new Signup();
    
     cy.xpath("//input[@name='firstName']").focus();
     cy.xpath("//input[@name='lastName']").focus();
                     
      sign_up.enter_email("arslan.ali.sqa@gmail.com");
                  
      sign_up.enter_password("Arslanali125@");
                 
      sign_up.enter_confirm_password("Arslanali125@");
                 
      sign_up.agree_terms_service();
                 
                 
      cy.xpath("//*[@id='kt_login_signup_form']/div[2]/div/div/span").should('have.text', 'First name is required');
      cy.xpath("//*[@id='kt_login_signup_form']/div[3]/div/div/span").should('have.text', 'Last name is required');
                 
      cy.wait(3000);
                    
   })





  })

  
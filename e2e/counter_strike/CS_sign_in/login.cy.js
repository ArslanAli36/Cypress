class Login {

    
    gmail_path = "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[1]";
    linkedin_path = "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[2]";
    hotmail_path= "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[3]";
    phone_path= "/html/body/div[1]/main/section/div/div/div/div[2]/form/div[1]/div/div[1]/a";
    email_path= "//*[@id=\"identifier-field\"]";
    continue_path= "/html/body/div[1]/main/section/div/div/div/div[2]/form/button[2]";
    signup_path= "/html/body/div[1]/main/section/div/div/div/div[3]/div[1]/a";
    email_error = "//*[@id=\"error-identifier\"]";
    
    select_gmail(){
        cy.xpath(this.gmail_path).click();
  
     }
  
     select_linkedin(){
        cy.xpath(this.linkedin_path).click();
  
     }

     select_hotmail(){
        cy.xpath(this.hotmail_path).click();
  
     }


   use_phone(){
        cy.xpath(this.phone_path).click();

    }

   enter_email(email){

        cy.xpath(this.email_path).type(email);
   }
    
   
   click_continue(){
      cy.xpath(this.continue_path).click();

   }
   
   click_signup(){
     
    cy.xpath(this.signup_path).click();

   }
   
   verify_email_error(){

      cy.xpath(this.email_error).should('have.text', 'Couldn\'t find your account.')


   }



//    verifyLogin(){

//      cy.xpath(this.welcome_back).should('have.text', 'Welcome Back!');
//      cy.xpath(this.writesea_dashboard).should('have.text', 'WriteSea Dashboard');
//      cy.xpath(this.profile_pic).should('be.visible');
//      cy.xpath(this.profile_link).click();
//      cy.xpath(this.logout_option).should('have.text', 'Logout');

//    }
   
   

}

export default Login;
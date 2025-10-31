class Signup {

    
    gmail_path = "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[1]";
    linkedin_path = "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[2]";
    hotmail_path= "/html/body/div[1]/main/section/div/div/div/div[2]/div[1]/button[3]";
    username_path = "//*[@id='username-field']";
    email_path= "//*[@id='emailAddress-field']";
    country_code_path = "/html/body/div[1]/main/section/div/div/div/div[2]/form/div[3]/div/div[2]/div/button";
    phone_path= "//*[@id='phoneNumber-field']";
    password_path = "//*[@id='password-field']";
    show_password = "/html/body/div[1]/main/section/div/div/div/div[2]/form/div[4]/div/div[2]/button";
    error_text = "//*[@id=\"error-password\"]"
    continue_path= "/html/body/div[1]/main/section/div/div/div/div[2]/form/div[5]/button";
    login_path= "/html/body/div[1]/main/section/div/div/div/div[3]/div[1]/a";
    

    select_gmail(){
        cy.xpath(this.gmail_path).click();
  
     }
  
     select_linkedin(){
        cy.xpath(this.linkedin_path).click();
  
     }

     select_hotmail(){
        cy.xpath(this.hotmail_path).click();
  
     }


   enter_username(username){
      
      cy.xpath(this.username_path).type(username);

    }

   enter_email(email){

        cy.xpath(this.email_path).type(email);
   }
    
   select_country_code(){

      cy.xpath(this.country_code_path).type();

      cy.xpath(this.country_code_path).click();
 }
   
    enter_phone(phone){

      cy.xpath(this.phone_path).type(phone);
 }
  
  
    enter_password(pss){

      cy.xpath(this.password_path).type(pss);
 }

   click_show_password(){

    cy.xpath(this.show_password).click();
 }
   
   verify_error_text(){
        
      cy.xpath(this.error_text).should('have.text', 'Your password must contain 8 or more characters.Your password must contain 8 or more characters.');

   }
   
   
   click_continue(){
      
      cy.xpath(this.continue_path).click();

   }
   
   click_login(){
     
    cy.xpath(this.login_path).click();

   }
   
//    verifyLogin(){

//      cy.xpath(this.welcome_back).should('have.text', 'Welcome Back!');
//      cy.xpath(this.writesea_dashboard).should('have.text', 'WriteSea Dashboard');
//      cy.xpath(this.profile_pic).should('be.visible');
//      cy.xpath(this.profile_link).click();
//      cy.xpath(this.logout_option).should('have.text', 'Logout');

//    }
   
   

}

export default Signup;
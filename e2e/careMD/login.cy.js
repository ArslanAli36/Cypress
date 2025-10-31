class Login {

    email= "//*[@id='floatingInputemailaddress']";
    
    password= "//*[@id='floatingInputpassword']";
    
    eye_icon= ".from-eye-show";
    
    forgot_pss= "//a[@href = '/recover-password']";
    
    register_link = "//a[@href = '/signup']";
    
    login_button = ".btn-light-blue.auth-btn.w-100.mb-4.btn.btn-primary";

    pss_error = "";

    popup_error = "";

    dashboard_text = "";

    user_name = "";
    
    header_dropdown_link= "";
    
    profile_text = "";
    
    account_text = "";
    
    logout_link = "";


    enter_email(email_value){
        
      cy.xpath(this.email).type(email_value);
  
     }
  
     enter_password(pss_value){
        
      cy.xpath(this.password).type(pss_value);
  
     }
  
     click_show_password(){

      cy.get(this.eye_icon).click();
   }
  
     click_forgot_pss(){
        
      cy.xpath(this.forgot_pss).click();
  
     }

     register(){

      cy.xpath(this.register_link).click();

    }

     user_login(){
        
      cy.get(this.login_button).click();

    }
    
   verify_login(){

    cy.xpath(this.dashboard_text).should('have.text', 'Dashboard');
    cy.xpath(this.user_name).should('have.text', '');
    cy.xpath(this.header_dropdown_link).click();
    cy.xpath(this.profile_text).should('have.text', '');
    cy.xpath(this.account_text).should('have.text', '');
    cy.xpath(this.logout_link).should('have.text', '');

  }

//     verify_email_error_text(){
        
//       cy.xpath(this.email_error).should('have.text', 'Wrong email format');
 
//  }

//     verify_pss_error_text(){
        
//       cy.xpath(this.pss_error).should('have.text', 'Minimum 3 symbols');

// }

//     user_not_exist_error_text(){
        
//       cy.xpath(this.popup_error).should('have.text', 'User not exist!');

// }

//     invalid_credentials_error_text(){
        
//       cy.xpath(this.popup_error).should('have.text', 'Invalid credentials!');

// }



     

}

export default Login;
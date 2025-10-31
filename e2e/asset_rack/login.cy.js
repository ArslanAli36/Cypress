class Login {

    email= "//input[@name='email']";
    
    password= "//input[@name='password']";
    
    eye_icon= ".bi.bi-eye.fs-md-5.fs-6.login-eye";
    
    forgot_pss= "//a[@href='/auth/forgot-password']";
    
    continue = "#kt_sign_in_submit";
    
    email_error = "//*[@id='kt_login_signin_form']/div[2]/div[2]/div/span";

    pss_error = "//*[@id='kt_login_signin_form']/div[3]/div[3]/div/span";

    popup_error = "//*[@id='1']/div[1]/div[2]";

    
    dashboard_text = "//*[@id='kt_header']/div[2]/div/div[1]/h1";

    user_name = "//*[@id='kt_header']/div[2]/div/div[2]/div/div/div/div[2]/div/div[1]/h2/span";
    
    header_dropdown_link= "//*[@id='kt_header']/div[2]/div/div[2]/div/div/span";
    
    profile_text = "//*[@id='kt_header']/div[2]/div/div[2]/div/div/div/div[2]/div/div[2]/div/div[3]/a";
    
    account_text = "//*[@id='kt_header']/div[2]/div/div[2]/div/div/div/div[2]/div/div[2]/div/div[4]/a";
    
    logout_link = "//*[@id='kt_header']/div[2]/div/div[2]/div/div/div/div[2]/div/div[2]/div/div[5]/div";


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

     login(){
        
      cy.get(this.continue).click();

    }

    verify_email_error_text(){
        
      cy.xpath(this.email_error).should('have.text', 'Wrong email format');
 
 }

    verify_pss_error_text(){
        
      cy.xpath(this.pss_error).should('have.text', 'Minimum 3 symbols');

}

    user_not_exist_error_text(){
        
      cy.xpath(this.popup_error).should('have.text', 'User not exist!');

}

    invalid_credentials_error_text(){
        
      cy.xpath(this.popup_error).should('have.text', 'Invalid credentials!');

}



   verify_login(){

     cy.xpath(this.dashboard_text).should('have.text', 'Dashboard');
     cy.xpath(this.user_name).should('have.text', 'Arslan Ali');
     cy.xpath(this.header_dropdown_link).click();
     cy.xpath(this.profile_text).should('have.text', 'My Profile');
     cy.xpath(this.account_text).should('have.text', 'Account Details');
     cy.xpath(this.logout_link).should('have.text', 'Logout');

   }
     

}

export default Login;
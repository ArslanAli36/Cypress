class Signup {

    
    logo_link = ".mb-xl-5.mb-4.d-flex.justify-content-center";
    
    sign_in_link= "//a[@href='/auth/login']";
    
    need_to_be_added_link = ".link-primary.fw-bolder.fs-5.mb-2.cursor-pointer";

    first_name = "//input[@name='firstName']";
    last_name= "//input[@name='lastName']";
    email = "//input[@name='email']";
    password = "//input[@name='password']";
    eye_icon_1 = ".bi.bi-eye.fs-md-5.fs-6.login-eye";
    confirm_password = "//input[@name='confirmPassword']";
    eye_icon_2 = ".bi.bi-eye.fs-md-5.fs-6.login-eye";
    terms_checkbox = "#kt_login_toc_agree";
    submit = "#kt_sign_up_submit";
    cancel = "#kt_login_signup_form_cancel_button";
 //   pss_error_text = ".fv-plugins-message-container";

    pss_error_text = ".fv-help-block";


   enter_first_name(first_name_value){
      
      cy.xpath(this.first_name).type(first_name_value);

    }

   enter_last_name(last_name_value){

        cy.xpath(this.last_name).type(last_name_value);
   }
    
   enter_email(email_value){

      cy.xpath(this.email).type(email_value);

 }
   
  
    enter_password(pss_value){

      cy.xpath(this.password).type(pss_value);
 }

   click_show_password(){

    cy.get(this.eye_icon_1).click();
 }
   
   
   enter_confirm_password(confirm_pss_value){

    cy.xpath(this.confirm_password).type(confirm_pss_value);
}

   click_show_password_2(){

    cy.get(this.eye_icon_2).click();
}

   agree_terms_service(){

    cy.get(this.terms_checkbox).click();
  
}
   
   click_submit(){
      
    cy.get(this.submit).click();

}
   
   click_cancel(){
     
    cy.get(this.cancel).click();

}
    
   verify_error_text(){
        
     cy.xpath(this.pss_error_text).should('have.text', 'Password must be at least 8 characters');

}

//   verify_error_text(){
        
//    cy.xpath(this.pss_error_text).should('have.text', 'Password must contain at least one uppercase letter, one lowercase letter, one number, one special character and no spaces');

// }
   
//    verifyLogin(){

//      cy.xpath(this.welcome_back).should('have.text', 'Welcome Back!');
//      cy.xpath(this.writesea_dashboard).should('have.text', 'WriteSea Dashboard');
//      cy.xpath(this.profile_pic).should('be.visible');
//      cy.xpath(this.profile_link).click();
//      cy.xpath(this.logout_option).should('have.text', 'Logout');

//    }
   
   
}

export default Signup;
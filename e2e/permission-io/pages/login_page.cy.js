class login_page {

    
       email_input = "//*[@id='root']/div/div[2]/div/form/div[1]/div[1]/div/input";
    password_input = "//*[@id='root']/div/div[2]/div/form/div[1]/div[2]/div/div/input";
          show_pss = "//*[@id='root']/div/div[2]/div/form/div[1]/div[2]/div/div/span[2]";
   forgot_pss_link = "//*[@id='root']/div/div[2]/div/form/div[2]/a";
      login_button = "//*[@id='root']/div/div[2]/div/form/button";
       signup_link = "//*[@id='root']/div/div[2]/div/form/div[4]/p/a";  
       email_error = "//*[@id='root']/div/div[2]/div/form/div[1]/div[1]/p";
         pss_error = "//*[@id='root']/div/div[2]/div/form/div[1]/div[2]/div/p";
invalid_credentials_error = "//*[@id='root']/section/ol/li/div[2]/div";
 header_first_name = "//*[@id='radix-:rk:']/div/div[2]/text()[1]";
  header_last_name = "//*[@id='radix-:rk:']/div/div[2]/text()[2]";
  too_many_request_error = "//*[@id='root']/section/ol/li/div[2]/div";
  account_lockout_text = "";

    
    setEmail(email){
        
        cy.xpath(this.email_input).type(email);

    }

    setPassword(password){

        cy.xpath(this.password_input).type(password);
    }
   
   login(){

        cy.xpath(this.login_button).click();
   }
    
   
   forgot_pss(){
     
    cy.xpath(this.forgot_pss_link).click();

   }

   verify_email_error(){

     cy.xpath(this.email_error).should('have.text', '');

   }

   verify_pss_error(){

     cy.xpath(this.pss_error).should('have.text', '');

   }

   verify_login_success(){

     cy.xpath(this.header_first_name).should('have.text', 'Arslan');

     cy.xpath(this.header_last_name).should('have.text', 'Ali');

   }

   verify_login_failure(){

     cy.xpath(this.invalid_credentials_error).should('have.text', 'Invalid Credentials');

   }

  //   verify_too_many_req_error(){

  //    cy.xpath(this.too_many_request_error).should('have.text', 'Firebase: Error (auth/too-many-requests).');

  //  }
   
   verify_account_lockout(){

     cy.xpath(this.account_lockout_text).should('have.text', 'Firebase: Error (auth/too-many-requests).');

   }

}

export default login_page;
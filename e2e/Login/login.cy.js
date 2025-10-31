class Login {

    
    email_path = "#email";
    password_path = "#password";
    remember = "//*[@id='customControlInline']";
    login_path = ".mt-3";
    forgot_pss_link = "//*[@id='root']/div/div/div/div/div[1]/div[2]/div/form/div[5]/a";

 //   welcome_back = "//*[@id='layout-wrapper']/div[2]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[1]/div/div[1]/div/h5";

    welcome_back = "/html/body/div/div[2]/div[2]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[1]/div/div[1]/div/h5";

    writesea_dashboard = "//*[@id='layout-wrapper']/div[2]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[1]/div/div[1]/div/p";
    profile_pic = "//*[@id='layout-wrapper']/div[2]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[2]/div/div[1]/div/div";
    profile_link = "//*[@id='page-header-user-dropdown']";
    logout_option = "//*[@id='page-topbar']/div/div[2]/div[2]/div/a[2]/span";
    
    
    setUserName(email){
        cy.get(this.email_path).type(email);

    }

    setPassword(password){

        cy.get(this.password_path).type(password);
    }
   
   login(){

        cy.get(this.login_path).click();
   }
    
   
   remember_me(){
      cy.xpath(this.remember).click();

   }
   
   forgot_pss(){
     
    cy.xpath(this.forgot_pss_link).click();

   }
   
   verifyLogin(){

     cy.xpath(this.welcome_back).should('have.text', 'Welcome Back!');
     cy.xpath(this.writesea_dashboard).should('have.text', 'WriteSea Dashboard');
     cy.xpath(this.profile_pic).should('be.visible');
     cy.xpath(this.profile_link).click();
     cy.xpath(this.logout_option).should('have.text', 'Logout');

   }
   
   

}

export default Login;
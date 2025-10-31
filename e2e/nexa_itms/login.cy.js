class Login {

    email= "#username";
    
    password= "#password";
     
    login = "//button[@name='login']";
    
    email_error = "";

    pss_error = "";

    popup_error = "";

    
    dashboard_text = "";

    user_name = "";
    
    header_dropdown_link= ".MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.css-1r33ov2";
    
    user_name = ".MuiTypography-root.MuiTypography-body1.css-zy8j1k";
    
    account_text = "";
    
    logout_link = "//*[@id='menu-list-grow']/li[3]/font/font";

    portal_admin = "//*[@id='root']/div[1]/div[1]/div/div/div[2]";

    categories_section = "//*[@id='root']/div/div[1]/div/ul/li[3]";

    add_category = "//*[@id='root']/div/div[2]/div/div/div[1]/div[2]/div/div[2]/button[2]";

    enter_email(email_value){
        
      cy.get(this.email).type(email_value);
  
     }
  
     enter_password(pss_value){
        
      cy.get(this.password).type(pss_value);
  
     }
  

     click_login(){
        
      cy.xpath(this.login).click();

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


     cy.get(this.header_dropdown_link).click();
     cy.get(this.user_name).should('have.text', 'Daneesh Hameed');

   //  cy.xpath(this.logout_link).should('have.text', 'Logout');

   }
     
   click_portal_admin(){

    cy.xpath(this.portal_admin).click();

   }

   click_categories_section(){
  
    cy.xpath(this.categories_section).click();

   }

   click_add_category(){
  
    cy.xpath(this.add_category).click();

   }

   search_category(){

    let i;
    let cat_name;
    for(i=1; i<20; i++){

   //  https://stackoverflow.com/questions/65216932/cypress-get-an-array-of-webelements
   //  https://www.w3schools.com/jsref/jsref_includes.asp


   // tag_value = cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[3]").should('contain', asset_tag) // working

    cat_name = cy.xpath("//*[@id='root']/div/div[2]/div/div/div[2]/div/div/div/div/div[2]/div[2]/div/div/div/div["+i+"]/div[1]/div/font/font");
       
    //                    //*[@id="root"]/div/div[2]/div/div/div[2]/div/div/div/div/div[2]/div[2]/div/div/div/div[2]/div[1]/div/font/font
       if( cat_name.includes()){

    cy.xpath("//*[@id='kt_table_users']/tbody/tr["+i+"]/td[8]/a").click();
    break;
  
  }
    else continue;

    }  

}

}

export default Login;
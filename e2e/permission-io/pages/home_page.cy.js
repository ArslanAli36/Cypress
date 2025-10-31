class home_page {

    
    accept_cookies_button = "#onetrust-accept-btn-handler";
    reject_cookies_button = "#onetrust-reject-all-handler";
    manage_settings_button = "#onetrust-pc-btn-handler";
     login_link = "//*[@id='root']/div/div/div/div/div[1]/div[2]/button[1]";
    signup_link = "//*[@id='root']/div/div/div/div/div[1]/div[2]/button[2]";
    meet_the_agent_popup = "//*[@id='radix-:re:']/button";
    
   accept_cookies(accept_cookies_button){
        cy.get(this.accept_cookies_button).click();

    }

   reject_cookies(reject_cookies_button){
        cy.get(this.reject_cookies_button).click();

    }
   
   manage_the_settings(manage_settings_button){

        cy.get(this.manage_settings_button).click();
   }
    
   
   login_page(login_link){
      cy.xpath(this.login_link).click();

   }
   
   signup_page(signup_link){
     
    cy.xpath(this.signup_link).click();

   }
   
 

}

export default home_page;
require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const userActions = require('../../../support/user-actions-helpers.js')
const config = require('../config.js');


class header_component{


  check_login_status(){

    //  cy.xpath(this.user_name).should('have.text', 'My Account');
     
        cy.xpath(config.locators.header.login_button).then(($el) => {
             
          if (Cypress.soft-assert($el.text(), 'Login')){
             
            cy.log("User is not logged in");
    
              } 
              
          else {
    
            }}
        );
      }

  menu_icon(){
  
        cy.xpath(config.locators.header.menu_icon).click();
      }
  
   our_menu_link(){
  
      cy.xpath(config.locators.header.our_menu).click();
    }

    select_channel(channel) // new code added by Sir Noman
    {
      userActions.clickByXPath(config.locators.deliveryChannels[channel]);
    }
  
    kfc_cart(){
  
      cy.xpath(config.locators.header.cart_header_link).click();
    }
  
  
    profile_link(){
      
    }

    login_button(){

      cy.xpath(config.locators.header.login_button).click();
    }
  
    logout_user(){
  
      cy.xpath(config.locators.header.profile_link).click();
      cy.xpath(config.locators.header.logout_button).click();
  
    }
}

export default header_component;
require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class header_component{


  check_login_status(){

    //  cy.xpath(this.user_name).should('have.text', 'My Account');
     
        cy.xpath(config.locators.menu_page.my_account).then(($el) => {
             
          if (Cypress.soft-assert($el.text(), 'Arslan Ali')){
             
              cy.xpath(config.locators.login.my_account).click();
              cy.xpath(config.locators.logout_link).click();
    
              } 
              
          else {
    
            }}
        );
      }

  menu_link(){

    cy.xpath(config.locators.menu_page.menu).click();
  }

  stores_link(){
    cy.xpath(config.locators.menu_page.stores).click();

  }

  our_apps_link(){
    cy.xpath(config.locators.menu_page.our_apps).click();

  }

  dominos_cart(){

    cy.xpath(config.locators.cart.cart_header_link).click();
  }


  login_page_link(){
    cy.xpath(config.locators.login.my_account).click();
  }

  my_account_link(){

    cy.xpath(config.locators.my_details.header_my_account_link).click();
  }

  logout_user(){

    cy.xpath(config.locators.login.my_account).click();
    cy.xpath(config.locators.logout_link).click();

  }



}

export default header_component;

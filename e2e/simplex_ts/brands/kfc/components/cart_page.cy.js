require('cypress-xpath');
import common_cart_page from '../../common/pages/common_cart_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');

class cart_page extends common_cart_page{

  
  open_cart_page(){

    cy.xpath(config.locators.cart.cart_header_link).click();
 
   }
   
 
 confirm_order_function(){

       
 //  cy.xpath(config.locators.cart.confirm_order).click();
    
   }

  
  edit_cart(num){
      
  cy.xpath(config.locators.cart.increase_quantity).click();
  
  cy.xpath(config.locators.cart.decrease_delete_item).click();
  
  }

  special_instr(special_instr_text){

    cy.xpath(config.locators.cart.special_instr_input).type(special_instr_text);

  }

  alternate_number(num){

    cy.xpath(config.locators.cart.alt_number).type(num);
  }

  total_bill(){
  
    cy.xpath(config.locators.cart.total_bill_value).should('have.text','');

  }

  checkout_function(){
    cy.wait(7000);
    cy.xpath(config.locators.cart.checkout_link).click();
    cy.log('uptil here');
  }
}

export default cart_page;

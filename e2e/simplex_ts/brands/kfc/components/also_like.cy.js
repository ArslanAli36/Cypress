require('cypress-xpath');
require("soft-assert");
const common_login = require('../../common/pages/common_login_page.js');
const common_config = require('../../common/config.js');
const config = require('../config.js');


class also_like {
  

  add_to_cart(item_name){

  cy.xpath(config.locators.cart.other_meals_name).should('have.text', item_name);
  cy.xpath(config.locators.cart.add_to_bucket).click();

  }

// if(cy.xpath(config.locators.menu_page.food_title).contains(food_name)){
  
//     cy.xpath(config.locators.menu_page.heart_link).click();

//     }
// else {i++;}
  
// }


// cy.xpath(config.locators.cart.item_name).then(($el) => {

//   if ($el.value) {
//     cy.xpath(config.locators.cart.add).click();
//   } else {
//   // Element does not exist, do something else
//   }
//   });



}

export default also_like;

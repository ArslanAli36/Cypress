require('cypress-xpath');

const config = require('../config.js');
class track_order{

  
  track(phone_value, order_id){

    cy.xpath(config.locators.track_order.phone).type(phone_value);
    cy.xpath(config.locators.track_order.order_id).type(order_id);
    cy.xpath(config.locators.track_order.track_button).click();


  }

}

export default track_order;

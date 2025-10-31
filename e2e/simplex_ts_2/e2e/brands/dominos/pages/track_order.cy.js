require('cypress-xpath');
require("soft-assert");
import common_track_order from '../../common/pages/common_track_order.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');



class track_order extends common_track_order{


submit_review(text_value){


  // cy.xpath(config.locators.track_order.good_icon).click();
  // cy.wait(4000);
  // cy.xpath(config.locators.track_order.review_text).type(text_value);
  // cy.wait(4000);
  // cy.xpath(config.locators.track_order.review_button).click();
 
}


track_order(){

  cy.xpath(config.locators.track_order.track_button).click();

}

order_placed(){

}

order_details(){

}

}

export default track_order;

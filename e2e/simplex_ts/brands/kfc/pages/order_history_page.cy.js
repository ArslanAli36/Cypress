require('cypress-xpath');

const config = require('../config.js');

class order_history_page {


   get_order_id_and_verify_order_detail() {
  
  
      cy.xpath(config.locators.payment_method.tracking_no).then(($el) => {
  
        const tracking_id = $el.text();
  
        cy.log(tracking_id);
  
        cy.xpath(config.locators.payment_method.ok_button).click();
  
        cy.xpath(config.locators.header.user_name_prod).click();

        cy.xpath(config.locators.account_popup.order_history).click();
        cy.wait(5000);
        cy.xpath(config.locators.order_history.view_info).click();
        cy.wait(3000);
        cy.xpath(config.locators.order_history.view_info_popup_order_detail).should('have.text', tracking_id);

        cy.xpath(config.locators.order_history.order_details_close).click();
  
  
      });
    }

     get_order_id_and_verify_order_detail_mobile() {
  
  
      cy.xpath(config.locators.payment_method.tracking_no).then(($el) => {
  
        const tracking_id = $el.text();
  
        cy.log(tracking_id);
  
        cy.xpath(config.locators.payment_method.ok_button).click({force:true});

          cy.xpath(config.locators.header.menu_icon_mobile).click({force:true});
  
        cy.xpath(config.locators.header.user_name_prod).click({force:true});

        cy.xpath(config.locators.account_popup.order_history_mobile).click({force:true});
        cy.wait(5000);
        cy.xpath(config.locators.order_history.view_info).click({force:true});
        cy.wait(3000);
        cy.xpath(config.locators.order_history.view_info_popup_order_detail).should('have.text', tracking_id);

        cy.xpath(config.locators.order_history.order_details_close).click({force:true});
  
  
      });
    }
  
  


  verify_latest_order_info(order_no, date_value, price_value) {

    cy.xpath(config.locators.order_history.order_no).should('have.text', order_no);
    cy.xpath(config.locators.order_history.date).should('have.text', date_value);
    cy.xpath(config.locators.order_history.price).should('have.text', price_value);

  }


  reorder() {

    cy.xpath(config.locators.order_history.reorder).click();
  }


  order_info() {  //Edit code

    cy.xpath('//*[@id="root"]/div[4]/div[2]/div[1]/div/div/div/h5[1]');

    // cy.xpath(config.locators.order_history.order_no).should('have.text', order_no);
    // cy.xpath(config.locators.order_history.order_no).next();  // use get command 
    // cy.xpath(config.locators.order_history.order_no).next().next();  // use get command 

  }


  reorder_flexible(order_no) {  //Edit code  

    // https://www.w3schools.com/jsref/jsref_obj_json.asp
    // https://www.w3schools.com/jquery/html_val.asp
    // https://stackoverflow.com/questions/43730162/getting-object-object-how-can-i-print-each-value

    for (let i = 1; i <= 5; i++) {

      cy.xpath("//*[@id='root']/div[4]/div[2]/div[" + i + "]/div/div/div/h5[1]/text()[2]").then(($body) => {

        //  if(){

             $body.val;

        // typeof $body;

        // cy.log(typeof $body);

        // $body.values(function(){

        //   cy.log('Hi')

        // });

      //  cy.log($body.values());

        //  cy.xpath(config.locators.order_history.order_no).parent().parent().children().children().eq(0).click();

        //   }

      });}}



  view_info(order_value, channel_value, price_value) {

    cy.xpath(config.locators.order_history.view_info).click();
    cy.xpath(config.locators.order_history.order_no).should('have.text', order_value);
    cy.xpath(config.locators.order_history.order_channel).should('have.text', channel_value);
    cy.xpath(config.locators.order_history.total_price).should('have.text', price_value);
    cy.xpath(config.locators.order_history.order_popup_close).click();

  }


  give_feedback(type_value, category_value, feed_back_text) {

    cy.xpath(config.locators.order_history.feedback).click();
    cy.xpath(config.locators.order_history.type_dropdown).click();


    if (type_value == "Comments") {

      cy.xpath(config.locators.order_history.comments).click();

    }

    else if (type_value == "Suggections") {

      cy.xpath(config.locators.order_history.suggestions).click();

    }

    else if (type_value == "Questions") {

      cy.xpath(config.locators.order_history.questions).click();

    }


    cy.wait(3000);

    cy.xpath(config.locators.order_history.category_dropdown).click();

    if (category_value == "Product Quality") {

      cy.xpath(config.locators.order_history.product_quality).click();

    }

    else if (category_value == "Accuracy") {

      cy.xpath(config.locators.order_history.accuracy).click();

    }

    else if (category_value == "Late Order") {

      cy.xpath(config.locators.order_history.late_order).click();

    }

    else if (category_value == "Hospitality") {

      cy.xpath(config.locators.order_history.hospitality).click();

    }

    cy.wait(3000);

    cy.xpath(config.locators.order_history.feedback_text).type(feed_back_text);

    cy.xpath(config.locators.order_history.submit_button).click();

  }


  verify_feedback() {

    cy.xpath(config.locators.order_history.feedback_popup).should('have.text', 'Feedback form submitted successfully');

  }

}

export default order_history_page;

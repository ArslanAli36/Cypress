require('cypress-xpath');

const config = require('../config.js');
class menu_page {


  popups() {

    cy.wait(5000);
    cy.xpath(config.locators.login.not_today).click();
    cy.xpath(config.locators.login.deal_popup).click();
    //  cy.xpath(config.locators.login.count_me_in).click();

  }


  login(num) { cy.xpath(config.locators.login.login_link).click(); }

  open_menu() { cy.xpath(config.locators.menu_page.menu_icon).click(); }

  first_item_add_to_bucket() { cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click({force:true});  } // click on "Add to Bucket" button // Force true added for mobile view


  select_first_item_popup() {

    cy.xpath(config.locators.menu_page.first_item_popup).click(); // click on picture
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.second_dropdown).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.addons_option).click();
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.popup_add_to_bucket).click({force:true});  // force true added for Mobile view

  }

  delivery_tab() {   ///////////// Needs editing

    cy.wait(2000);

    cy.xpath(config.locators.channel_popup.delivery_link).click();
    cy.wait(2000);
    cy.xpath(config.locators.channel_popup.first_location).click();
    cy.wait(3000);

    cy.xpath(config.locators.channel_popup.start_order).click();
    cy.wait(2000);

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').length > 0) {  // edit locator and length

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');
        cy.wait(4000);
        cy.xpath(config.locators.channel_popup.second_location).click();
        cy.wait(2000);
        cy.xpath(config.locators.channel_popup.start_order).click();
      }

      else { cy.log('No popup error found.'); }
    });
  }


  pickup_tab() {

    cy.wait(7000);
    cy.xpath(config.locators.channel_popup.pickup_link).click();
    cy.wait(3000);
    cy.xpath(config.locators.channel_popup.store_input).type('test');
    cy.wait(2000);
    cy.xpath(config.locators.channel_popup.first_store).click();
    cy.xpath(config.locators.channel_popup.start_order).click();
    //  cy.xpath(config.locators.menu_page.store_closed_popup_message_2).should('not.have.text', 'Sorry! Store is closed at this moment');
    cy.wait(7000);
    //  cy.xpath(config.locators.menu_page.close_channel_popup).click();
    // cy.xpath(config.locators.menu_page.).should('have.text', '');

  }

   pickup_tab_prod() {

    cy.wait(3000);
    cy.xpath(config.locators.channel_popup.pickup_link).click();
    cy.wait(3000);
    cy.xpath(config.locators.channel_popup.store_input).type('kfc store'); // kfc store is test store in production env
    cy.wait(2000);
    cy.xpath(config.locators.channel_popup.first_store).click();
    cy.xpath(config.locators.channel_popup.start_order).click();
    //  cy.xpath(config.locators.menu_page.store_closed_popup_message_2).should('not.have.text', 'Sorry! Store is closed at this moment');
    cy.wait(4000);
    //  cy.xpath(config.locators.menu_page.close_channel_popup).click();
    // cy.xpath(config.locators.menu_page.).should('have.text', '');

  }

  view_bucket() { cy.xpath(config.locators.menu_page.view_bucket).click({force:true});}  // force true is added for Mobile View

  add_to_favorites(food_name) {

    //  let i=1;
    //  const food_title = "//*[@id='EverydayValue']/div["+i+"]/div/div/div/div[1]/h5";
    //  const heart_link = "//*[@id='EverydayValue']/div["+i+"]/div/div/div/div[1]/span/div/button";

    //     if(cy.xpath(food_title).contains(food_name)){

    //     cy.xpath(heart_link).click();

    //     }
    //     else {i++;}

    cy.xpath(config.locators.menu_page.explore_menu).click();
    cy.xpath(config.locators.menu_page.add_to_favorities).click();

  }


  select_food_by_name(food_name) {  // https://stackoverflow.com/questions/66132293/how-can-i-use-soft-assertion-in-cypress

    cy.xpath("//h5[contains(text(), '" + food_name + "')]").then(($el) => {
    cy.xpath("//h5[contains(text(), '" + food_name + "')]").parent().next().next().next().children().children().eq(0).click({ multiple: true, force: true });

    })
  }

  select_food_by_category_and_name(food_category, food_name) {

  }


}

export default menu_page;

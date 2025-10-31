require('cypress-xpath');

const config = require('../config.js');

class my_address_page {


  add_address(search_input, house_number, block, main_area, address_type) {

    cy.xpath(config.locators.address_page.add_address).click();
    cy.wait(12000);
    cy.xpath(config.locators.address_page.address_search).type(search_input);
    cy.wait(8000);
    cy.xpath(config.locators.address_page.first_suggestion).click();
    cy.wait(6000);
    cy.xpath(config.locators.address_page.address_1).type(house_number);
    cy.xpath(config.locators.address_page.address_2).type(block);
    cy.xpath(config.locators.address_page.address_3).type(main_area);

    if (address_type == 'Home') {
      cy.xpath(config.locators.address_page.home).click();
    }

    if (address_type == 'Office') {
      cy.xpath(config.locators.address_page.office).click();
    }

    if (address_type == 'Other') {
      cy.xpath(config.locators.address_page.other).click();
    }

    cy.wait(6000);
    
    cy.xpath(config.locators.address_page.save_address).click();

  }

  verify_add_address() {

    cy.xpath(config.locators.address_page.add_popup).should('have.text', 'Address Inserted Successfully');

  }


  delete_address(address_no) {

    cy.xpath(config.locators.address_page.delete_address[address_no]).click();  // use address no

  }

  verify_delete_address() {

    cy.xpath(config.locators.address_page.delete_popup).should('have.text', 'Address deleted succesfully');

  }


  edit_address(address_no, search_input, house_number, block, main_area) {

    cy.xpath(config.locators.address_page.edit_address[address_no]).click(); // use address no
    cy.wait(12000);
    cy.xpath(config.locators.address_page.address_search).type(search_input);
    cy.wait(8000);
    cy.xpath(config.locators.address_page.first_suggestion).click();
    cy.wait(4000);
    cy.xpath(config.locators.address_page.address_edit_1).clear();
    cy.wait(3000);
    cy.xpath(config.locators.address_page.address_edit_1).type(house_number);
    cy.xpath(config.locators.address_page.address_edit_2).clear();
    cy.wait(3000);
    cy.xpath(config.locators.address_page.address_edit_2).type(block);

    cy.xpath(config.locators.address_page.address_edit_3).clear();
    cy.wait(3000);
    cy.xpath(config.locators.address_page.address_edit_3).type(main_area);

    cy.wait(5000);
    cy.xpath(config.locators.address_page.update_address).click();

  }

  verify_edit_address() {

    cy.xpath(config.locators.address_page.edit_popup).should('have.text', 'Address Updated Successfully');

  }


  set_default(address_no) {

      cy.xpath(config.locators.address_page.make_default[address_no]).click(); // use address no

  }

  verify_default_address() {

    cy.xpath(config.locators.address_page.default_popup).should('have.text', 'Address set to default');

  }


  delivery_on_current_location_error() {

    // if( ){

    cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');
    cy.xpath(config.locators.channel_popup.second_location).click();
    cy.xpath(config.locators.channel_popup.start_order).click();
    //  }
  }




}

export default my_address_page;

require('cypress-xpath');
import Login from "../../brands/kfc/pages/login_page.cy";
import menu_page from "../../brands/kfc/pages/menu_page.cy";
import cart_page from "../../brands/kfc/pages/cart_page.cy";
import payment_method from "../../brands/kfc/pages/payment_method.cy";
import my_address_page from "../../brands/kfc/pages/my_address_page.cy.js";
import order_history_page from "../../brands/kfc/pages/order_history_page.cy.js";
import my_cards_page from "../../brands/kfc/pages/my_cards_page.cy.js";
const config = require('../../brands/kfc/config.js');
var user_json = require('../../brands/kfc/fixtures/user-config.json');


describe('', () => {

  
  it('Test Case 20: Add Product to Cart without logging in, after that login and buy the product ', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const order_p = new order_history_page();
    const base_url = config.base_url;
    cy.viewport(1200, 1000);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);

    login_p.popups();
    cy.xpath(config.locators.header.menu_icon).click();
    cy.wait(4000);
    cy.xpath(config.locators.header.explore_menu).click();

    cy.wait(4000);

    menu_p.first_item_add_to_bucket();

    cy.xpath(config.locators.channel_popup.delivery_link).click();
    cy.wait(8000);
    cy.xpath(config.locators.channel_popup.address_search).type('Rhc Jamke Cheema Daska');
    cy.wait(6000);
    cy.xpath(config.locators.channel_popup.first_suggestion).click();
    cy.wait(6000);

    cy.xpath(config.locators.channel_popup.confirm_location).click();


    cy.xpath(config.locators.channel_popup.address_1).type('Test');
    cy.xpath(config.locators.channel_popup.address_2).type('Address');
    cy.xpath(config.locators.channel_popup.address_3).type('Daska');

    cy.xpath(config.locators.channel_popup.start_order).click({ force: true });

    menu_p.view_bucket();
    cy.wait(7000);
    cart_p.checkout_function(); //

    cy.xpath(config.locators.late_login.phone_input).type(user_json.login.phone);


    cy.xpath(config.locators.late_login.send_otp).click(); // send otp

    login_p.check_otp_error_1();  // new function

    login_p.add_otp(user_json.login.otp_value); //
    cy.wait(7000);

    cy.xpath(config.locators.payment_method.select_payment_mode).click();
    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(4000);
    pay_method.verify_payment_success();


  });


   it( ' Test case 21: Use invalid mobile number and wrong OTP', () => {


      const login_p = new Login();

      const base_url = config.base_url;
      cy.viewport(1200, 1000);
      cy.visit(base_url, { timeout: config.timeout });

      cy.wait(6000);

      login_p.popups();
      cy.xpath(config.locators.header.login_button).click();
      cy.wait(3000);
      cy.xpath(config.locators.login.phone).type('123456');
      cy.wait(3000);
      cy.xpath('//*[@id="outlined-number-helper-text"]').should('have.text', 'Number must be valid 10 digit');
      cy.xpath(config.locators.login.login_button).should('be.disabled');

      cy.xpath(config.locators.login.phone).clear();
      cy.xpath(config.locators.login.phone).type(user_json.login.phone);
      cy.wait(4000);
      cy.xpath(config.locators.login.login_button).click();
      cy.wait(12000);
      cy.xpath(config.locators.login.otp_value_1).type('1');  // OTP checks
      cy.xpath(config.locators.login.otp_value_2).type('2');
      cy.xpath(config.locators.login.otp_value_3).type('3');
      cy.xpath(config.locators.login.otp_value_4).type('4');
      cy.wait(3000);
      cy.xpath(config.locators.login.otp_error).should('have.text', 'OTP is not correct');
      cy.wait(5000);


    });



    // it('Test Case 1: Login and Buy item with default settings, i.e. Happy Journey', () => {


    //   // Test Case 1: Login and Buy item with default settings, i.e. Happy Journey

    //   const login_p = new Login();
    //   const menu_p = new menu_page();
    //   const cart_p = new cart_page();
    //   const pay_method = new payment_method();

    //   cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    //   cy.viewport(1200, 1000);
    //   cy.wait(2000);
    //   menu_p.first_item_add_to_bucket();
    //   cy.wait(3000);
    //   menu_p.delivery_tab();
    //   cy.wait(3000);
    //   menu_p.view_bucket();
    //   cy.wait(4000);
    //   cart_p.checkout_function();
    //   cy.wait(4000);
    //   cy.xpath(config.locators.payment_method.select_payment_mode).click();
    //   cy.wait(4000);
    //   pay_method.select_payment_mode('Cash');
    //   cy.wait(3000);
    //   pay_method.verify_payment_success();

    // });


    // it('Test Case 2: Buy product through Product popup window (with "Choose an option" and "Add ons" dropdown lists) ', () => {  // Cart does not match with order total


    //   // Test Case 2: Buy product through Product popup window (with "Choose an option" and "Add ons" dropdown lists)

    //   const login_p = new Login();
    //   const menu_p = new menu_page();
    //   const cart_p = new cart_page();
    //   const pay_method = new payment_method();
    //   const order_p = new order_history_page();

    //   cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    //   cy.viewport(1200, 1000);
    //   cy.wait(2000);
    //   menu_p.select_first_item_popup();
    //   cy.wait(4000);
    //   menu_p.delivery_tab();
    //   cy.wait(4000);
    //   menu_p.view_bucket();
    //   cy.wait(4000);
    //   cart_p.checkout_function();
    //   cy.wait(4000);
    //   cy.xpath(config.locators.payment_method.select_payment_mode).click();
    //   cy.wait(4000);
    //   pay_method.select_payment_mode('Cash');
    //   cy.wait(6000);
    //   pay_method.verify_payment_success();

    // });


    // it('Test Case 3: Login and Buy item with Pickup option', () => {

    //   // Test Case 3: Login and Buy item with Pickup option
    //   const login_p = new Login();
    //   const menu_p = new menu_page();
    //   const cart_p = new cart_page();
    //   const pay_method = new payment_method();

    //   cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    //   cy.viewport(1200, 1000);
    //   cy.wait(3000);
    //   menu_p.first_item_add_to_bucket();
    //   cy.wait(3000);
    //   menu_p.pickup_tab();
    //   cy.wait(3000);
    //   menu_p.view_bucket();
    //   cy.wait(4000);
    //   cart_p.checkout_function();
    //   cy.wait(4000);
    //   cy.xpath(config.locators.payment_method.select_payment_mode).click();
    //   cy.wait(4000);
    //   pay_method.select_payment_mode_pickup('Jazz Cash');

    //   cy.wait(6000);
    //   pay_method.verify_payment_success_pickup();

    // });


  });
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
require('../../../support/commands.js');

describe('KFC Staging Env. Test Cases', () => {


  beforeEach(() => {

    cy.login_staging();  // Executes once before all tests

  });


  it.only('Test Case 1: Login and Buy item with default settings, i.e. Happy Journey', () => {

    // KFC test cases: For Description, Expected and Actual results, 
    // see excel sheet: https://docs.google.com/spreadsheets/d/1qWcVybjpvgZyASry9ltZ2tLrDgFFniPG4pAqgctgM1E/edit?gid=1931412328#gid=1931412328'

    // Test Case 1: Login and Buy item with default settings, i.e. Happy Journey

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.viewport(1200, 1000);

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    cy.viewport(1200, 1000);
    cy.wait(2000);
    menu_p.first_item_add_to_bucket();
    cy.wait(3000);
   
    menu_p.delivery_tab();
    
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(4000);
    cart_p.checkout_function();
    cy.wait(4000);
    cy.xpath(config.locators.payment_method.select_payment_mode).click();
    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(3000);
    pay_method.verify_payment_success();

  });


  it('Test Case 2: Buy product through Product popup window (with "Choose an option" and "Add ons" dropdown lists) ', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const order_p = new order_history_page();


    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    cy.viewport(1200, 1000);
    cy.wait(6000);

    menu_p.select_first_item_popup();
    cy.wait(4000);
    menu_p.delivery_tab();
    cy.wait(4000);
    menu_p.view_bucket();
    cy.wait(4000);
    cart_p.checkout_function();
    cy.wait(4000);
    cy.xpath(config.locators.payment_method.select_payment_mode).click();
    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(6000);
    pay_method.verify_payment_success();

  });


  it('Test Case 3: Login and Buy item with Pickup option', () => {

    // Test Case 3: Login and Buy item with Pickup option
    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    cy.viewport(1200, 1000);

    cy.wait(6000);
    menu_p.first_item_add_to_bucket();
    cy.wait(3000);
    menu_p.pickup_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(4000);
    cart_p.checkout_function();
    cy.wait(4000);
    cy.xpath(config.locators.payment_method.select_payment_mode).click();
    cy.wait(4000);
    pay_method.select_payment_mode_pickup('Jazz Cash');
    cy.wait(15000);
    pay_method.verify_jazz_cash_success();

  });



  it.skip('Test Case 4: Test Online Payment method', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');
    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);

    menu_p.view_bucket();
    cy.wait(6000);
    cy.xpath(config.locators.cart.checkout_link).click();
    cy.xpath(config.locators.payment_method.select_payment_mode).click();

    pay_method.select_payment_mode('Online');  // it is taking url to another website, which is causing origin issue

    cy.wait(5000);

    pay_method.verify_payment_success();  // https://testsecureacceptance.cybersource.com/silent/pay

    cy.url().should('have.text', 'https://testsecureacceptance.cybersource.com/silent/pay');


  });


  it('Test Case 5: Test Jazz Cash Payment method', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();
    const base_url = config.base_url;

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);


    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);

    menu_p.view_bucket();

    cy.wait(3000);

    cy.xpath(config.locators.cart.checkout_link).click();

    cy.xpath(config.locators.payment_method.select_payment_mode).click();

    pay_method.select_payment_mode('Jazz Cash');
    cy.wait(5000);

    pay_method.verify_jazz_cash_success();


  });


  it('Test Case 6: Test Card on Delivery Payment method', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();
    const base_url = config.base_url;

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(5000);

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();

    cy.wait(3000);

    menu_p.delivery_tab();

    cy.wait(3000);

    menu_p.view_bucket();

    cy.wait(3000);

    cy.xpath(config.locators.cart.checkout_link).click();

    cy.xpath(config.locators.payment_method.select_payment_mode).click();

    pay_method.select_payment_mode('Card');

    cy.wait(5000);

    pay_method.verify_payment_success();


  });


  it('Test case 7: Verify that reorder functionality is working fine', () => {

    // Test case 11: Verify that reorder functionality is working fine 

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const order_p = new order_history_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(6000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 ');

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);

    cy.xpath(config.locators.cart.checkout_link).click();

    cy.xpath(config.locators.cart.select_payment_mode).click();

    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(5000);

    pay_method.verify_payment_success();

    cy.wait(5000);

    cy.xpath(config.locators.header.user_name).click();  // error coming

    cy.xpath(config.locators.account_popup.order_history).click();

    cy.wait(15000);

    order_p.reorder();

    cy.wait(4000);

    cy.xpath(config.locators.order_history.reorder_popup).should('have.text', 'Your order added to cart');

    cy.wait(8000);
    cart_p.open_cart_page();
    cy.wait(4000);
    cart_p.checkout_function();
    cy.wait(4000);
    cy.xpath(config.locators.cart.select_payment_mode).click();
    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(5000);
    pay_method.verify_payment_success();

  });


  it(' Test case 8: Verify that feedback popup window is showing accurate data and feedback functionality is working fine', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const order_p = new order_history_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(6000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 ');

    cy.wait(3000);

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);

    cy.xpath(config.locators.cart.checkout_link).click();

    cy.xpath(config.locators.cart.select_payment_mode).click();

    cy.wait(4000);
    pay_method.select_payment_mode('Cash');
    cy.wait(5000);

    pay_method.verify_payment_success();

    cy.wait(5000);

    cy.xpath(config.locators.header.user_name).click();  // error coming
    cy.xpath(config.locators.account_popup.order_history).click();
    cy.wait(6000);
    order_p.give_feedback('Comments', 'Product Quality', 'QA Feedback');
    cy.wait(2000);
    order_p.verify_feedback();

  });


  it('Test Case 9: Verify that item can be added and removed from cart', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 ');

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);

    cy.xpath(config.locators.cart.increase_quantity).click(); //increase item
    cy.xpath(config.locators.cart.quantity_value).should('have.text', ' 2'); // item quantity
    cy.wait(4000);
    cy.xpath(config.locators.cart.total_bill_value).should('have.text', 'Rs 630');
    cy.wait(3000);

    cy.xpath(config.locators.cart.decrease_delete_item).click(); //minus/delete item
    cy.xpath(config.locators.cart.quantity_value).should('have.text', ' 1');
    cy.wait(3000);

    cy.xpath(config.locators.cart.checkout_link).click();

    cy.xpath(config.locators.payment_method.select_payment_mode).click();

    cy.xpath(config.locators.payment_method.cash_payment).click();

    cy.xpath(config.locators.payment_method.are_you_sure_yes).click();

    cy.xpath(config.locators.payment_method.make_payment).click();

    cy.wait(8000);

    cy.xpath(config.locators.payment_method.ok_button).click();
    cy.wait(6000);

  });


  it('Test Case 10: Verify that add-on price is added in total', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 ');

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click(); // Krunch Burger Rs 290
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);

    cart_p.also_like(); // Mountain Dew regular Rs 140

    cy.wait(4000);

    cy.xpath(config.locators.cart.total_bill_value).should('have.text', 'Rs 480'); // Add price

  });


  it('Test Case 11: Verify delivery fee and GST amount ', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 '); // Krunch Burger

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);

    cy.xpath(config.locators.cart.delivery_fee).should('have.text', 'Rs 50'); // Delivery fee Rs 50

    cy.xpath(config.locators.cart.GST).should('have.text', 'Rs  38'); // 15% GST Rs 38

  });



  it('Test Case 12: Test invalid and valid voucher code, ', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(5000);

    cy.xpath(config.locators.menu_page.first_item_price).should('have.text', 'Rs 290 ');

    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(3000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(6000);
    cart_p.apply_voucher('12345');

    cart_p.verify_invalid_voucher();

    cy.wait(15000);

    cart_p.apply_voucher('store70per');

    cart_p.verify_valid_voucher();

    cy.xpath(config.locators.cart.total_bill_with_discount).should('have.text', 'Rs 290');

  });


  it('Test case 13: Verify that checks are applied on Profile input fields', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(5000);

    cy.xpath(config.locators.edit_profile.profile_link).click();

    cy.xpath(config.locators.edit_profile.edit_link).click();
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.my_details).scrollIntoView();

    cy.xpath(config.locators.edit_profile.profile_pic).selectFile('C:/Users/asa10076/Downloads/Cypress/cypress/fixtures/7.jpg', { force: true });
    //   cy.xpath(config.locators.edit_profile.profile_pic).selectFile('C:/Users/asa10076/Downloads/Cypress/cypress/fixtures/test cases.xlsx', {force:true});
    //   cy.xpath(config.locators.edit_profile.profile_pic_error).should('not.have.text', 'Image Upload Successfully');
    cy.xpath(config.locators.edit_profile.profile_pic_error).should('have.text', 'Image size too large. Upload image less then 500kb');

    cy.wait(5000);
    cy.xpath(config.locators.edit_profile.first_name).clear();
    cy.xpath(config.locators.edit_profile.first_name).type('12345!@#$%^&');
    cy.xpath(config.locators.edit_profile.first_name_error).should('have.text', 'Invalid Name');

    cy.wait(5000);
    cy.xpath(config.locators.edit_profile.last_name).clear();
    cy.xpath(config.locators.edit_profile.last_name).type('12345!@#$%^&');
    cy.xpath(config.locators.edit_profile.last_name_error).should('have.text', 'Invalid Name');


    cy.wait(5000);
    cy.xpath(config.locators.edit_profile.email_address).clear();
    cy.xpath(config.locators.edit_profile.email_address).type('sample@gmail');
    cy.xpath(config.locators.edit_profile.invalid_email_error).should('have.text', 'Invalid email format');

    cy.wait(4000);
    cy.xpath(config.locators.edit_profile.email_address).clear();
    cy.xpath(config.locators.edit_profile.email_address).type('sample.com');
    cy.xpath(config.locators.edit_profile.invalid_email_error).should('have.text', 'Invalid email format');

    cy.wait(4000);
    cy.xpath(config.locators.edit_profile.email_address).clear();
    cy.xpath(config.locators.edit_profile.email_address).type('sample@.com');
    cy.xpath(config.locators.edit_profile.invalid_email_error).should('have.text', 'Invalid email format');
    cy.wait(4000);
    cy.xpath(config.locators.edit_profile.save_button).should('be.disabled');

    cy.wait(4000);
    cy.xpath(config.locators.edit_profile.phone_number).scrollIntoView();
    cy.xpath(config.locators.edit_profile.phone_number).clear();
    cy.xpath(config.locators.edit_profile.phone_number).type('111122');
    cy.xpath(config.locators.edit_profile.phone_error).should('have.text', 'Phone Number must be in proper format');
    cy.wait(4000);

    cy.xpath(config.locators.edit_profile.date_of_birth).clear();
    cy.wait(3000);

    //   cy.xpath(config.locators.edit_profile.date_of_birth).type('2025-04-21');
    //   cy.xpath(config.locators.edit_profile.date_of_birth).type('1915-04-21');

    cy.xpath(config.locators.edit_profile.date_of_birth).type('2026-04-21');
    cy.xpath(config.locators.edit_profile.invalid_dob_error).should('have.text', 'Invalid Date range');
    cy.wait(4000);
    cy.xpath(config.locators.edit_profile.save_button).should('be.disabled');
    cy.wait(4000);

  });


  it('Test Cases 14: Add, Edit, Delete and Set Default delivery address', () => {


    const login_p = new Login();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(6000);

    cy.xpath(config.locators.header.profile_link).click();

    cy.xpath(config.locators.account_popup.my_address).click();

    cy.wait(6000);

    my_address.add_address('Rhc jamke cheema daska', 'Test House', 'Test Block', 'Test Main Area', 'Other');

 //   my_address.add_address('Rhc jamke cheema daska', 'Imran', 'Khan', 'Area', 'Other');

    cy.wait(3000);
    my_address.verify_add_address();
    cy.wait(4000);

    my_address.edit_address('4', 'Rhc jamke cheema daska', 'Edited House No', 'Edited Block No', 'Edited Main Area'); // keep variable value less by 1 number, it is index

  //  my_address.edit_address('4', 'Rhc jamke cheema daska', 'Mian', 'Nawaz', 'Area'); // keep variable value less by 1 number, it is index

    cy.wait(2000);
    my_address.verify_edit_address();

    cy.wait(4000);
    my_address.delete_address('4'); // keep variable value less by 1 number, it is index
    // cy.wait(2000);
    my_address.verify_delete_address();

    cy.wait(4000);

    //  my_address.set_default('2');
    //  cy.wait(2000);
    //  my_address.verify_default_address();

  });


  it('Test Case 15: Add to favorites', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.menu_page.first_item_name).next().children().children().click({ force: true });

    //   cy.xpath(config.locators.menu_page.second_item_name).next().children().children().click({ force: true });
    cy.xpath(config.locators.menu_page.favorites_added_popup).should('have.text', 'Added to favourite items');
    cy.wait(5000);
    cy.xpath(config.locators.account_popup.profile_link).click();
    cy.wait(4000);
    cy.xpath(config.locators.account_popup.my_favorites).click();
    cy.wait(4000);
    cy.xpath(config.locators.favorites_page.first_item_name).should('have.text', 'Krunch Burger');
    //    cy.xpath(config.locators.favorites_page.first_item_name).should('have.text', 'Zingeratha');

    cy.wait(4000);
    cy.xpath(config.locators.favorites_page.remove_first_item).click();
    //       cy.xpath(config.locators.favorites_page.remove_first_item).click();

    cy.xpath(config.locators.favorites_page.favorites_removed_popup).should('have.text', 'Favourite item removed successfully');


  });



  it(' Test Case 16: Track id check', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    menu_p.first_item_add_to_bucket();

    menu_p.delivery_tab();

    cy.wait(4000);
    menu_p.view_bucket();
    cy.wait(4000);
    cart_p.checkout_function();
    cy.wait(4000);
    cy.xpath(config.locators.payment_method.select_payment_mode).click();
    pay_method.select_payment_mode('Cash');
    cy.wait(6000);
    pay_method.verify_payment_success();
    cy.wait(3000);
    //  cy.xpath(config.locators.header.track_order).click();
    cy.xpath(config.locators.track_order.order_id).clear();
    cy.wait(3000);
    cy.xpath(config.locators.track_order.order_id).type('123456');
    cy.wait(3000);
    cy.xpath(config.locators.track_order.track_button).click();
    cy.xpath(config.locators.track_order.order_id_error).should('have.text', 'Sorry, the order could not be found. Please contact us if you are having difficulty finding your order details.');

  });



  it.only('Test Case 17: Verify Donation amount ', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_card = new my_cards_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);
    cy.xpath(config.locators.menu_page.first_item_add_to_bucket).click();
    cy.wait(2000);
    menu_p.delivery_tab();
    cy.wait(3000);
    menu_p.view_bucket();
    cy.wait(4000);
    cy.xpath(config.locators.cart.donate_now_1).click();
    cy.wait(3000);
    cy.xpath(config.locators.cart.your_order_donation).should('have.text', 'Rs  20');
    cy.xpath(config.locators.cart.total_bill_with_donation).should('have.text', 'Rs 360');

  });


   it('Test Case 18: Purchase an item with new Delivery Address', () => {


    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_address = new my_address_page();

    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);

    cy.wait(4000);

    menu_p.first_item_add_to_bucket();

    cy.xpath(config.locators.channel_popup.delivery_link).click();
    cy.wait(8000);
    cy.xpath(config.locators.channel_popup.add_address).click();
    cy.wait(4000);
    cy.xpath(config.locators.channel_popup.address_search).type('Rhc jamke cheema daska');
    cy.wait(8000);
    cy.xpath(config.locators.channel_popup.first_suggestion).click();
    cy.wait(4000);
    cy.xpath(config.locators.channel_popup.confirm_location).click();

    // cy.xpath(config.locators.channel_popup.address_1).type('Imran Khan');
    // cy.xpath(config.locators.channel_popup.address_2).type('Imran Khan');
    // cy.xpath(config.locators.channel_popup.address_3).type('Imran Khan');


    cy.xpath(config.locators.channel_popup.address_1).type('Test');
    cy.xpath(config.locators.channel_popup.address_2).type('Address');
    cy.xpath(config.locators.channel_popup.address_3).type('Daska');

    // cy.xpath(config.locators.channel_popup.save_address).click(); //save address


    cy.xpath(config.locators.channel_popup.start_order).click(); // start your order  // apply check here

    // cy.get('body').then(($body) => {

    //   if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').length > 0) {

    //     cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'We do not deliver on your current location. Please select different location for delivery or go for pick up. You can also just browse the menu.');

    //   }

    //   else {

        menu_p.view_bucket();
        cy.wait(4000);
        cart_p.checkout_function();
        cy.wait(4000);
        cy.xpath(config.locators.payment_method.select_payment_mode).click();
        cy.wait(4000);
        pay_method.select_payment_mode('Cash');
        cy.wait(3000);
        pay_method.verify_payment_success();

//    }
 //   });

      // cy.xpath(config.locators.header.user_name).click();

      // cy.xpath(config.locators.account_popup.my_address).click();

      // my_address.delete_address();


  });



  it('Test Case 19: Fill and Submit Careers form on Careers Page ', () => {


    cy.visit('https://kfc-web-revamp-009.simplexts.com.au/menu');

    cy.viewport(1200, 1000);
    cy.wait(4000);
    cy.xpath(config.locators.header.menu_icon).click();
    cy.wait(4000);
    cy.xpath(config.locators.header.careers_link).click();
    cy.wait(4000);
    cy.xpath(config.locators.career_page.full_name).type('Test Name');
    cy.xpath(config.locators.career_page.date_birth).type('1988-02-07');
    cy.xpath(config.locators.career_page.country_birth).type('Pakistan');
    cy.xpath(config.locators.career_page.city_birth).type('Lahore');
    cy.xpath(config.locators.career_page.cnic).type('3520290786751');
    cy.xpath(config.locators.career_page.cnic_expiry).type('2031-02-07');
    cy.xpath(config.locators.career_page.martial_status_dropdown).click();
    cy.wait(2000);
    cy.xpath(config.locators.career_page.martial_status).click();
    cy.xpath(config.locators.career_page.gender_dropdown).click();
    cy.wait(2000);
    cy.xpath(config.locators.career_page.male_value).click();
    cy.xpath(config.locators.career_page.religion).type('Islam');
    cy.xpath(config.locators.career_page.disability).type('Nill');
    cy.xpath(config.locators.career_page.address_no).type('3334341835');
    cy.xpath(config.locators.career_page.address).type('tech society');
    cy.xpath(config.locators.career_page.country).type('Pakistan');
    cy.xpath(config.locators.career_page.state).type('Punjab');
    cy.xpath(config.locators.career_page.city).type('Lahore');
    cy.xpath(config.locators.career_page.referred).type('Simplex');
    cy.xpath(config.locators.career_page.city_apply).type('Lahore');
    cy.xpath(config.locators.career_page.position).type('Chef');
    cy.xpath(config.locators.career_page.shift_type).type('Day');
    cy.xpath(config.locators.career_page.type_emp).type('Permanent');
    cy.xpath(config.locators.career_page.degree).type('B.Com');
    cy.xpath(config.locators.career_page.major).type('Finance');
    cy.xpath(config.locators.career_page.year).type('2024');
    cy.xpath(config.locators.career_page.place).type('Lahore');
    cy.xpath(config.locators.career_page.exp_years).type('3');
    cy.xpath(config.locators.career_page.recent_position).type('Chef');
    cy.xpath(config.locators.career_page.recent_company).type('Dominos');
    cy.xpath(config.locators.career_page.agreement).click();
    cy.xpath(config.locators.career_page.apply).click();
    cy.wait(2000);
    //  cy.xpath(config.locators.career_page.success_popup).should('have.text', 'Submitted Successfull');
    cy.xpath(config.locators.career_page.success_popup).should('have.text', 'Careers application already submitted');

  });



  // it('Test case: Reorder a Product with Given Order number', () => {

  // Test case: Reorder a Product with Given Order number

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const order_p = new order_history_page();
  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.login_button).click();
  //   login_p.login(user_json.login.phone);
  //   login_p.add_otp(user_json.login.otp_value);
  //   cy.wait(9000);
  //   cy.xpath(config.locators.header.profile_link).click();
  //   cy.xpath(config.locators.account_popup.order_history).click();
  //   cy.wait(4000);
  //   order_p.reorder_flexible('3550');
  //   // order_p.order_info();

  // });



  //  it('Test Case 38: Verify delay restriction on OTP Resend request, both positive and negative case', () => {

  // Test Case 38: Verify delay restriction on OTP Resend request, both positive and negative case

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.login_button).click();
  //   login_p.login(user_json.login.phone);
  //   login_p.add_otp(user_json.login.otp_value);

  //   cy.wait(15000);
  //   login_p.logout_user();
  //   cy.xpath(config.locators.login.phone).type('3144209707');

  //   cy.wait(90000);
  //   cy.xpath(config.locators.login.login_button).click();

  //   cy.xpath(config.locators.login.otp_sent).should('have.text', 'OTP sent successfully')

  //   // Test Case 42-N: Verify delay restriction on otp request resend- negative case

  //   login_p.add_otp(user_json.login.otp_value);

  //   cy.wait(8000);
  //   login_p.logout_user();
  //   cy.xpath(config.locators.login.phone).type('3144209707');

  //   cy.wait(78000);
  //   cy.xpath(config.locators.login.login_button).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.login.otp_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');

  // });



  // it('Test Case 39: Expired OTP test case, which means Enter OTP number after sometime when it expires', () => {

  // Test Case 39: Expired OTP test case, which means Enter OTP number after sometime when it expires

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   login_p.popups();

  //   cy.xpath(config.locators.header.login_button).click();

  //   cy.wait(15000);

  //   // Add mobile number here manually

  //   cy.xpath(config.locators.login.login_button).click();

  //   cy.wait(100000);

  //   // Add OTP sent to your mobile number here manually after 1.5 min wait

  //   cy.wait(12000);

  //   cy.xpath(config.locators.login.otp_expired).should('have.text', 'OTP is expired, kindly generate OTP again');

  // });


})
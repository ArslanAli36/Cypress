require('cypress-xpath');
import Login from "../../brands/dominos/pages/login_page.cy";
import menu_page from "../../brands/dominos/pages/menu_page.cy";
import cart_page from "../../brands/dominos/pages/cart_page.cy";
import payment_method from "../../brands/dominos/pages/payment_method.cy";
import track_order from "../../brands/dominos/pages/track_order.cy";
import also_like from "../../brands/dominos/components/also_like.cy";
import add_voucher from "../../brands/dominos/components/add_voucher.cy";
import my_account_page from "../../brands/dominos/pages/my_account_page.cy.js";

import 'cypress-iframe';
const config = require('../../brands/dominos/config.js');
var user_json = require('../../brands/dominos/fixtures/user-config.json');

describe('Dominos test cases', () => {


  it('Test Case : Simple purchase flow with cash', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);


  });

  it('Test Case : Add item to favourites and then remove it', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);

    cy.xpath(config.locators.header.menu).click();
    cy.wait(8000);
    cy.xpath(config.locators.menu_page.heart_link).click();
    cy.xpath(config.locators.menu_page.added_to_fav).should('have.text', 'Added to favourite items');
    cy.xpath(config.locators.header.header_name_link_1).click();
    cy.wait(3000);
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.wait(3000);
    cy.xpath(config.locators.my_favorites.my_favorites_tab).click();
    cy.wait(3000);
    cy.xpath(config.locators.my_favorites.red_heart_1).click();

    cy.xpath(config.locators.my_favorites.fav_item_removed).should('have.text', 'Favourite item removed successfully');


  });

  it('Test Case : Add, Edit, Delete and set default address', () => {  // Done

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);

    cy.xpath(config.locators.my_address.my_address_tab).click();

    cy.wait(4000);

    cy.xpath(config.locators.my_address.add_new_address).click();

    my_account.add_new_address('test search', 'test home', 'test street', 'test details', 'Other');

    cy.xpath(config.locators.my_address.edit_address).click();

        cy.wait(4000);

    my_account.edit_address('Edited search', 'Edited home', 'Edited street', 'Edited details', 'Other');

    cy.wait(4000);

     cy.xpath(config.locators.my_address.delete_address).click();

    my_account.delete_address('Edited search', 'Edited home', 'Edited street', 'Edited details', 'Other');


  });


  it('Test Case : Valid and Invalid voucher code', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);

    menu_p.add_to_cart();
    menu_p.order_popup();
    menu_p.pickup_tab('Lahore', 'Dominos Test Store');
    cy.wait(7000);

    cart_p.open_cart_page();
    cart_p.voucher_code('123456');
    cy.xpath(config.locators.cart.voucher_code_error).should('have.text', 'Invalid voucher code. Please enter the correct code to avail the discount')


  });

  it('Test Case : Login and profile checks', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);

    cy.xpath(config.locators.header.header_name_link_1).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_details.profile_pic).selectFile('C:/Users/asa10076/Downloads/Cypress/cypress/fixtures/7.jpg', { force: true });
    // // cy.xpath(config.locators.my_details.profile_pic).selectFile('C:/Users/asa10076/Downloads/Cypress/cypress/fixtures/test cases.xlsx', {force:true});
    // // cy.xpath(config.locators.my_details.profile_pic_error).should('not.have.text', 'Image Upload Successfully');
    cy.xpath(config.locators.my_details.profile_pic_error).should('have.text', 'Image size too large. Upload image less then 1mb');
    cy.wait(6000);

    cy.wait(4000);

    cy.wait(5000);
    cy.xpath(config.locators.my_details.email_address).clear();
    cy.xpath(config.locators.my_details.email_address).type('sample@gmail');
    cy.xpath(config.locators.my_details.email_error).should('have.text', 'Invalid Email');

    cy.wait(4000);
    cy.xpath(config.locators.my_details.email_address).clear();
    cy.xpath(config.locators.my_details.email_address).type('sample.com');
    cy.xpath(config.locators.my_details.email_error).should('have.text', 'Invalid Email');

    cy.wait(4000);
    cy.xpath(config.locators.my_details.email_address).clear();
    cy.xpath(config.locators.my_details.email_address).type('sample@.com');
    cy.xpath(config.locators.my_details.email_error).should('have.text', 'Invalid Email');
    cy.wait(4000);
    cy.xpath(config.locators.my_details.save_changes).should('be.disabled');
    cy.wait(4000);



  });


  it('Test Case : Pickup flow with cash', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);


  });

  it('Test Case : Verify addition in current orders', () => {

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.phone).type('3334341835');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);

    cy.wait(6000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();

    my_account.verify_current_order('13 May', ' 2730 ');

    cy.xpath(config.locators.my_order.past_orders).click();
    //  cy.xpath(config.locators.my_order.past_order_1_no).should('have.text', 'Order #2560');

    cy.xpath(config.locators.my_order.order_placed_link_1).click();
    cy.wait(3000);
    cy.xpath(config.locators.my_order.order_1_info).should('have.text', 'PKR 2727');
    cy.wait(3000);
    cy.xpath(config.locators.my_order.your_order_popup_close).click();
    cy.wait(3000);

  });



  it('Test Case : Add/remove from cart, Donation price and GST calculations', () => {  // Done

    cy.viewport(1200, 1000);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(3000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();

    cy.wait(3000);
    cy.xpath(config.locators.login.phone).type('3334341835');
    cy.xpath(config.locators.login.send_otp).click();
    cy.wait(15000);
    cy.xpath(config.locators.menu_page.menu_popup).click();
    cy.wait(4000);
    cy.xpath(config.locators.header.menu).click();
    cy.wait(12000);
    cart_p.increase_quantity();
    cart_p.also_like();
    cart_p.verify_total_price();
    cart_p.confirm_order();
    pay_method.select_payment_method('Cash');

  });


  it('Test Case 30: Purchase item without logging in', () => {   // Done

    const login_p = new Login();
    const menu_p = new menu_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();
    const base_url = config.base_url;

    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(4000);
    login_p.popups();
    cy.xpath(config.locators.header.menu).click();
    cy.wait(8000);
    cy.xpath(config.locators.menu_page.pop_up_window).click();
    cy.xpath(config.locators.menu_page.add_to_cart).click();
    cy.wait(4000);
    menu_p.order_popup_without_login();
    menu_p.pickup_tab('Lahore', 'Dominos Test Store');
    cy.wait(3000);
    cy.xpath(config.locators.header.cart_link_without_login).click();
    cy.xpath(config.locators.cart.confirm_order).click();
    cy.xpath(config.locators.login.phone).type('3334341835');
    cy.wait(3000);
    cy.xpath(config.locators.login.send_otp).click();
    cy.wait(15000);
    cy.xpath(config.locators.cart.confirm_order).click();
    pay_method.select_payment_method('Cash');
    cy.wait(6000);


  });


  it('Test Case: Purchase item with new address', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(4000);
    menu_p.add_to_cart();
    cy.wait(6000);
    menu_p.order_popup();

    menu_p.delivery_tab_new_address('7-A tech society', 'test home', 'test street', 'test sector');
    cy.wait(4000);
    cart_p.open_cart_page();
    cart_p.confirm_order();


  });


  it('Test Case: Purchase item with jazz cash payment', () => {  // done

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(4000);
    menu_p.add_to_cart();
    cy.wait(6000);
    menu_p.order_popup();
    cart_p.open_cart_page();
    cart_p.confirm_order();
    cy.wait(6000);
    pay_method.jazz_as_fouth_option();
    cy.wait(3000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();

    my_account.verify_current_order('13 May', ' 2726 ');


  });


  it('Test Case: Purchase item with Credit card', () => {  // done

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(4000);
    menu_p.add_to_cart();
    cy.wait(6000);
    menu_p.order_popup();
    cart_p.open_cart_page();
    cart_p.confirm_order();

    cy.wait(6000);

    cy.xpath(config.locators.payment_method.credit_card_label).click();
    cy.wait(6000);

    cy.iframe('#iframe12345').then(($iframe) => {

      cy.wrap($iframe).find('#creditCard').type('5123450000000008');
      cy.wait(4000);
      cy.wrap($iframe).find('#exp').type('10/26');
      cy.wait(4000);
      cy.wrap($iframe).find('#cvc').type('100');

    });

    cy.wait(4000);
    cy.xpath(config.locators.payment_method.credit_place_order).click();
    cy.wait(7000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();
    my_account.verify_current_order('08 May', ' 2726 ');

  });





  // it('Test Case: Resend OTP twice ', () => {  // In Progress

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   login_p.popups();

  //   cy.xpath(config.locators.header.my_account).click();

  //   login_p.login(user_json.login.phone);

  //   cy.wait(90000);

  //   cy.xpath(config.locators.login.otp_resend).click();

  //   cy.wait(90000);

  //   cy.xpath(config.locators.login.otp_resend).click();

  //   cy.wait(90000);

  //   cy.xpath(config.locators.login.otp_resend).click();

  //  // // cy.xpath(config.locators.login.otp_error).should('have.text', ''); // Assertion failing, discuss with Ahmed Syed

  // });



  // it.skip('Test Case 1, 2: Invalid mobile no and invalid OTP', () => {  // Done

  //   cy.viewport(1200, 1000);

  //   const login_p = new Login();

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(3000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();

  //   cy.xpath(config.locators.login.phone).type('3334341');
  //   cy.wait(3000);
  //   cy.xpath(config.locators.login.send_otp).should('be.disabled');


  //   cy.wait(6000);
  //   //  cy.xpath(config.locators.login.phone).clear();  // it is giving error

  //   cy.xpath(config.locators.login.phone).type('{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}');

  //   cy.wait(6000);
  //   cy.xpath(config.locators.login.phone).type('3334341835');

  //   cy.xpath(config.locators.login.otp_value_1).type('1');
  //   cy.xpath(config.locators.login.otp_value_2).type('2');
  //   cy.xpath(config.locators.login.otp_value_3).type('3');
  //   cy.xpath(config.locators.login.otp_value_4).type('4');
  //   cy.xpath(config.locators.login.otp_error).should('have.text', 'OTP is not correct.');


  // });



  // it.skip('Test Case 11, 12, 13: invalid voucher/coupon code, cart add/remove items, total price and GST calculations', () => {  // check it

  //   cy.viewport(1000, 900);

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();
  //   const my_account = new my_account_page();

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(3000);

  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);

  //   menu_p.menu_popup();
  //   cy.wait(4000);
  //   menu_p.add_to_cart();
  //   menu_p.order_popup();
  //   menu_p.pickup_tab('Lahore', 'Dominos Test Store');
  //   cy.wait(7000);

  //   cart_p.open_cart_page();

  //   cart_p.voucher_code('123456');

  //   cy.xpath(config.locators.cart.voucher_code_error).should('have.text', 'Invalid voucher code. Please enter the correct code to avail the discount')

  //   cart_p.increase_quantity();

  //   cart_p.also_like();

  //   cart_p.verify_total_price();

  //   cart_p.confirm_order();

  //   pay_method.select_payment_method('Cash');

  //   cy.wait(6000);
  //   cy.xpath(config.locators.header.header_name_link).click();
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.xpath(config.locators.my_order.my_order_tab).click();

  //   my_account.verify_current_order('08 May', ' 2726 ');


  // });


  // it('Test Case 14: Verify addition in order history', () => {  // Done

  //   cy.viewport(1000, 900);

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(4000);

  //   login_p.popups();

  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();

  //   cy.wait(15000);

  //   //   menu_p.menu_popup();
  //   menu_p.add_to_cart();
  //   menu_p.order_popup();
  //   menu_p.pickup_tab('Lahore', 'Dominos Test Store');
  //   cy.wait(7000);

  //   cart_p.open_cart_page();

  //   cart_p.confirm_order();
  //   cy.wait(6000);
  //   pay_method.select_payment_method('Cash');
  //   cy.wait(6000);
  //   cy.xpath(config.locators.header.header_name_link).click();

  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.wait(3000);

  //   cy.xpath(config.locators.my_order.my_order_tab).click();

  //   // cy.xpath(config.locators.my_order.past_order_1_no).should('have.text', '');
  //   cy.xpath(config.locators.my_order.past_order_1_time).contains('07 May');
  //   cy.xpath(config.locators.my_order.past_order_1_price).should('have.text', ' 2727 ');

  // });


  // it('Test Case 15: Verify content of order popup window, on my orders tab', () => {  // 

  //   cy.viewport(1000, 900);

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);

  //   login_p.popups();

  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();

  //   cy.xpath(config.locators.header.header_name_link).click();
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.wait(3000);

  //   cy.xpath(config.locators.my_order.my_order_tab).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.my_order.past_orders).click();
  //   cy.xpath(config.locators.my_order.past_order_1).should('have.text', 'Order #2383');

  //   cy.xpath(config.locators.my_order.order_placed_link_1).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.my_order.order_1_info).should('have.text', 'PKR 381');


  // });




  // it('Test Case 16, 17: Add and edit delivery address', () => {  // Done

  //   const login_p = new Login();
  //   const menu_p = new menu_page();

  //   const my_account = new my_account_page();

  //   cy.viewport(1000, 900);

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   cy.wait(6000);
  //   cy.xpath(config.locators.header.header_name_link_1).click();

  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.wait(3000);

  //   cy.xpath(config.locators.my_address.my_address_tab).click();

  //   //  cy.xpath(config.locators.my_address.edit_address).click();

  //   //  my_account.edit_address('test search', 'test home', 'test street', 'test details', 'Other');

  //   cy.xpath(config.locators.my_address.add_new_address).click();

  //   my_account.add_new_address('test search', 'test home', 'test street', 'test details', 'Other');


  // });


  // it('Test case 18: Find Dominos store', () => {

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();

  //   cy.viewport(1000, 900);

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);

  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();

  //   cy.xpath(config.locators.header.stores).click();
  //   cy.xpath(config.locators.stores.city_input_text).click();
  //   cy.xpath(config.locators.stores.first_result).click();


  // });


  // it('Test case 22: Place order through credit card ', () => {  // In Development

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();
  //   const my_account = new my_account_page();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 900);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   menu_p.add_to_cart();
  //   menu_p.order_popup();
  //   menu_p.pickup_tab('Lahore', 'Dominos Test Store');
  //   cy.wait(7000);
  //   cart_p.open_cart_page();
  //   cart_p.confirm_order();
  //   cy.wait(6000);

  //   cy.xpath(config.locators.payment_method.credit_card_label).click();
  //   cy.wait(6000);

  //   cy.iframe('#iframe12345').then(($iframe) => {

  //     cy.wrap($iframe).find('#creditCard').type('5123450000000008');
  //     cy.wait(4000);
  //     cy.wrap($iframe).find('#exp').type('10/26');
  //     cy.wait(4000);
  //     cy.wrap($iframe).find('#cvc').type('100');

  //   });

  //   cy.wait(4000);
  //   cy.xpath(config.locators.payment_method.credit_place_order).click();
  //   cy.wait(7000);
  //   cy.xpath(config.locators.header.header_name_link).click();
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.xpath(config.locators.my_order.my_order_tab).click();
  //   my_account.verify_current_order('08 May', ' 2726 ');

  // });


  // it('Test case 23: Place order through jazz cash', () => {  // Test it

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const my_account = new my_account_page();
  //   const track_ord = new track_order();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 900);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   // login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   menu_p.add_to_cart();
  //   menu_p.order_popup();
  //   menu_p.pickup_tab('Lahore', 'Dominos Test Store');
  //   cy.wait(7000);
  //   cart_p.open_cart_page();
  //   cy.wait(3000);
  //   cart_p.confirm_order();
  //   cy.wait(20000);
  //   pay_method.select_payment_method('Jazz Cash');

  //   cy.wait(12000);
  //   cy.xpath(config.locators.header.header_name_link).click();
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.xpath(config.locators.my_order.my_order_tab).click();

  //   my_account.verify_current_order('13 May', ' 2727 ');

  // });


  // it('Test Case 24: Add item to favorities ', () => {  // Done

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const my_account = new my_account_page();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   //  login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   cy.wait(6000);
  //   cy.xpath(config.locators.menu_page.heart_link).click();

  //   //  cy.wait(5000);

  //   cy.xpath(config.locators.menu_page.added_to_fav).should('have.text', 'Added to favourite items');

  //   cy.xpath(config.locators.header.header_name_link_1).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.my_favorites.my_favorites_tab).click();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.my_favorites.red_heart_1).click();

  //   cy.xpath(config.locators.my_favorites.fav_item_removed).should('have.text', 'Favourite item removed successfully');


  // });


  // it.skip('Test Case 26: Expired OTP Test case ', () => {  // Done

  //   const login_p = new Login();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(90000);
  //   cy.xpath(config.locators.login.otp_resend).click();
  //   cy.wait(5000);
  //   cy.xpath(config.locators.login.otp_error).should('have.text', 'OTP is not correct.'); // OTP expired text assertion is failing, discuss with Ahmed Syed

  // });



  // it.skip('Test Case 27: Expired OTP Test case 2 ', () => {  // Done

  //   const login_p = new Login();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(90000);

  //   // Enter OTP after 90 sec wait

  //   cy.wait(2000);
  //   cy.xpath(config.locators.login.otp_error).should('have.text', 'OTP is expired, kindly generate OTP again.');


  // });



  // it.skip('Test Case 29: Purchase item with new address', () => {  // Developemnt in progress

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();
  //   const my_account = new my_account_page();

  //   cy.viewport(1000, 900);

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(8000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   cy.wait(3000);
  //   menu_p.add_to_cart();
  //   cy.wait(3000);
  //   menu_p.order_popup();
  //   cy.wait(3000);
  //   cy.xpath(config.locators.menu_page.delivery_tab).click();
  //   cy.wait(3000);

  //   cy.xpath(config.locators.menu_page.add_new_address_link).click();

  //   //  menu_p.delivery_tab_new_address('test search','test home','test street','test sector');

  //   menu_p.delivery_tab_popup_new_address('test search', 'test home', 'test street', 'test sector');

  //   cy.wait(4000);

  //   // uptil here

  //   //  cart_p.open_cart_page();
  //   //  cart_p.confirm_order();
  //   // cy.wait(6000);
  //   // pay_method.select_payment_method('Cash');
  //   // cy.wait(6000);
  //   // cy.xpath(config.locators.header.header_name_link).click();
  //   // cy.xpath(config.locators.header.header_my_account_link).click();
  //   // cy.xpath(config.locators.my_order.my_order_tab).click();
  //   // my_account.verify_current_order('08 May', ' 2726 ');

  // });


  // it('Test Case 30: Purchase item happy flow through pick up tab and cash payment', () => {  // Done

  //   const login_p = new Login();
  //   const menu_p = new menu_page();
  //   const cart_p = new cart_page();
  //   const pay_method = new payment_method();
  //   const track_ord = new track_order();
  //   const my_account = new my_account_page();

  //   const base_url = config.base_url;
  //   cy.viewport(1200, 1000);
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(6000);
  //   //  login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   //  login_p.otp_success_popup();
  //   cy.wait(15000);
  //   menu_p.menu_popup();

  //   menu_p.add_to_cart();
  //   cy.wait(10000);

  //   menu_p.order_popup();
  //   cy.wait(6000)

  //   menu_p.pickup_tab('Lahore', 'Dominos Test Store');

  //   cy.wait(7000);
  //   cart_p.open_cart_page();
  //   cart_p.confirm_order();
  //   cy.wait(30000);
  //   pay_method.select_payment_method('Cash');

  //   //  cy.xpath('//*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[1]').children().eq(2).children().children().eq(1).click();

  //   // cy.wait(6000);

  //   //  pay_method.verify_tracking_id();
  //   //  track_ord.submit_review("QA testing review");

  //   cy.wait(6000);
  //   cy.xpath(config.locators.header.header_name_link).click();
  //   cy.xpath(config.locators.header.header_my_account_link).click();
  //   cy.xpath(config.locators.my_order.my_order_tab).click();

  //   my_account.verify_current_order('13 May', ' 2727 ');

  // });



  // it.skip('Test case 32, 33: Footer and social media links', () => {

  //   const login_p = new Login();
  //   const menu_p = new menu_page();

  //   const base_url = config.base_url;
  //   cy.visit(base_url, { timeout: config.timeout });
  //   cy.wait(4000);
  //   login_p.popups();
  //   cy.xpath(config.locators.header.my_account).click();
  //   login_p.login(user_json.login.phone);
  //   cy.wait(15000);
  //   menu_p.menu_popup();
  //   cy.wait(5000);
  //   cy.xpath(config.locators.header.home_link).click();
  //   cy.wait(5000);
  //   cy.scrollTo('bottom');
  //   //  cy.xpath().invoke('attr', 'href').should('eq', '');
  //   // or you can check whether we received http response 200 from clicking the link

  //   cy.xpath(config.locators.footer.about_us).invoke('attr', 'href').should('eq', '/aboutus');
  //   cy.xpath(config.locators.footer.privacy_policy).invoke('attr', 'href').should('eq', '/privacy-policy');
  //   cy.xpath(config.locators.footer.terms).invoke('attr', 'href').should('eq', '/terms-and-conditions');
  //   cy.xpath(config.locators.footer.nutritional_info).invoke('attr', 'href').should('eq', '/nutritionalinfo');
  //   cy.xpath(config.locators.footer.feed_back).invoke('attr', 'href').should('eq', '/feedback');
  //   cy.xpath(config.locators.footer.track_order).invoke('attr', 'href').should('eq', '/track-order');
  //   cy.xpath(config.locators.footer.store_finder).invoke('attr', 'href').should('eq', '/locations');
  // });


})
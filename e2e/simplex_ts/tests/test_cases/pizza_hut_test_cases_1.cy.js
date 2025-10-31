require('cypress-xpath');
import Login from "../../brands/pizza-hut/pages/login_page.cy";
import menu_page from "../../brands/pizza-hut/pages/menu_page.cy";
import cart_page from "../../brands/pizza-hut/pages/cart_page.cy";
import payment_method from "../../brands/pizza-hut/pages/payment_method.cy";
import track_order from "../../brands/pizza-hut/pages/track_order.cy";
import my_account_page from "../../brands/pizza-hut/pages/my_account_page.cy.js";

import 'cypress-iframe';
const config = require('../../brands/pizza-hut/config.js');
var user_json = require('../../brands/pizza-hut/fixtures/user-config.json');

describe('Pizza Hut test cases', () => {


  Cypress.on('uncaught:exception', (err, runnable) => {

    // returning false here prevents Cypress from failing the test

    return false

  });



  it('Test Case: Purchase item with delivery address happy flow', () => {  // Done

    cy.viewport(1000, 900);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });

    cy.viewport(1600, 1000);

    cy.wait(3000);

    cy.xpath(config.locators.header.login_link).click();

    login_p.login(user_json.login.phone);

    cy.wait(6000);

    cy.xpath(config.locators.header.menu_link).click();
    cy.wait(4000);

    menu_p.first_item_add();

    menu_p.item_popup();

    menu_p.select_order_channel('delivery');

    cart_p.open_cart_page();

    cart_p.select_payment_button();

    cart_p.select_payment_method('cash');

    cart_p.verify_order_success();


  });


  it('Test Case 30: Purchase item happy flow through pick up tab and cash payment', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 1000);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
    //  login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    //  login_p.otp_success_popup();
    cy.wait(15000);
    menu_p.menu_popup();

    menu_p.add_to_cart();
    cy.wait(10000);

    menu_p.order_popup();
    cy.wait(6000)

    menu_p.pickup_tab('Lahore', 'pizza-hut Test Store');

    cy.wait(7000);
    cart_p.open_cart_page();
    cart_p.confirm_order();
    cy.wait(30000);
    pay_method.select_payment_method('Cash');

    //  cy.xpath('//*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[1]').children().eq(2).children().children().eq(1).click();

    // cy.wait(6000);

    //  pay_method.verify_tracking_id();
    //  track_ord.submit_review("QA testing review");

    cy.wait(6000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();

    my_account.verify_current_order('13 May', ' 2727 ');

  });


  it.only('Test Case 11, 12: cart add/remove items, you may also like, donation, GST value and total price', () => {  // In Progress

    cy.viewport(1000, 900);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });

    cy.viewport(1600, 1000);

    cy.wait(3000);

    cy.xpath(config.locators.header.login_link).click();

    login_p.login(user_json.login.phone);

    cy.wait(6000);

    cy.xpath(config.locators.header.menu_link).click();
    cy.wait(4000);

    menu_p.first_item_add();

    menu_p.item_popup();

    menu_p.select_order_channel('delivery');

    cart_p.open_cart_page();


    cart_p.increase_item_quantity();

    cart_p.donate_money('60');

    cart_p.verify_donation_amount('60');

    cart_p.also_like();

    cart_p.verify_GST_value();

    cart_p.verify_total_bill();

    cart_p.select_payment_method('Cash');


  });


  it('Test Case 13: invalid and valid voucher/coupon code', () => {  // In Progress

    cy.viewport(1000, 900);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });

    cy.viewport(1600, 1000);

    cy.wait(3000);

    cy.xpath(config.locators.header.login_link).click();

    login_p.login(user_json.login.phone);

    cy.wait(6000);

    cy.xpath(config.locators.header.menu_link).click();
    cy.wait(4000);

    menu_p.first_item_add();

    menu_p.item_popup();

    menu_p.select_order_channel('delivery');

    cart_p.open_cart_page();

    cy.wait(4000);

    cart_p.apply_voucher('123456');

    cart_p.verify_invalid_voucher();

    cy.wait(4000);

    cart_p.apply_voucher('');

    cart_p.verify_valid_voucher();


  });



  it('Test Case 1, 2: Invalid mobile no and invalid OTP', () => {  // Done


    const login_p = new Login();

    const base_url = config.base_url;

    cy.visit(base_url, { timeout: config.timeout });

    cy.viewport(1200, 1000);

    cy.wait(4000);

    cy.xpath(config.locators.cookies_popup.accept_all).click();

    cy.xpath(config.locators.header.login_link).click();

    //  login_p.login('123456789');  // not use in this test case

    cy.xpath(config.locators.login.phone_input).type('123456');

    //  cy.xpath(config.locators.login.send_otp).click();

    cy.xpath(config.locators.login.send_otp).should('be.disabled');

    cy.wait(5000);
    cy.xpath(config.locators.login.phone_input).clear();

    cy.xpath(config.locators.login.phone_input).type('123456789');

    cy.xpath(config.locators.login.send_otp).click();

    cy.wait(3000);

    cy.xpath(config.locators.login.otp_value).type('654321');

    cy.xpath(config.locators.login.otp_error).should('have.text', 'The OTP entered is incorrect.');


  });


  it('Test Case 6, 9, 10, 11: Profiles phone otp and valid email checks', () => {  // Done


    const login_p = new Login();

    const base_url = config.base_url;

    cy.viewport(1200, 1000);

    cy.visit(base_url, { timeout: config.timeout });

    cy.wait(4000);

    cy.xpath(config.locators.cookies_popup.accept_all).click();
    cy.xpath(config.locators.header.login_link).click();
    login_p.login('123456789');
    cy.xpath(config.locators.header.profile_link).click();
    cy.wait(5000);
    cy.xpath(config.locators.user_profile.phone_no).clear();
    cy.xpath(config.locators.user_profile.phone_no).type('987654321');
    cy.xpath(config.locators.user_profile.submit).click();
    cy.wait(3000);
    cy.xpath(config.locators.user_profile.otp_value).type('654321');

    cy.xpath(config.locators.user_profile.save_changes).click();

    cy.xpath(config.locators.login.otp_error).should('have.text', 'The OTP entered is incorrect.');
    cy.wait(3000);

    cy.xpath(config.locators.user_profile.phone_no).clear();
    cy.xpath(config.locators.user_profile.phone_no).type('123456789');

    cy.wait(4000);
    cy.xpath(config.locators.user_profile.email_address).clear();
    cy.xpath(config.locators.user_profile.email_address).type('ahmed@@simplexts.biz');

    cy.xpath(config.locators.user_profile.submit).click();
    cy.xpath(config.locators.user_profile.email_address_error).should('have.text', 'Validation failed, email_address Invalid email');


  });




  it('Test Case 14: Verify addition in order history', () => {  //

    cy.viewport(1000, 900);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(4000);

    login_p.popups();

    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();

    cy.wait(15000);

    //   menu_p.menu_popup();
    menu_p.add_to_cart();
    menu_p.order_popup();
    menu_p.pickup_tab('Lahore', 'pizza-hut Test Store');
    cy.wait(7000);

    cart_p.open_cart_page();

    cart_p.confirm_order();
    cy.wait(6000);
    pay_method.select_payment_method('Cash');
    cy.wait(6000);
    cy.xpath(config.locators.header.header_name_link).click();

    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.wait(3000);

    cy.xpath(config.locators.my_order.my_order_tab).click();

    // cy.xpath(config.locators.my_order.past_order_1_no).should('have.text', '');
    cy.xpath(config.locators.my_order.past_order_1_time).contains('07 May');
    cy.xpath(config.locators.my_order.past_order_1_price).should('have.text', ' 2727 ');

  });


  it('Test Case 15: Verify content of order popup window', () => {  // 

    cy.viewport(1000, 900);

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);

    login_p.popups();

    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();

    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.wait(3000);

    cy.xpath(config.locators.my_order.my_order_tab).click();
    cy.wait(3000);
    cy.xpath(config.locators.my_order.past_orders).click();
    cy.xpath(config.locators.my_order.past_order_1).should('have.text', 'Order #2383');

    cy.xpath(config.locators.my_order.order_placed_link_1).click();
    cy.wait(3000);
    cy.xpath(config.locators.my_order.order_1_info).should('have.text', 'PKR 381');


  });




  it('Test Case 16, 17: Add and edit delivery address', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();

    const my_account = new my_account_page();

    cy.viewport(1000, 900);

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(6000);
    cy.xpath(config.locators.header.header_name_link_1).click();

    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.wait(3000);

    cy.xpath(config.locators.my_address.my_address_tab).click();

    //  cy.xpath(config.locators.my_address.edit_address).click();

    //  my_account.edit_address('test search', 'test home', 'test street', 'test details', 'Other');

    cy.xpath(config.locators.my_address.add_new_address).click();

    my_account.add_new_address('test search', 'test home', 'test street', 'test details', 'Other');


  });


  it('Test case 18: Find pizza-hut store', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    cy.viewport(1000, 900);

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);

    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();

    cy.xpath(config.locators.header.stores).click();
    cy.xpath(config.locators.stores.city_input_text).click();
    cy.xpath(config.locators.stores.first_result).click();


  });


  it('Test case 22: Place order through credit card ', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    menu_p.add_to_cart();
    menu_p.order_popup();
    menu_p.pickup_tab('Lahore', 'pizza-hut Test Store');
    cy.wait(7000);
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


  it('Test case 23: Place order through jazz cash', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const my_account = new my_account_page();
    const track_ord = new track_order();

    const base_url = config.base_url;
    cy.viewport(1200, 900);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);
    // login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    menu_p.add_to_cart();
    menu_p.order_popup();
    menu_p.pickup_tab('Lahore', 'pizza-hut Test Store');
    cy.wait(7000);
    cart_p.open_cart_page();
    cy.wait(3000);
    cart_p.confirm_order();
    cy.wait(20000);
    pay_method.select_payment_method('Jazz Cash');

    cy.wait(12000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();

    my_account.verify_current_order('13 May', ' 2727 ');

  });


  it('Test Case 24: Add item to favorities ', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();
    const my_account = new my_account_page();

    const base_url = config.base_url;
    cy.viewport(1200, 1000);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
    //  login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(6000);
    cy.xpath(config.locators.menu_page.heart_link).click();

    //  cy.wait(5000);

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





  it('Test Case 29: Purchase item with new address', () => {  //

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();
    const track_ord = new track_order();
    const my_account = new my_account_page();

    cy.viewport(1000, 900);

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(8000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(3000);
    menu_p.add_to_cart();
    cy.wait(3000);
    menu_p.order_popup();
    cy.wait(3000);
    cy.xpath(config.locators.menu_page.delivery_tab).click();
    cy.wait(3000);

    cy.xpath(config.locators.menu_page.add_new_address_link).click();

    //  menu_p.delivery_tab_new_address('test search','test home','test street','test sector');

    menu_p.delivery_tab_popup_new_address('test search', 'test home', 'test street', 'test sector');

    cy.wait(4000);

    // uptil here

    //  cart_p.open_cart_page();
    //  cart_p.confirm_order();
    // cy.wait(6000);
    // pay_method.select_payment_method('Cash');
    // cy.wait(6000);
    // cy.xpath(config.locators.header.header_name_link).click();
    // cy.xpath(config.locators.header.header_my_account_link).click();
    // cy.xpath(config.locators.my_order.my_order_tab).click();
    // my_account.verify_current_order('08 May', ' 2726 ');

  });



  it('Test Case 30: Purchase item without logging in', () => {   //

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
    cy.wait(4000);
    cy.xpath(config.locators.menu_page.pop_up_window).click();
    cy.xpath(config.locators.menu_page.add_to_cart).click();
    cy.wait(4000);
    menu_p.order_popup_without_login();
    menu_p.pickup_tab('Lahore', 'pizza-hut Test Store');
    cy.wait(6000);
    cy.xpath(config.locators.header.cart_link_without_login).click();
    cy.xpath(config.locators.cart.confirm_order).click();
    cy.xpath(config.locators.login.phone).type('3334341835');
    cy.wait(3000);
    cy.xpath(config.locators.login.send_otp).click();
    cy.wait(15000);
    cy.xpath(config.locators.cart.confirm_order).click();
    pay_method.select_payment_method('Cash');
    cy.wait(6000);
    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.header_my_account_link).click();
    cy.xpath(config.locators.my_order.my_order_tab).click();

    my_account.verify_current_order('08 May', ' 2726 ');

  });




  it('Test case 32, 33: Footer and social media links', () => {

    const login_p = new Login();
    const menu_p = new menu_page();

    const base_url = config.base_url;
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(4000);
    login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    cy.wait(15000);
    menu_p.menu_popup();
    cy.wait(5000);
    cy.xpath(config.locators.header.home_link).click();
    cy.wait(5000);
    cy.scrollTo('bottom');
    //  cy.xpath().invoke('attr', 'href').should('eq', '');
    // or you can check whether we received http response 200 from clicking the link

    cy.xpath(config.locators.footer.about_us).invoke('attr', 'href').should('eq', '/aboutus');
    cy.xpath(config.locators.footer.privacy_policy).invoke('attr', 'href').should('eq', '/privacy-policy');
    cy.xpath(config.locators.footer.terms).invoke('attr', 'href').should('eq', '/terms-and-conditions');
    cy.xpath(config.locators.footer.nutritional_info).invoke('attr', 'href').should('eq', '/nutritionalinfo');
    cy.xpath(config.locators.footer.feed_back).invoke('attr', 'href').should('eq', '/feedback');
    cy.xpath(config.locators.footer.track_order).invoke('attr', 'href').should('eq', '/track-order');
    cy.xpath(config.locators.footer.store_finder).invoke('attr', 'href').should('eq', '/locations');
  });


  //  it('Test Case 26: Expired OTP Test case ', () => {  //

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



  // it('Test Case 27: Expired OTP Test case 2 ', () => {  //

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



})
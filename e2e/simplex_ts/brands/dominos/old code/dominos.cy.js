require('cypress-xpath');
import Login from "./login_page.cy";
import menu_page from "./menu_page.cy";
import cart_page from "./cart_page.cy";
import payment_method from "./payment_method.cy";

//import 'cypress-iframe';
const config = require('./config.js');
var user_json = require('./user-config.json');

describe('Dominos test cases', () => {

  it('Test Case 32: Place order testing', () => {

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();

    const base_url = config.base_url;
    cy.viewport(1200, 1000);
    cy.visit(base_url, { timeout: config.timeout });
    cy.wait(6000);
 //   login_p.popups();
    cy.xpath(config.locators.header.my_account).click();
    login_p.login(user_json.login.phone);
    //  login_p.otp_success_popup();
    cy.wait(15000);
    menu_p.menu_popup();
    menu_p.select_first_item_cart();
    cy.wait(20000);
  //  menu_p.order_popup();
    menu_p.pickup_tab('Lahore', 'Dominos Test Store');

    cy.wait(7000);
    cart_p.open_cart_page();
    cart_p.confirm_order();
    cy.wait(20000);
    pay_method.select_payment_method('Cash');
    //  pay_method.select_payment_method('Jazz Cash');

    // cy.wait(60000);

    //  pay_method.verify_tracking_id();
    //  track_ord.submit_review("QA testing review");

  });


})
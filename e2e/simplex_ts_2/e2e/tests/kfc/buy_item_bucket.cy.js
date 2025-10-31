require('cypress-xpath');
import Login from "../../brands/kfc/pages/login_page.cy";
import menu_page from "../../brands/kfc/pages/menu_page.cy";
import cart_page from "../../brands/kfc/pages/cart_page.cy";
import payment_method from "../../brands/kfc/pages/payment_method.cy";

const config = require('../../brands/kfc/config.js');
var user_json = require('../../brands/kfc/fixtures/user-config.json');

describe('Menu test', () => {


  it('Explore Menu', () => {


    const base_url = config.base_url;

    cy.visit(base_url, { timeout: config.timeout });

    const login_p = new Login();
    const menu_p = new menu_page();
    const cart_p = new cart_page();
    const pay_method = new payment_method();


    cy.wait(7000);

    login_p.login(user_json.login.phone);

    login_p.add_otp(user_json.login.otp_value);

    cy.wait(10000);

    menu_p.select_food_by_name('Krunch Burger');
    
    menu_p.delivery_tab();

    //   menu_p.pickup_tab();

    //   menu_p.add_to_favorites('Krunch Burger');

    menu_p.view_bucket();

    cy.wait(7000);

    //  cart_p.open_cart_page();

    cart_p.checkout_function();

    pay_method.select_payment_mode();
    pay_method.payment_method_popup();
    pay_method.verify_tracking_id();

  })
})

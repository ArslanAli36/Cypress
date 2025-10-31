require('cypress-xpath');
import Login from "../../brands/kfc/pages/login_page.cy";
import menu_page from "../../brands/kfc/pages/menu_page.cy";
import cart_page from "../../brands/kfc/pages/cart_page.cy";
import payment_method from "../../brands/kfc/pages/payment_method.cy";
import my_address_page from "../../brands/kfc/pages/my_address_page.cy.js";
import order_history_page from "../../brands/kfc/pages/order_history_page.cy.js";
import my_cards_page from "../../brands/kfc/pages/my_cards_page.cy.js";
import kfc_address from "../../brands/kfc/pages/kfc_address.cy.js";

const config = require('../../brands/kfc/config.js');
var user_json = require('../../brands/kfc/fixtures/user-config.json');

describe('' , () => {


    it('Address popup issue', () => {


        const base_url = config.base_url;
        cy.visit(base_url, { timeout: config.timeout });
        
        cy.viewport(1200, 1000);

        const login_p = new Login();
        const menu_p = new menu_page();
        const cart_p = new cart_page();
        const pay_method = new payment_method();
        const kfc_addr = new kfc_address();

        cy.wait(8000);
        
        login_p.popups();

        // cy.xpath(config.locators.header.login_button).click();

        // login_p.login(user_json.login.phone);

        // login_p.add_otp(user_json.login.otp_value);

        // cy.wait(8000);

        // menu_p.first_item_add_to_bucket();

        // cy.wait(3000);

        // kfc_address.delivery_tab_3();  //// edit here

        // cy.wait(3000);

        // menu_p.view_bucket();

        // cy.wait(4000);

        // cart_p.checkout_function();

        // cy.wait(4000);

        // cy.xpath(config.locators.payment_method.select_payment_mode).click();

        // cy.wait(4000);

        // pay_method.select_payment_mode('Cash');

        // cy.wait(3000);

        // pay_method.verify_payment_success();

      });


  });
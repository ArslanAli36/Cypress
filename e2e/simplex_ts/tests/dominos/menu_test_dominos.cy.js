require('cypress-xpath');
import Login from "../../brands/dominos/pages/login_page.cy";
import menu_page from "../../brands/dominos/pages/menu_page.cy";
import cart_page from "../../brands/dominos/pages/cart_page.cy";
import payment_method from "../../brands/dominos/pages/payment_method.cy";
import track_order from "../../brands/dominos/pages/track_order.cy";
import also_like from "../../brands/dominos/components/also_like.cy";
import add_voucher from "../../brands/dominos/components/add_voucher.cy";
const config = require('../../brands/dominos/config.js');
var user_json = require('../../brands/dominos/fixtures/user-config.json');

describe('Menu test', () => {


   it('Explore Menu', () => {

      const base_url = config.base_url;


      cy.visit(base_url, { timeout: config.timeout });

      const login_p = new Login();
      const menu_p = new menu_page();
      const cart_p = new cart_page();
      const pay_method = new payment_method();
      const track_ord = new track_order();
      const a_like = new also_like();
      const a_voucher = new add_voucher();

      cy.wait(7000);
      login_p.popups();

      login_p.login(user_json.login.phone);

      cy.wait(10000);

      //   login_p.add_otp();

      login_p.special_deal_popup();
      //   cy.xpath('//*[@id="basic-navbar-nav"]/div/a[1]').click();
      cy.wait(5000);

      menu_p.select_food_by_name('Half n Half');

      //   menu_p.select_food_by_name('Crispy Chicken Cheese Burger');

      menu_p.order_popup();

      //  menu_p.order_popup('Large','Hand Tossed', 'EXTRA PI', 'Pepperoni Passion', 'Peri Peri Chicken'); //

      cy.wait(10000);

      menu_p.pickup_tab('Lahore', 'Dominos Test Store'); // issue coming when entering data

      // //   menu_p.delivery_tab();

      cy.wait(7000);

      cart_p.open_cart_page();

      cart_p.confirm_order_function();

      pay_method.select_payment_method();

      pay_method.verify_tracking_id();

      track_ord.submit_review("QA testing review");

      //     a_like.add_to_cart("Chicken Wings");

      //     a_voucher.apply_voucher_code("4341835");


   })
})

import Login from "../../brands/dominos/pages/login_page.cy";
const config = require('../../brands/dominos/config.js');
var user_json = require('../../brands/dominos/fixtures/user-config.json');

describe('Login test', () => {

  // const Login = loadPage('dominos', 'login_page')

  // Login.login();  // assert login function, in that you can use below commands


  it('Login a user', () => {

    const login_p = new Login();

    const base_url = config.base_url;
    cy.visit(base_url);

    cy.wait(7000);

    ///////////////// Logic to check whether popup has appeared or not///////////////////

    // cy.xpath(config.locators.popups.not_today).then(($el) => {
    //     if ($el.length) {

    //       cy.xpath(config.locators.popups.not_today).click();
    //     } else {
    //       cy.log('No level up popup');
    //     }
    //   });


    //   cy.xpath(config.locators.popups.deal_popup_image).then(($el) => {
    //     if ($el.length) {

    //       cy.xpath(config.locators.popups.deal_popup_close).click();
    //     } else {
    //       cy.log('No deal popup');
    //     }
    //   });
    ////////////////////////////////////////////////////////////////////////////////////////    


    login_p.deals_discounts_popup(base_url);

    cy.wait(2000);

    login_p.login(user_json.login.phone);

    cy.wait(8000);

    login_p.special_deal_popup();

    cy.wait(6000);

    login_p.edit_profile(user_json.profile.first_name, user_json.profile.last_name, user_json.profile.mobile, user_json.profile.email, user_json.profile.date_birth, user_json.profile.gender)


    //  login_p.logout_user(base_url);


  })
})

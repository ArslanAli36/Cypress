import Login from "../../brands/kfc/pages/login_page.cy";
const config = require('../../brands/kfc/config.js');
var user_json = require('../../brands/kfc/fixtures/user-config.json');

describe('OTP popup error', () => {

  //   const Login = loadPage('kfc', 'login');

  it('OTP popup error', () => {


    const login_p = new Login();

    const base_url = config.base_url;

    cy.visit(base_url);

    cy.wait(8000);

    login_p.popups();

    cy.xpath(config.locators.header.login_button).click();

    login_p.login(user_json.login.phone);

    login_p.add_otp(user_json.login.otp_value);

    cy.wait(8000);

    login_p.logout_user();

    login_p.login(user_json.login.phone);

    login_p.add_otp(user_json.login.otp_value);

  })
})

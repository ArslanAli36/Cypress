class Login {

  signup = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/p[1]/a";

  country_dropdown = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[1]/div/label/iconify-icon";

  country_popup = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[1]/div/label";

  country_input = "//*[@id='react-select-2-input']";

  number = "//input[@name='phone']";

  number_input = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[1]/div/input";

  password = "//input[@type='password']";

  password_input = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[2]/div/input";

  eye_icon = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[2]/div/button";

  login_button = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/a[1]";

  sign_in_google = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/a[2]";

  forgot_pss = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/h1/a";

  google_play = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[3]/a[1]";

  app_Store = "//*[@id='__next']/div[2]/div/div[1]/div[1]/div/div/div/div[3]/a[2]";

  dashboard_text = "";

  user_name = "//*[@id='top']/div[3]/div/div/label/h1";

  header_dropdown_link = "";

  profile_link = "//*[@id='top']/div[3]/div/div/ul/li[1]/a";

  account_link = "//*[@id='top']/div[3]/div/div/ul/li[2]/a";

  logout_link = "//*[@id='top']/div[3]/div/div/ul/li[3]/button";


  click_signup() {

    cy.xpath(this.signup).click();
  }


  user_login(country_name, number_value, pss_value) {

    cy.xpath(this.country_dropdown).click();
    cy.wait(3000);
    cy.xpath(this.country_input).type(country_name);
    cy.xpath(this.country_input).type('{enter}');

    cy.xpath(this.number).type(number_value);

    cy.xpath(this.password).type(pss_value);

    cy.xpath(this.eye_icon).click();

    cy.xpath(this.login_button).click();

  }

  google_login() {

    cy.xpath(this.sign_in_google).click();

  }


  click_forgot_pss() {

    cy.xpath(this.forgot_pss).click();

  }

  click_google_play() {

    cy.xpath(this.google_play).click();

  }

  click_app_store() {

    cy.xpath(this.app_Store).click();

  }

  verify_login() {

    cy.xpath(this.dashboard_text).should('have.text', 'Dashboard');
    cy.xpath(this.user_name).should('have.text', 'Arslan Ali');
    cy.xpath(this.header_dropdown_link).click();
    cy.xpath(this.profile_text).should('have.text', 'My Profile');
    cy.xpath(this.account_text).should('have.text', 'Account Details');
    cy.xpath(this.logout_link).should('have.text', 'Logout');

  }


}

export default Login;
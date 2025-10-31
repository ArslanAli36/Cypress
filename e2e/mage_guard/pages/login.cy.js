class login {


  username_xpath = "//*[@name='username']";

  username_error = "";

  password_xpath = "//*[@name='password']";

  password_error = "";

  show_pss_xpath = "//*[@id='root']/div[2]/div/form/div[2]/div/div/div/button/svg";

  login_button_xpath = "//*[@id='root']/div[2]/div/form/button";


  login_user(user_name, pss) {


    cy.xpath(this.username_xpath).type(user_name);

    cy.xpath(this.password_xpath).type(pss);

    //  cy.xpath(this.show_pss).click();

    cy.xpath(this.login_button_xpath).click();

  }





}

export default login;
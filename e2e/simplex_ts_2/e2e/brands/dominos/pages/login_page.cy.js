require('cypress-xpath');
require("soft-assert");
import common_login_page from '../../common/pages/common_login_page.cy';
const common_config = require('../../common/config.js');
const config = require('../config.js');


class Login extends common_login_page {

  
  popups() {

    cy.wait(5000);
    cy.xpath(config.locators.login.not_today).click();
    // cy.xpath(config.locators.login.deal_popup).click();
    // cy.xpath(config.locators.login.count_me_in).click();

  }

  
  login(num) {

    cy.xpath(config.locators.login.phone).type(num);
    cy.xpath(config.locators.login.send_otp).click();

      cy.wait(2000);
    
        cy.get('body').then(($body) => {
    
          if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {
    
            cy.xpath(config.locators.login.otp_delay_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
            cy.wait(90000);
            cy.xpath(config.locators.login.otp_resend).click();
          }
    
          else { cy.log('No popup error found.'); }
    
        });

  }


  login_latest() {

    cy.wait(7000);
    cy.xpath(config.locators.login.not_today).click();
    cy.xpath(config.locators.login.my_account).click();
    cy.xpath(config.locators.login.sign_in_heading).scrollIntoView();
    cy.wait(2000);
    cy.xpath(config.locators.login.phone).type('3334341835');
    cy.xpath(config.locators.login.send_otp).click();
    cy.wait(12000);

  }


  login_with_delay(num) {

    cy.xpath(config.locators.login.phone).type(num);
    cy.xpath(config.locators.login.send_otp).click();

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.channel_popup.otp_delay_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.login.send_otp).click();
      }

      else { cy.log('No popup error found.'); }

    });


  }



  deals_discounts_popup() {

    cy.xpath(config.locators.login.not_today).click();  // no not today

  }


  check_login_status() {

    // cy.xpath(this.user_name).should('have.text', 'My Account');
    cy.xpath(config.locators.menu_page.my_account).then(($el) => {

      if (Cypress.soft - assert($el.text(), 'Arslan Ali')) {
        cy.xpath(config.locators.login.my_account).click();
        cy.xpath(config.locators.logout_link).click();

      }

      else {

      }
    });
  }


  otp_delay_issue() {

    cy.xpath(config.locators.login.otp_delay_error).should('have.text', '');

  }

  otp_success_popup() {


    cy.xpath(config.locators.login.otp_sent).should('have.text', 'OTP sent successfully');


  }

  valid_phone_popup() {

    cy.xpath(config.locators.login.otp_sent).should('have.text', 'Your Phone number is valid');

  }


  add_otp(num1, num2, num3, num4) {
    cy.xpath(config.locators.login.otp_value_1).type(num1);
    cy.xpath(config.locators.login.otp_value_2).type(num2);
    cy.xpath(config.locators.login.otp_value_3).type(num3);
    cy.xpath(config.locators.login.otp_value_4).type(num4);
    cy.xpath(config.locators.login.otp_verify).click();

  }

  special_deal_popup() {

    cy.wait(3000);
    cy.xpath(config.locators.login.special_deal_close).click();

  }

  signup_process(f_name, l_name, email) {

    cy.xpath(config.locators.signup.first_name).type(f_name);
    cy.xpath(config.locators.signup.last_name).type(l_name);
    cy.xpath(tconfig.locators.signup.email_address).type(email);
    cy.xpath(config.locators.signup.create_profile).click();
  }

  logout_user() {

    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.logout_link).click();

  }


  edit_profile(f_name, l_name, mobile_value, email_value, dob_value, gender_value) {

    cy.xpath(config.locators.header.header_name_link).click();
    cy.xpath(config.locators.header.my_account).click();

    cy.xpath(config.locators.my_details.first_name).clear();
    cy.xpath(config.locators.my_details.first_name).type(f_name);

    cy.xpath(config.locators.my_details.last_name).clear();
    cy.xpath(config.locators.my_details.last_name).type(l_name);

    cy.xpath(config.locators.my_details.mobile_no).clear();
    cy.xpath(config.locators.my_details.mobile_no).type(mobile_value);

    cy.xpath(config.locators.my_details.email_address).clear();
    cy.xpath(config.locators.my_details.email_address).type(email_value);

    cy.xpath(config.locators.my_details.gender).select(gender_value);
    // cy.xpath(config.locators.my_details.save_changes).click();

  }

}

export default Login;

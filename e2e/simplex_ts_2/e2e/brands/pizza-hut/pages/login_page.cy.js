require('cypress-xpath');
import common_login_page from "../../common/pages/common_login_page.cy";
const common_config = require('../../common/config.js');
const config = require('../config.js');
const user_json = require('../fixtures/user-config.json');

class Login extends common_login_page {


  popups() {

    //   cy.xpath(config.locators.login.not_today).click();

    cy.get('body').then(($body) => {

      if ($body.find('.mergnWebPushPopup').length > 0) {

        cy.xpath(config.locators.popups.not_today).click();
      }

      else { cy.log('No popup error found.'); }

    });

    //  cy.xpath(config.locators.login.deal_popup).click(); 
  }


  login(num) {

    cy.xpath(config.locators.login.phone_input).type(num);

    cy.xpath(config.locators.login.send_otp).click();


    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.login.otp_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 2 minutes. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.login.login_button).click();
      }

      else { cy.log('No popup error found.'); }

    });

    cy.xpath(config.locators.login.otp_value).type(user_json.login.otp_value);

  }


  check_otp_error() {

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.login.login_button).click();
      }

      else { cy.log('No popup error found.'); }

    });
  }

  add_otp(num) {

    cy.xpath(config.locators.login.otp_value).type(num);

  }


  add_your_details(f_name, l_name, email, day, month, year, gender) {

    cy.xpath(this.first_name_focus).click();
    cy.xpath(config.locators.user_profile.first_name).type(f_name);
    cy.xpath(this.last_name_focus).click();
    cy.xpath(config.locators.user_profile.last_name).type(l_name);
    cy.xpath(this.email_address_focus).click();
    cy.xpath(config.locators.user_profile.email_address).type(email);
    cy.xpath(this.birth_focus).click();
    cy.xpath(config.locators.user_profile.date_of_birth).type(day);
    cy.wait(2000);
    cy.xpath(config.locators.user_profile.date_of_birth).type(month);
    cy.wait(2000);
    cy.xpath(config.locators.user_profile.date_of_birth).type(year);

    if (gender == "male") { cy.xpath(config.locators.user_profile.male_gender).click(); }

    else if (gender == "female") { cy.xpath(config.locators.user_profile.female_gender).click(); }

    else if (gender == "other") { cy.xpath(config.locators.user_profile.other_gender).click(); }

    //   driver.findElement(config.locators.user_profile.submit).click();
    //   driver.findElement(config.locators.user_profile.close_window).click();
  }


  edit_profile(f_name, l_name, email_value, phone_value, dob_value) {

    cy.xpath(config.locators.user_profile.profile_link).click();

    cy.xpath(config.locators.user_profile.first_name).clear();
    cy.xpath(config.locators.user_profile.first_name).type(f_name);
    cy.wait(3000);
    cy.xpath(config.locators.user_profile.last_name).clear();
    cy.xpath(config.locators.user_profile.last_name).type(l_name);
    cy.wait(3000);

    cy.xpath(config.locators.user_profile.phone_number).clear();
    cy.xpath(config.locators.user_profile.phone_number).type(phone_value);
    cy.wait(3000);

    cy.xpath(config.locators.user_profile.email_address).clear();
    cy.xpath(config.locators.user_profile.email_address).type(email_value);
    cy.wait(3000);

    cy.wait(3000);
    cy.xpath(config.locators.user_profile.date_of_birth).clear();
    cy.xpath(config.locators.user_profile.date_of_birth).type(dob_value);

    cy.xpath(config.locators.user_profile.gender).click();

    cy.xpath(config.locators.user_profile.age_group).click();

    cy.xpath(config.locators.user_profile.submit).click();

  }

  set_gender(gender_value) {

    if (gender_value == 'male') {

      cy.xpath(config.locators.user_profile.gender).click();

    }

    if (gender_value == 'female') {

      cy.xpath(config.locators.user_profile.gender).click();

    }

    if (gender_value == 'other') {

      cy.xpath(config.locators.user_profile.gender).click();

    }

  }


  set_age(age_group_value) {

    if (age_group_value == '') {

      cy.xpath(config.locators.user_profile.age_group).click();

    }

    if (age_group_value == '') {

      cy.xpath(config.locators.user_profile.gender).click();

    }

    if (age_group_value == '') {

      cy.xpath(config.locators.user_profile.gender).click();

    }


  }



  verify_login_status() {


    cy.xpath(config.locators.header.user_name).should('have.text', user_json.profile.first_name);

  }

  logout_user() {

    cy.xpath(config.locators.logout_link.profile_link).click();
    cy.xpath(config.locators.logout_link.logout_button).click();

  }

}

export default Login;

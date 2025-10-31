require('cypress-xpath');

const config = require('../config.js');
const user_json = require('../fixtures/user-config.json');

class Login {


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

    cy.xpath(config.locators.login.phone).type(num);

    // cy.wait(25000); 

    cy.xpath(config.locators.login.login_button).click();

    cy.wait(2000);

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.login.login_button).click();
      }

      else { cy.log('No popup error found.'); }

    });

    ////////////// Logic to check whether popup has appeared or not ///////////

    // cy.xpath(config.locators.popups.not_today).then(($el) => {
    //   if ($el.length) {

    //     cy.xpath(config.locators.popups.not_today).click();
    //   } else {
    //     cy.log('No level up popup');
    //   }

    // cy.xpath(config.locators.popups.deal_popup_image).then(($el) => {
    //   if ($el.length) {

    //     cy.xpath(config.locators.popups.deal_popup_close).click();
    //   } else {
    //     cy.log('No deal popup');
    //   }
    // });
    ///////////////////////////////////////////////////////////////////////  

  }

  check_otp_error(){

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.login.login_button).click();
      }

      else { cy.log('No popup error found.'); }

    });
  }


   check_otp_error_1(){

    cy.get('body').then(($body) => {

      if ($body.find('.Toastify__toast-container.Toastify__toast-container--top-right').height() > 160) {

        cy.xpath(config.locators.channel_popup.delivery_popup_error).should('have.text', 'An OTP has been sent to your registered mobile number. Please wait for up to 90 seconds. If you do not receive the OTP, kindly try again.');
        cy.wait(90000);
        cy.xpath(config.locators.late_login.send_otp).click();
      }

      else { cy.log('No popup error found.'); }

    });
  }

  add_otp(num) {

    cy.xpath(config.locators.login.otp_value_1).type(num[0]);
    cy.xpath(config.locators.login.otp_value_2).type(num[1]);
    cy.xpath(config.locators.login.otp_value_3).type(num[2]);
    cy.xpath(config.locators.login.otp_value_4).type(num[3]);
    //  cy.xpath('').click();
    //  cy.xpath('').should('have.text', 'OTP verified');

  }


  add_your_details(f_name, l_name, email, day, month, year, gender) {

    cy.xpath(this.first_name_focus).click();
    cy.xpath(config.locators.signup.first_name).type(f_name);
    cy.xpath(this.last_name_focus).click();
    cy.xpath(config.locators.signup.last_name).type(l_name);
    cy.xpath(this.email_address_focus).click();
    cy.xpath(config.locators.signup.email_address).type(email);
    cy.xpath(this.birth_focus).click();
    cy.xpath(config.locators.signup.date_of_birth).type(day);
    cy.wait(2000);
    cy.xpath(config.locators.signup.date_of_birth).type(month);
    cy.wait(2000);
    cy.xpath(config.locators.signup.date_of_birth).type(year);

    if (gender == "Male") { cy.xpath(config.locators.signup.male_gender).click(); }

    else if (gender == "Female") { cy.xpath(config.locators.signup.female_gender).click(); }

    else if (gender == "Other") { cy.xpath(config.locators.signup.other_gender).click(); }

    //   driver.findElement(config.locators.signup.submit).click();
    //   driver.findElement(config.locators.signup.close_window).click();
  }


  edit_profile(f_name, l_name, email_value, phone_value, gender_value, dob_value) {

    cy.xpath(config.locators.edit_profile.profile_link).click();
    cy.xpath(config.locators.edit_profile.edit_link).click();
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.first_name).clear();
    cy.xpath(config.locators.edit_profile.first_name).type(f_name);
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.last_name).clear();
    cy.xpath(config.locators.edit_profile.last_name).type(l_name);
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.email_address).clear();
    cy.xpath(config.locators.edit_profile.email_address).type(email_value);
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.phone_number).clear();
    cy.xpath(config.locators.edit_profile.phone_number).type(phone_value);
    cy.wait(3000);
    //   cy.xpath(config.locators.edit_profile.gender_dropdown).click();
    //   cy.xpath(config.locators.edit_profile.gender).select(gender_value);
    cy.wait(3000);
    cy.xpath(config.locators.edit_profile.date_of_birth).type(dob_value);
    //  cy.xpath(config.locators.edit_profile.save_button).click();

  }


  verify_login_status() {

    //   cy.xpath(config.locators.header.user_name).should('have.text', 'Test');

    cy.xpath(config.locators.header.user_name).should('have.text', user_json.profile.first_name);

  }

  logout_user() {

    cy.xpath(config.locators.logout_link.profile_link).click();
    cy.xpath(config.locators.logout_link.logout_button).click();

  }

}

export default Login;

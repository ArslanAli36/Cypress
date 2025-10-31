import Signup from "../pages/signup.cy.js";

describe('Signup Test', () => {

   
    it('Successful SignUp', () => {

      cy.visit("https://tour27.com/signup");
      cy.viewport(1366, 768);
       
      const sign_up = new Signup();

      sign_up.verify_tourist_signup();
      sign_up.verify_first_step();
      sign_up.verify_second_step();
      sign_up.verify_third_step();
      sign_up.verify_fourth_step();

      sign_up.select_country();
      sign_up.enter_number("");
      sign_up.click_continue();
      sign_up.click_login();
      sign_up.verify_error_text();
      sign_up.google_play();
      sign_up.app_store();


    cy.wait(3000);
   
       })


  })

  
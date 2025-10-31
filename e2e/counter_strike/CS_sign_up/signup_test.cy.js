import Signup from "./signup.cy.js";

describe('Signup Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768);

 //   cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});
   
 //   cy.wait(12000);
 //   cy.xpath("/html/body/nav/div/div[3]/button").click();

 //   cy.xpath("/html/body/div[1]/main/section/div/div/div/div[3]/div[1]/a").click();

cy.visit("https://counter-strike-xdi.vercel.app/auth/register/?redirect_url=https%3A%2F%2Fcounter-strike-xdi.vercel.app%2F", {failOnStatusCode: false});

 //   cy.wait(120000);
      const sign_up = new Signup();
    
  //  sign_up.select_gmail();
  //  sign_up.select_linkedin();
  //  sign_up.select_hotmail();
    sign_up.enter_username("Arslan");
    sign_up.enter_email("arslanali_3@hotmail.com");
 // sign_up.select_country_code();
    sign_up.enter_phone("3334341835");
    sign_up.enter_password("123456");
    sign_up.click_show_password();
    sign_up.verify_error_text();
//    sign_up.click_continue();
//    sign_up.click_login();
    cy.wait(60000);
   


       })
  })

  
import Login from "../../brands/kfc/pages/login_page.cy";
const config = require('../../brands/kfc/config.js');
var user_json = require('../../brands/kfc/fixtures/user-config.json');

describe('Login test', () => {

 //   const Login = loadPage('kfc', 'login');
    
    it('Login a user', () => {

      const base_url = config.base_url;

      
      cy.visit(base_url);

      const login_p = new Login();

      cy.wait(5000);

///////////////////////// Logic to check whether popup has appeared or not///////////////////////////////////////////////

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

 /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// 

    //  login_p.popups(base_url);

       cy.wait(2000);
   
       login_p.login(user_json.login.phone);
   
       login_p.add_otp(user_json.login.otp_value);

       cy.wait(8000);
   
      login_p.verify_login_status();
    
    })
  })
  
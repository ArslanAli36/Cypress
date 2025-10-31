import Login from "../brands/kfc/pages/login_page.cy";
const config = require('../brands/kfc/config.js');
var user_json = require('../brands/kfc/fixtures/user-config.json');

describe('check Popup presence and then close it', () => {


  it('check Popup presence and then close it', () => {

    const base_url = config.base_url;

    const login_p = new Login();

    cy.visit(base_url);
    cy.wait(15000);

              
    cy.xpath(config.locators.popups.not_today).then(($el) => {
      if ($el.length) {

        cy.xpath(config.locators.popups.not_today).click();
      } else {
        cy.log('No level up popup');
      }
    });
            
           
    cy.xpath(config.locators.popups.deal_popup_image).then(($el) => {
      if ($el.length) {
            
        cy.xpath(config.locators.popups.deal_popup_close).click();
      } else {
        cy.log('No deal popup');
      }
    });


  })
})

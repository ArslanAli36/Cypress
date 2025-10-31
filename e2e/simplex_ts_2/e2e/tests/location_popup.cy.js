import Login from "../brands/kfc/pages/login_page.cy";
const config = require('../brands/kfc/config.js');
var user_json = require('../brands/kfc/fixtures/user-config.json');

describe('check Popup presence and then close it', () => {


  it('Handling alert in Cypress', () => {


      cy.visit("https://www.w3schools.com/js/tryit.asp?filename=tryjs_alert");
      
      //Running the the code snippet to generate the Popup button
      cy.get('#runbtn').click();
      
      //Accessing the popup button iframe and clicking the popup activation button
      
      cy.xpath('//iframe[@id="iframeResult"]').its('0.contentDocument.body').then(cy.wrap).xpath('//button[text()="Try it"]').click();
      
      //Checking the window alert text
      cy.on('window:alert',(txt)=>{
      //Assertion
      expect(txt).to.contains('I am an alert box!');
      
      });
  })
})

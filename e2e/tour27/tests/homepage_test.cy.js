import Homepage from "../pages/homepage.cy.js";
import search_page from "../pages/search_page.cy.js";
describe('Homepage Test', () => {
   
    it('Verify Homepage content', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://tour27.com");

    cy.wait(7000);

    const homepage = new Homepage();
   // homepage.verify_login();
   // cy.get('#homeBody').scrollTo('top');
    homepage.search_something("arslan");
    cy.wait(3000);
  //  cy.get('#homeBody').scrollTo('top');
    homepage.select_guide();
  //  cy.get('#homeBody').scrollTo('top');
})

        

  })

  
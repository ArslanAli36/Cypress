import Login from "../pages/login.cy.js";  // npx cypress run --reporter mochawesome
import search_page from "../pages/search_page.cy.js";
import tour_page from "../pages/tour_page.cy.js";
import guide_page from "../pages/guide_page.cy.js";
import Homepage from "../pages/homepage.cy.js";

describe('Login Test', () => {

    const ln = new Login();
    const h_page = new Homepage();
    const search_p = new search_page();
    const tour_p = new tour_page();
    const guide_p = new guide_page();
    
   
    it('Search a Guide, Tour etc.', () => {

    cy.viewport(1366, 768);  


    cy.visit("https://tour27.prod.arhamsoft.dev/login");

    cy.wait(3000);

    ln.enter_number("0450364907");
    ln.enter_password("Yakman@15");

    cy.wait(3000);
    ln.click_login();
    
    cy.wait(6000);

    search_p.search_something("Arslan Ali");
    cy.wait(5000);

    search_p.select_guide("Arslan Ali");   
   // cy.wait(6000);

//  search_p.select_group_tour("arslan");

//  search_p.select_tour_worldwide("arslan");

//    cy.wait(4000);





})



})
  
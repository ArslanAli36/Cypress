import Login from "../pages/login.cy.js";
import search_page from "../pages/search_page.cy.js";
import Homepage from "../pages/homepage.cy.js";

describe('Login Test', () => {

    const ln = new Login();
    const search_p = new search_page();
    const h_page = new Homepage();

    it('Login, verify successful login', () => {

        cy.viewport(1600, 900);


        cy.visit("https://tour27.com/login");

        cy.wait(10000);

        ln.user_login('Australia', '0450364907', 'Yakman@15');

        // ln.enter_number("0450364907");
        // ln.enter_password("Yakman@15");
        // cy.wait(3000);
        // ln.click_login();
        // ln.click_forgot_pss();
        // ln.click_google_play();
        // ln.click_app_store();
        // ln.user_not_exist_error_text();
        // ln.invalid_credentials_error_text();


    })


})

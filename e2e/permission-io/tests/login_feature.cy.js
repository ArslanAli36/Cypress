import login_page from "../pages/login_page.cy.js";
import home_page from "../pages/home_page.cy.js";


describe('Login page test cases', () => {
   
    it('Successful login with valid credentials', () => {

    cy.viewport(1350, 900);  

      cy.visit("https://ask.permission.io/");
  //  cy.visit("https://ask.permission.io/ai");
  //  cy.visit("https://ask.permission.io/login?redirect_url=%2Fai"); // login page url

    cy.wait(10000);

    const h_page = new home_page();
    const l_page = new login_page();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(8000);
    l_page.verify_login_success();

    })

    it('Login failure with incorrect credentials', () => {

    cy.visit("https://ask.permission.io/");

    const h_page = new home_page();
    const l_page = new login_page();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna124@");
    l_page.login();
    cy.wait(4000);
    l_page.verify_login_failure();
  //  l_page.verify_email_error();
  //  l_page.verify_pss_error();

    })


    it('Account lockout after multiple failed login attempts', () => {

    cy.visit("https://ask.permission.io/");

    const h_page = new home_page();
    const l_page = new login_page();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);

    l_page.setEmail("arslanapple27@gmail.com");
    l_page.setPassword("12345678");
    
    l_page.login();
    cy.wait(5000);
    
    l_page.login();
    cy.wait(5000);

    l_page.login();
    cy.wait(5000);

    l_page.login();
    cy.wait(5000);
    
    l_page.login();
    cy.wait(5000);
   
    l_page.login();

  //  l_page.verify_too_many_req_error();

    l_page.verify_account_lockout();


    })


})
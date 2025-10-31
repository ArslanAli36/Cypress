import contact_us from "./contact_us.cy.js";


describe('Assets Test', () => {
 
    Cypress.on('uncaught:exception', (err, runnable) => {
        // returning false here prevents Cypress
        // inside the cy.origin() method from failing the test
        return false
      })
    
    it('Add an asset', () => {
       
        cy.viewport(1366, 768);
        cy.visit("https://arhamsoft.u-server.arhamsoft.dev/");
    
        const contact = new contact_us();
        cy.get('.contact-form').scrollIntoView();
        cy.wait(4000);
        contact.select_question("Fixed Project");
        contact.enter_name("Arslan Ali");
        contact.enter_email("arslan.ali.ghost@gmail.com");
    //  contact.enter_country("");
        contact.enter_number("3334341835");
        contact.enter_company("ArhamSoft");
        contact.enter_question("Sample QA question by Arslan Ali");
        contact.select_nda_check();
        contact.submit_form();
        cy.wait(5000);



 })

}) 
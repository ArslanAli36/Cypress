import Homepage from "../pages/homepage.cy.js";
import contact_us from "../pages/contact_us.cy.js";
import careers from "../pages/careers.cy.js";

describe('Test cases', () => {

    const h_page = new Homepage();

    const cont_us = new contact_us();

    const careers_obj = new careers();


    it('Send Message through contact us form', () => {


        cy.viewport(1600, 900);

        cy.visit("https://www.droidor.com/");

        cy.wait(3000);

        h_page.open_contact_us_page();

        cy.wait(15000);

        cont_us.send_message('Arslan', 'Ali', 'arslanali_3@hotmail.com', 'Sample Test Message from Arslan Ali');

        cy.wait(25000);

    })


     it.only('Apply on a job', () => {


        cy.viewport(1600, 900);

        cy.visit("https://www.droidor.com/");

        cy.wait(3000);

        h_page.open_careers_page();

        cy.wait(15000);

        careers_obj.submit_apply_here_form('Arslan','Ali','arslanali_3@hotmail.com','03334341835', 'Android Native Developer','10/29/2025','https://www.linkedin.com/in/arslan-ali-359b4623/');


    })









})

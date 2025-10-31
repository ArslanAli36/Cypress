import simplex from "./simplex.cy.js";

describe('Contact Us Page', () => {

   
    it('Contact Us test', () => {

      cy.visit("https://simplexts.net/");
      
      
      cy.wait(15000);

      cy.viewport(1366, 768);
       
      const contact_us = new simplex();

      contact_us.contact_page();
      
      contact_us.enter_name("Arslan Ali");
      
      cy.wait(2000);
      
      contact_us.enter_email("arslanali_3@hotmail.com");
      
      cy.wait(2000);
      
      contact_us.enter_subject("QA testing");
      
      cy.wait(2000);
      
      contact_us.enter_message("QA testing Assignment for SQA Lead job.");
      
      cy.wait(20000); // this long wait is added to fill the reCaptcha manually. If you want total automation then remove this reCaptcha. 
      
      contact_us.send();
      
      cy.wait(5000);
      
      contact_us.assert_message(); // since error message is coming, we will assert it.
      
      
    })


  })

  
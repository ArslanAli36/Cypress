import Matches from "./matches.cy.js";

describe('Matches Test', () => {
   
    it.only('First test', () => {


    cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});

    cy.xpath("/html/body/nav/div/div[1]/a[2]").click();

    const matches = new Matches();
          matches.select_all_matches();
          matches.select_top_tier();
          matches.select_lan();
          matches.select_event();
   
  

       })
  })

  
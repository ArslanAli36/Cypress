import Teams from "./teams.cy.js";

describe('Teams Test', () => {
   
    it.only('First test', () => {


    cy.visit("https://counter-strike-xdi.vercel.app/teams/", {failOnStatusCode: false});

    const teams = new Teams();
        
          teams.click_all_matches();
          teams.click_last_three_months();
          teams.top_teams();
          teams.all_maps();
  

       })
  })

  
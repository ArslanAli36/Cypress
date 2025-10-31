import Player from "./player.cy.js";

describe('Player Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768); 
    cy.visit("https://counter-strike-xdi.vercel.app/player/", {failOnStatusCode: false});
    cy.wait(12000);
    const player = new Player();
    
       player.click_match_filter();
       player.select_all_matches();
       player.click_time_filter();
       player.click_ranking_filter();
       player.click_map_filter();
       player.select_both_sides();
       player.select_ct_side();
       player.select_t_side();

       })
  })

  
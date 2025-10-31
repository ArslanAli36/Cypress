import Events from "./events.cy.js";

describe('Events Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768);
    cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});

    cy.xpath("/html/body/nav/div/div[1]/a[3]").click();

    const events = new Events();
    
 //    events.select_featured_tab();
 //    events.select_today_tab();
 //    events.select_all_tab();
     
 //    events.select_event_type();
     events.select_prize_pool();
     events.set_prize_pool_input();
     
//     events.click_attending_teams();
//     events.team_search_input('sample team');

//     events.click_attending_player();
//     events.player_search_input('sample player');

       })
  })

  
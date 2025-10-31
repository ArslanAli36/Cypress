import Home from "./home.cy.js";

describe('Home Test', () => {
   
    it.only('First test', () => {


    cy.visit("http://counter-strike-xdi.vercel.app/", {failOnStatusCode: false});

    const home = new Home();
    
     home.select_more_news();
  
    // previous news

    home.select_news_title();
    home.select_sports();
    home.select_football();
    home.select_about_matches();
    home.next_slide();
    home.previous_slide();

       })
  })

  
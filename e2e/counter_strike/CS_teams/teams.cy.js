class Teams {

    
    all_matches =   "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[1]";
    last_3_months = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[2]";
    top_teams =     "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[3]";
    all_maps =      "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[4]";

    // Filters
    event_type = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div/div[2]/div[1]";
    prize_pool = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div/div[2]/div[2]";
    attending_teams = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div/div[2]/div[3]";
    attending_player = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div/div[2]/div[4]";

    click_all_matches(){
        cy.xpath(this.all_matches).click();
  
     }
  
    click_last_three_months(){
        
        cy.xpath(this.last_3_months).click();

    }

    click_top_teams(){

        cy.xpath(this.top_teams).click(); 
    }
   
    click_all_maps(){

        cy.xpath(this.all_maps).click(); 
   }
     
}

export default Teams;







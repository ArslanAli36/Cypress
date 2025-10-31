class Player {

    
    match_filter = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[1]/div[2]";
    all_matches = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[1]/div[2]/div[2]/div/div/div[1]/div";
    time_filter = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[2]/div[2]";
    ranking_filter = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[3]/div[2]";
    map_filter = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[4]/div[2]";
    both_sides = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[2]/div/ul/li[1]/a";
    CT_side = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[2]/div/ul/li[2]/a";
    T_side = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[2]/div/ul/li[3]/a";
   

    click_match_filter(){
        cy.xpath(this.match_filter).click();
  
     }
    select_all_matches(){
       
        cy.xpath(this.all_matches).click();

    }
  
    click_time_filter(){
         
        cy.xpath(this.time_filter).click();

    }

    click_ranking_filter(){
       
        cy.xpath(this.ranking_filter).click();
    }
    click_map_filter(){

        cy.xpath(this.map_filter).click();
    }

    select_both_sides(){

        cy.xpath(this.both_sides).click();
    }

    select_ct_side(){

        cy.xpath(this.CT_side).click();
    }

    select_t_side(){
        cy.xpath(this.T_side).click();
    }
}

export default Player;
class Events {

    
    featured_tab = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[2]/div/div[1]";
    today_tab = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[2]/div/div[2]";
    all_tab = "/html/body/div[1]/main/section/div/div[1]/div/div[2]/div[1]/div[2]/div/div[3]";
    
    // Filters
   
    event_type = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[1]";
    prize_pool = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[2]";
    prize_pool_input = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div/div/div/input";
    prize_pool_input_2 = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div/div/input[2]";
    attending_teams = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[3]";
    team_search = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[3]/div[2]/div[2]/div/div/div[1]/input";
    attending_player = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[4]";
    player_search = "/html/body/div[1]/main/section/div/div[1]/div/div[1]/div[2]/div[2]/div[4]/div[2]/div[2]/div/div/div[1]/input";

    select_featured_tab(){
        cy.xpath(this.featured_tab).click();
  
     }
  
     select_today_tab(){
        cy.xpath(this.today_tab).click();
  
     }
    
     select_all_tab(){
        cy.xpath(this.all_tab).click();
  
     } 

     select_event_type(){
        cy.xpath(this.event_type).click();

     }

     select_prize_pool(){

        cy.xpath(this.prize_pool).click();
     }
 
     set_prize_pool_input(){

        cy.xpath(this.prize_pool_input).invoke( 'val', 700000).trigger('change');

     }
     
     click_attending_teams(){
        cy.xpath(this.attending_teams).click();

     }

     click_attending_player(){
     
        cy.xpath(this.attending_player).click();
     }

     team_search_input(input){
   
        cy.xpath(this.team_search).type(input);
     }

     player_search_input(input){
       
        cy.xpath(this.player_search).type(input);
     }

}
export default Events;
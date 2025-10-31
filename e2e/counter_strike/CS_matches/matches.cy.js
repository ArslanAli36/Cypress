class Matches {

    
    all_matches = "/html/body/div[1]/main/section/div/div[1]/div[1]/div[3]/div[2]/div/div[1]/button[1]";
    top_tier = "/html/body/div[1]/main/section/div/div[1]/div[1]/div[3]/div[2]/div/div[1]/button[1]";
    lan = "/html/body/div[1]/main/section/div/div[1]/div[1]/div[3]/div[2]/div/div[1]/button[3]";
    event = "/html/body/div[1]/main/section/div/div[1]/div[1]/div[3]/div[2]/div/div[1]/button[4]";
   

    select_all_matches(){
        cy.xpath(this.all_matches).click();
  
     }
    
     select_top_tier(){
        cy.xpath(this.top_tier).click();
  
     }

     select_lan(){
        cy.xpath(this.lan).click();
  
     }

     select_event(){
        cy.xpath(this.event).click();
  
     }

  
}
export default Matches;
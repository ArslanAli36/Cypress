class Home {

    
    more_news_link = "/html/body/div[1]/main/section/div/div[2]/button";
    news_title_link = "/html/body/div[1]/main/section/div/div[2]/div[4]/div[2]/div[1]/div[1]/a";
    sports_link = "/html/body/div[1]/main/section/div/div[2]/div[4]/div[4]/div[1]/div[1]/a";
    football_link = "/html/body/div[1]/main/section/div/div[2]/div[4]/div[5]/div[1]/div[1]/a";
    about_matches_link = "/html/body/div[1]/main/section/div/div[2]/div[4]/div[6]/div/div/div/a";
    next_slide_button = "/html/body/div[1]/main/section/div/div[1]/div/div[3]/div[2]/div[2]/button[2]";
    previous_slide_button = "/html/body/div[1]/main/section/div/div[1]/div/div[3]/div[2]/div[2]/button[1]";

    select_more_news(){
        cy.xpath(this.more_news_link).click();
  
     }
  
     select_news_title(){

        cy.xpath(this.news_title_link).click();
     }
  
     select_sports(){
        
        cy.xpath(this.sports_link).click();

    }

    select_football(){
        
        cy.xpath(this.football_link).click();

    }

    select_about_matches(){
          
        cy.xpath(this.about_matches_link).click();

    }

    next_slide(){
          
        cy.xpath(this.next_slide_button).click();

    }

    previous_slide(){
          
        cy.xpath(this.previous_slide_button).click();

    }



}
export default Home;
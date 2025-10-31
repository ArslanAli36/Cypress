class tour_page {

    
    guide_rate = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/h1";
    
    guide_name = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[2]/div[1]/a/h1";
    
    request_tour_button = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[2]/div[1]/a";
    
    tour_name = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[1]/h1";

    more_by_guide = "//*[@id='homeBody']/div/div[1]/div[1]/div[3]/div/div/div[1]/div/a/h1";
    
    popular_tours = "//*[@id='homeBody']/div/div[1]/div[1]/div[4]/div/div/div[1]/div/a/h1";



   request_tour(){
    
    cy.xpath(this.request_tour_button).click();
    
   }
   

}

export default tour_page;
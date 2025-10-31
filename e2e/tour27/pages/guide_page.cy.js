class guide_page {

    guide_rate = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div/h1";
    
    guide_name = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/a/h1";
    
    send_message = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]";
    
    request_tour_button = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[2]/div[1]/a";
                           
    
    tour_1 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[1]/div/a/h1";
    tour_2 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[2]/div/a/h1";
    tour_3 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[3]/div/a/h1";
    tour_4 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[4]/div/a/h1";
    tour_5 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[5]/div/a/h1";
    tour_6 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[6]/div/a/h1";
    tour_7 = "//*[@id='homeBody']/div/div[1]/div[1]/div[2]/div[1]/div[3]/div/div[7]/div/a/h1";

   
    request_tour(){
    
    cy.xpath(this.request_tour_button).click();
    
   }
   

}

export default guide_page;
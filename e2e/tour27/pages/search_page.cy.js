class search_page {


    search_dropdown = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[1]/div/div[1]/label/iconify-icon";
         search_all = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[1]/div/div[1]/ul/li[1]/button";

     search_input = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/input";
    search_button = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/a";
    
    tour_guide_name = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[2]/div[2]/div/a[1]/div/div[2]/div[1]/h1";
                       //*[@id="homeBody"]/div/div[1]/div[1]/div/div[2]/div[2]/div/a[2]/div/div[2]/div[1]/h1
 
    tour_guide_link = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[2]/div[2]/div/a[1]";
                       //*[@id="homeBody"]/div/div[1]/div[1]/div/div[2]/div[2]/div/a[2]

    
    group_tours_name = "";
    group_tours_link = "";
    group_tours_guide_name = "";

    
    tours_worldwide_name = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[4]/div[2]/div/div/div/a/h1";
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[1]/div/a/h1
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[2]/div/a/h1
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[3]/div/a/h1

    tours_worldwide_link = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[4]/div[2]/div/div/div/a";
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[1]/div/a
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[2]/div/a
                            //*[@id="homeBody"]/div/div[1]/div[1]/div/div[4]/div[2]/div/div[3]/div/a
                            
    tours_worldwide_guide_name = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[4]/div[2]/div/div/div/div[1]/div[2]/span";
                                  
    
   search_something(search_text){
    cy.xpath(this.search_input).type(search_text);
    cy.xpath(this.search_button).click();
   }
   
 
   select_guide(search_text){
    
 //   cy.xpath("//h1[text()='"+search_text+"' and @class = 'font-semibold']").click();
 //   cy.xpath("//*[text()='"+search_text+"']").click();
    cy.xpath("//h1[contains(text(),'"+search_text+"') and @class = 'font-semibold']").click();

    }
 

select_group_tour(search_text){
    

  cy.xpath("//h1[contains(text(),'"+search_text+"') and @class = 'font-semibold']").click();
    
   }

   select_tour_worldwide(search_text){

  cy.xpath("//h1[contains(text(),'"+search_text+"') and @class = 'font-semibold']").click();
   
  }

  }


export default search_page;
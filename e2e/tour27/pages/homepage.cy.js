class Homepage {


    home = "//*[@id='top']/div[2]/div/a[1]";
    
    destinations = "//*[@id='top']/div[2]/div/a[2]"; 
            
    guides = "//*[@id='top']/div[2]/div/a[3]";
    
    roaming_guides = "//*[@id='top']/div[2]/div/a[4]";

    how_it_works = "//*[@id='top']/div[3]/a";

    header_login = "//*[@id='top']/div[3]/div/a[1]";

    header_signup = "//*[@id='top']/div[3]/div/a[2]";


    full_name= "//*[@id='top']/div[3]/div/div/label/h1";
    
    drop_down= "//*[@id='top']/div[3]/div/div";

    drop_down_1="//*[@id='top']/div[3]/div/div/label";
    
    profile= "//*[@id='top']/div[3]/div/div/ul/li[1]/a";
    
    dashboard = "//*[@id='top']/div[3]/div/div/ul/li[2]/a";
    
    logout = "//*[@id='top']/div[3]/div/div/ul/li[3]/button";
    
    search_input= "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/input";
    
    search_button = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/a";

    previous_week = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/div[2]/button[1]";

        next_week = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/div[2]/button[2]";
    
    upcoming_tours_view_all = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/div[4]/a";

    
    free_tours ="//*[@id='top']/div[2]/div/label/p";
    
    tours ="//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[1]/div[1]/div/iconify-icon";
    
    group_tours = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[1]/div[2]/div/iconify-icon";
    
    roaming_guides_2 = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[1]/div[3]/div/iconify-icon";
    
    customized_tours="//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[1]/div[4]/div/iconify-icon";

    search_dropdown = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[1]/div/div[1]/label/iconify-icon";
    
    search_all = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[1]/div/div[1]/ul/li[1]/button";
 
//  search_input= "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/div/input";

//  search_button = "//*[@id='homeBody']/div/div[1]/main/div[1]/div/div/div[2]/a";

    top_sites_worldwide_1 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[1]/div/a";
    top_sites_worldwide_2 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[2]/div/a";
    top_sites_worldwide_3 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[3]/div/a";
    top_sites_worldwide_4 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[4]/div/a";
    
    top_site_name_1 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[1]/div/a/h1";
    top_site_name_2 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[2]/div/a/h1";
    top_site_name_3 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[3]/div/a/h1";
    top_site_name_4 = "//*[@id='homeBody']/div/div[1]/main/div[4]/div/div/div[4]/div/a/h1";

    top_guides_worldwide_1 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[1]/div/div[1]/div[1]/a";
    top_guides_worldwide_2 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[2]/div/div[1]/div[1]/a";
    top_guides_worldwide_3 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[3]/div/div[1]/div[1]/a";
    top_guides_worldwide_4 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[4]/div/div[1]/div[1]/a";
    
    top_guide_name_1 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[1]/div/div[1]/div[1]/a/h1";
    top_guide_name_2 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[2]/div/div[1]/div[1]/a/h1";
    top_guide_name_3 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[3]/div/div[1]/div[1]/a/h1";
    top_guide_name_4 = "//*[@id='homeBody']/div/div[1]/main/div[5]/div/div/div[4]/div/div[1]/div[1]/a/h1";

    
    tour_guide_1 = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[2]/div[2]/div/a[1]";
    
    tour_guide_2 = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[2]/div[2]/div/a[2]";

    group_tours_worldwide_1 = "";
    
    group_tours_worldwide_1_link = "";
    
    tours_worldwide_1 = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[4]/div[2]/div/div";
    
    tours_worldwide_1_link = "//*[@id='homeBody']/div/div[1]/div[1]/div/div[4]/div[2]/div/div/div/a";
    
    tours_worldwide_2 = "";



   select_dashboard(){

    cy.xpath(this.drop_down_1).click();
    cy.xpath(this.dashboard).click();

   } 
    
   search_something(search_text){
    cy.xpath(this.search_input).type(search_text);
    cy.xpath(this.search_button).click();
   }
   
   select_guide(){
    
    cy.xpath(this.tour_guide_1).click();
    
   }
   
   select_group_tours(){
    
    cy.xpath(this.group_tours_worldwide_1_link).click();
    
   }
   select_tours_worldwide(){
    
    cy.xpath(this.tours_worldwide_1_link).click();
    
   }
   
   verify_login(){

     cy.xpath(this.first_name).should('have.text', '');
     cy.xpath(this.last_name).should('have.text', '');
     cy.xpath(this.profile_text).should('have.text', 'Profile');
     cy.xpath(this.dashboard_text).should('have.text', 'Dashboard');
     cy.xpath(this.logout_link).should('have.text', 'Logout');
     cy.xpath(this.profile_pic).should('have.text', '');
   }
     

}

export default Homepage;
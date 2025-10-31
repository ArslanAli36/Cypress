class dashboard {

    search_input = "//*[@id='searchInput']";
    
    dashboard = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[1]";
    
    messages = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[2]";
    
    bookings = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[3]";
    
    roaming_guide_tours = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[4]";
    
    customized_tours = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[5]";
    
    history = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[6]";
    
    favorite_guides ="//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[7]";
    
    affiliate_portal="//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[8]";
    
    forum ="//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[9]";
    
    store = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[10]";
    
    gift_cards = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[11]";
    
    payments = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[12]";
    
    conflicts ="//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[13]";
    
    profile = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[14]";
    
    support_tickets = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/div/a[1]";

   
    perform_search(search_value){
    
    cy.xpath(this.search_input).type(search_value);
    
   }
   
   select_dashboard(){
    
    cy.xpath(this.dashboard).click();
    
   }

   select_messages(){
    
    cy.xpath(this.messages).click();
    
   }

   select_bookings(){
    
    cy.xpath(this.bookings).click();
    
   }

   





}

export default dashboard;
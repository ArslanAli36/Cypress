class request_tour {

    
    tour_name = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[1]/div/h1";

    date_calendar = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div/span/img";
    date_1 = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div/input";
    date_2 = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div/p";
    
    start_time_icon = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/span/iconify-icon";

    start_time_hr = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div/div/div[2]/select[1]";
    
    start_time_min = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div/div/div[2]/select[2]";
    
    end_time_icon = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/span/iconify-icon";

    end_time_hr = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/div[2]/div/div/div[2]/select[1]";
    
    end_time_min = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/div[2]/div/div/div[2]/select[2]";
    
    private = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[2]/div/p[1]";
    
    group = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[2]/div/p[2]";

    max_part = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div/input";

    description = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[3]/textarea";
    
    request = "//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/a";

   
select_date(){
    
   // cy.xpath(this.date_calendar).click();
 //   cy.xpath("//*[@id='homeBody']/div/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div/span").click();
 //   cy.xpath(this.date_1).invoke('attr', 'value', '2025-03-10');
   // cy.xpath(this.date_2).invoke('attr', 'value', date_value);
    
   }
   
select_start_time(hour, min){

    cy.xpath(this.start_time_icon).click();
    cy.xpath(this.start_time_hr).select(hour);
    cy.xpath(this.start_time_min).select(min);

}

select_end_time(hour, min){

    cy.xpath(this.end_time_icon).click();
    cy.xpath(this.end_time_hr).select(hour);
    cy.xpath(this.end_time_min).select(min);
}

select_tour_type(){

    cy.xpath(this.private).click();
//    cy.xpath(this.group).click();

}

select_max(){

    cy.xpath(this.max_part).type();

}

enter_description(text_input){

    cy.xpath(this.description).click();
    cy.xpath(this.description).type(text_input);
}

send_request(){

    cy.xpath(this.request).click();
}

}

export default request_tour;
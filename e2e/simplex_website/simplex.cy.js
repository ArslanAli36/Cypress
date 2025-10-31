class simplex {

    
    contact_us_button = "//*[@id='masthead']/div/header[1]/div[2]/div/div/header/div/div[3]/div/div/div/div/a";

    contact_form = "//*[@id='contact']/div/div[2]/div[2]";
    
    name_input="//*[@id='wpcf7-f79-o1']/form/div[2]/div[1]/p/span/input";
    
    email_input="//*[@id='wpcf7-f79-o1']/form/div[2]/div[2]/p/span/input";
    
    subject_input="//*[@id='wpcf7-f79-o1']/form/div[3]/p/span/input";
    
    message_input="//*[@id='wpcf7-f79-o1']/form/div[4]/p/span/textarea";
    
    send_message = "//*[@id='send-msg']";

    response_message = "//*[@id='wpcf7-f79-o1']/form/div[7]";
  
   
contact_page(){

  cy.xpath(this.contact_us_button).click();

  cy.xpath(this.contact_form).scrollIntoView();

}

enter_name(name){

  cy.xpath(this.name_input).type(name);

}

enter_email(email){

  cy.xpath(this.email_input).type(email);

}

enter_subject(subject){

  cy.xpath(this.subject_input).type(subject);

}

enter_message(message_text){

  cy.xpath(this.message_input).clear();
  
  cy.xpath(this.message_input).type(message_text);

}

send(){

  cy.xpath(this.send_message).click();

}


assert_message(){

  cy.xpath(this.response_message).should('have.text', 'There was an error trying to send your message. Please try again later.');

}



}

export default simplex;
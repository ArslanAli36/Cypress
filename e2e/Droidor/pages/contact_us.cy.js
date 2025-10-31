class Contact_us {

    first_name= "//*[@id='input_comp-lksaohiq']";

    first_name_id = "#input_comp-lksaohiq";
    
    last_name= "//*[@id='input_comp-lksaohiu2']";

    last_name_id = "#input_comp-lksaohiu2";

    email = "//*[@id='input_comp-lksaohiy1']";

    email_id = "#input_comp-lksaohiy1";

    message = "//*[@id='textarea_comp-lksaohj22']";

    message_id = "#textarea_comp-lksaohj22";

    send_button = "//*[@id='comp-lksaohj81']/button";
 


   send_message(first_value, last_value, email_value, message_value){

    cy.xpath(this.first_name).type(first_value);
    cy.xpath(this.last_name).type(last_value);
    cy.xpath(this.email).type(email_value);
    cy.xpath(this.message).type(message_value);
    
    // cy.get(this.first_name_id).type(first_value);
    // cy.get(this.last_name_id).type(last_value);
    // cy.get(this.email_id).type(email_value);
    // cy.get(this.message_id).type(message_value);
    
    
    cy.xpath(this.send_button).click();
   

   } 



}

export default Contact_us;
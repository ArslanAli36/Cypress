class permission_agent {

    
    permission_agent_tab = "//*[@id='root']/div/div/div/div[1]/div/div/div[2]/ul/li[1]/a";
     AI_heading = "//*[@id='root']/div/div/div/div[2]/div[1]/div[1]/div[1]/div/h3";
     permission_agent_heading = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[1]/div/div[2]/h3";

     business_option = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[2]/div[1]";
          car_option = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[2]/div[2]";
entertainment_option = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[2]/div[3]";
      fashion_option = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[2]/div[4]";
         food_option = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[2]/div[5]";
     continue_button = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[2]/div/div/div/div[3]/div/div/div/div[2]/div/div[3]/button";
     chat_interface = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div";
     message_input = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[3]/div/div[1]/div/input";
     send_message_link = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div/div[3]/div/div[2]/button";

          first_input_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[1]/div/div[1]/p";
       first_response_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[1]/div/div[1]/p";

         second_input_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[3]/div/div[1]/p";
      second_response_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[4]/div/div[1]/p";
 
          third_input_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[5]/div/div[1]/p";
       third_response_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[6]/div/div[1]";

        input_text_timestamp = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[1]/div/div[2]/span";
     response_text_timestamp = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[2]/div/div[2]/span";
                                //*[@id="root"]/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[3]/div/div[3]/span
   
   
   select_option(){

        cy.xpath(this.car_option).click();
        cy.xpath(this.continue_button).click();
    }

   send_message(message_text){

      cy.xpath(this.message_input).type(message_text);
      cy.xpath(this.send_message_link).click();
   }
   
   verify_placeholder_text(){

     cy.xpath(this.message_input).invoke('attr', 'placeholder').should('have.text', 'Type your message...');
   }

   validate_timestamps(){

   //  cy.xpath(this.input_text_timestamp).should('', '');
   //  cy.xpath(this.response_text_timestamp).should('', '');

     cy.xpath(this.input_text_timestamp).invoke('text').then((timestampText) => {
      
      expect(timestampText).to.match(/([0-1][0-2]):([0-5][0-9]) ([AP]M)/);

    });

    cy.xpath(this.response_text_timestamp).invoke('text').then((timestampText) => {

      expect(timestampText).to.match(/([0-1][0-2]):([0-5][0-9]) ([AP]M)/);

    });

   }

    verify_headings_text(){

     cy.xpath(this.AI_heading).should('have.text', 'AI');
     cy.xpath(this.permission_agent_heading).should('have.text', 'Permission Agent');

   }


   verify_chat_interface(){

      cy.xpath(this.chat_interface).should('be.visible');

   }
 

}

export default permission_agent;
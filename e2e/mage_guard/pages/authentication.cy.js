class authentication {

    
  
    key_input_0 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-0']";
    key_input_1 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-1']";
    key_input_2 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-2']";
    key_input_3 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-3']";
    key_input_4 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-4']";
    key_input_5 = "//*[@id='cf325d9f-2978-42d8-bbeb-47ea85475e57-5']";


    verify_button = "//*[@id='root']/div[2]/div/form/div[1]/button";



    enter_key_value(){

      cy.wait(60000);

   //   cy.get(this.key_input_0).type();
 
      cy.xpath(this.verify_button).click();

   }

  
   
     

}

export default authentication;
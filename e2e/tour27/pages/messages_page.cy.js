class messages_page {


       messages_tab = "//*[@id='__next']/div[2]/div/div[1]/div/div[1]/div/div/div[2]/ul/a[2]";
         
         chat_tab_1 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[1]";
         chat_tab_2 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[2]";
         chat_tab_3 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[3]";
        
        user_name_1 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[1]/div[2]/h1";
        user_name_2 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[2]/div[2]/h1";
        user_name_3 = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[3]/div[2]/h1";
      
      message_input = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[2]/div[3]/div/div/div/textarea";
       send_msg = "//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[2]/div[3]/div/a";
         
 
 
 
  select_messages_tab(){

   cy.xpath(this.messages_tab).click();
 }


 
 select_chat_tab(search_text){


  cy.xpath("//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div").scrollIntoView();

      for(let i=1;i<=3;i++){
 
       cy.xpath("//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div["+i+"]/div[2]/h1").then(($g_name) => {

         let user_name = $g_name.text()
         cy.log(user_name);
    
      if(user_name == search_text )
             
          {
            cy.xpath("//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div["+i+"]").click();
            
          }
      })     
   }


  }


//  if(cy.xpath("//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[1]/div[2]/h1").contains( user_name ))
               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[1]/div[2]/h1
               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[2]/div[2]/h1
               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[3]/div[2]/h1

               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[1]/div[2]/h1
               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[2]/div[2]/h1
               //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[3]/div[2]/h1
//  {
//    cy.xpath("//*[@id='__next']/div[2]/div/div[1]/div/div[2]/div[1]/div/div[1]/div[3]/div[4]").click();
    
              //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[1]
              //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[2]
              //*[@id="__next"]/div[2]/div/div[1]/div/div[2]/div[1]/div/div/div[3]/div[3]

write_message(message_text){
  
  cy.xpath(this.message_input).type(message_text);
}


send_message(){
  
  cy.xpath(this.send_msg).click();

}


}

export default messages_page;
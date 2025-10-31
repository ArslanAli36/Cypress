class Customers {

     row_path = "//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[1]";
              // //*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[4]
   
    name_path = "//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[1]/td[2]";
              // //*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[4]/td[2]   
   email_path = "//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[1]/td[3]";

      archive = "";
       active = "";
   login_path = "//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr[1]/td[6]/button";



   select_customer(name){
     
       let i = 1 ;

   
      if(cy.xpath("//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr["+i+"]/td[2]").contains(name))
       

       {   
         cy.xpath("//*[@id='layout-wrapper']/div[2]/div/div/div[2]/div/div/div/div[1]/div[2]/div/div/table/tbody/tr["+i+"]/td[6]/button").click();
       }
         
      else {
      
         i++;
         }    
      }
    }




export default Customers;
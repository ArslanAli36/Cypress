class search_asset {

    
    assets_link= "//*[@id='#kt_aside_menu']/div[4]/span/span[2]";
    
    list_of_assets = "//*[@id='#kt_aside_menu']/div[4]/div/div[1]/a";

    add_an_asset = "//*[@id='kt_content_container']/div/div[2]/div[2]/div[2]/button[3]";
      
    view_asset = "//*[@id='kt_table_users']/tbody/tr[1]/td[8]/a";
    

    click_assets_link(){
          
        cy.xpath(this.assets_link).click();
    
      }
    
    click_list_of_assets(){
          
        cy.xpath(this.list_of_assets).click();
    
      }
    
    click_view_asset(){
          
        cy.xpath(this.view_asset).click();
    
      }

    search_asset(asset_tag){   //https://www.tutorialspoint.com/cypress/cypress_web_tables.htm
        

        let i;
        let tag_value;
        for(i=1; i<5; i++){



       //  https://stackoverflow.com/questions/65216932/cypress-get-an-array-of-webelements
       //  https://www.w3schools.com/jsref/jsref_includes.asp

    
     //   tag_value = cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[3]").should('contain', asset_tag) // working

        tag_value = cy.xpath("//*[@id='kt_table_users']/tbody/tr["+i+"]/td[3]");
           
           if( tag_value.includes(asset_tag)){

        cy.xpath("//*[@id='kt_table_users']/tbody/tr["+i+"]/td[8]/a").click();
        break;
      
      }
        else continue;
   
        }  
   
  
    
}
}

    
export default search_asset;
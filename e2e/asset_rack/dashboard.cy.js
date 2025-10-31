class dashboard {

    
    profile_link_header = "//*[@id='kt_header']/div[2]/div/div[2]/div/div/span";
    profile_link = "//*[@id='#kt_aside_menu']/div[2]/span/span[2]";
    dashboard_link = "//*[@id='#kt_aside_menu']/div[3]/a";
    assets_link= "//*[@id='#kt_aside_menu']/div[4]/span/span[3]";
    lists_link = "";
    setup_link = "";
    tools_link = "";
    advanced_link = "";



    click_profile_link_header(){
      
      cy.xpath(this.profile_link_header).click();

    }

    click_profile_link(){
      
        cy.xpath(this.profile_link).click();
  
      }
    
      click_dashboard_link(){

      cy.xpath(this.dashboard_link).click();

 }
     
      verify_name(name){
 
       cy.get(".d-block.text-break.pre-line").should('contain', name); 

}

    verify_role(title){
 
      cy.get(".d-block.text-break.pre-line.text-gray-600.fw-bold.fs-8").should('contain', title); 

}
     
     verify_assets(no_of_assets){
 
      cy.get(".col-form-label.fw-bold.fs-6.text-gray-900").should('contain', no_of_assets); 

   }
 
 
     verify_users(no_of_users){

      cy.get(".col-form-label.fw-bold.fs-6.text-gray-900").should('contain', no_of_users); 

     }
     

     verify_employees(no_of_employees){

      cy.get(".col-form-label.fw-bold.fs-6.text-gray-900").should('contain', no_of_employees); 

     }
   
}

export default dashboard;
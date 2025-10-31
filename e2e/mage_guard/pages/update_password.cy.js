class update_password {

    
  
    current_pss = ":r2:";
    current_pss_xpath = "//*[@id=':r2:']";
    new_pss = ":r3:";
    new_pss_xpath = "//*[@id=':r3:']";
    confirm_pss = ":r4:";
    confirm_pss_xpath = "//*[@id=':r4:']";
    
    update_button = "//*[@id='root']/div[2]/div/form/button";



    update_pss(curr_pss, n_pss, con_pss){

      cy.xpath(this.current_pss_xpath).type(curr_pss);
      cy.xpath(this.new_pss_xpath).type(n_pss);
      cy.xpath(this.confirm_pss_xpath).type(con_pss);
      cy.xpath(this.update_button).click();

   }

  
   
     

}

export default update_password;
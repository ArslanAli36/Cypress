class home_page {

 
  popup_window = "/html/body/div[3]/div/div";

  popup_close_button = "/html/body/div[3]/div/div/div[1]/button";


  popups() {

  
    ////////////// Logic to check whether popup has appeared or not ///////////

   
    cy.get('body').then(($body) => {
      
      if ($body.find('.modal-content').length) {

        cy.xpath(this.popup_close_button).click();
    
      } 
      
      else {
      
        cy.log('No Popup');
      
      }

  })


}
}

export default home_page;

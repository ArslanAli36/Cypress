class Homepage {

    header_careers= "//*[@id='comp-knebed6b6']/a";
    
    header_contact_us= "//*[@id='comp-knd86aci']/a";


   open_careers_page(){

    cy.xpath(this.header_careers).click();
   

   } 

   open_contact_us_page(){

     cy.xpath(this.header_contact_us).click();

   }  

}

export default Homepage;
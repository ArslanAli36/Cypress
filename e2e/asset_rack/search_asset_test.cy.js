import search_asset from "./search_asset.cy.js";
import Login from "./login.cy.js";

describe('Assets Test', () => {
   
   
  beforeEach(function() {
       
   cy.viewport(1366, 768);
    
   cy.visit("https://assets.arhamsoft.dev/auth");

   const ln = new Login();
   
   ln.enter_email("arslan.ali.ghost@gmail.com");
   ln.enter_password("Arslanali127@");
   ln.login();
   cy.wait(5000);
   
  }) 
   
   it('Search an asset', () => {

    const asset = new search_asset();
    
    asset.click_assets_link();
    asset.click_list_of_assets();
    asset.search_asset("1122");
    cy.wait(4000);
 
  
   })

})

  
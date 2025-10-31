import list_of_assets from "./list_of_assets.cy.js";
import Login from "./login.cy.js";

describe('Assets Test', () => {
   
   
  beforeEach(function() {
       
   cy.viewport(1366, 768);
    
   cy.visit("https://assets.arhamsoft.dev/auth");

  // Disable CAPTCHA for the duration of the test
  //  cy.intercept('POST', '/recaptcha/api2/anchor?ar=1&k=6LfyMjAqAAAAAKRiw2Xnhbgr7bgTKJZEQDv0WeQJ&co=aHR0cHM6Ly9hc3NldHMuYXJoYW1zb2Z0LmRldjo0NDM.&hl=en&type=image&v=-ZG7BC9TxCVEbzIO2m429usb&theme=light&size=normal&badge=bottomright&cb=rzm9ebxfvs1h', (req) => {
  //       req.reply({ captchaPassed: true });
  //     });

   const ln = new Login();
   
   ln.enter_email("arslan.ali.ghost@gmail.com");
   ln.enter_password("Arslanali127@");
   cy.wait(30000);
   ln.login();
  
   



 
 }) 
   
  
  it.only('View an asset', () => {

    const list_assets = new list_of_assets();
    
    list_assets.click_assets_link();
    list_assets.click_list_of_assets();
    cy.wait(3000);
    
    list_assets.search_asset_1("32323");
    
    // list_assets.click_view_asset();

  
     })


   it('Change number of entries per page', () => {

    const list_assets = new list_of_assets();
    
    list_assets.click_assets_link();
    list_assets.click_list_of_assets();
    cy.wait(4000);
    list_assets.select_entries("25");
    // list_assets.click_search_criteria();
    // list_assets.click_export_to_excel();
    // list_assets.click_add_asset();
    // list_assets.click_setup_column();
    // list_assets.click_select_all_checkboxes();
    // list_assets.click_view_asset();
    // list_assets.click_scan_asset();
  
     })
   
    
      //  it('Scan an asset', () => {

      //   const list_assets = new list_of_assets();
        
      //   list_assets.click_assets_link();
      //   list_assets.click_list_of_assets();
      //   cy.wait(9000);
        
      //   list_assets.search_asset("Sample ID 2");
        
      //   // list_assets.click_scan_asset();
    
      
      //    })



})

  
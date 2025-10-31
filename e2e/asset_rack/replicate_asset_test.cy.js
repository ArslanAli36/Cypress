import replicate_asset from "./replicate_asset.cy.js";
import Login from "./login.cy.js";

describe('Replicate Asset Test', () => {
   
    
  beforeEach(function() {
       
    cy.viewport(1366, 768);
    cy.visit("https://assets.arhamsoft.dev/auth");

    const ln = new Login();
    ln.enter_email("arslan.ali.ghost@gmail.com");
    ln.enter_password("Arslanali127@");
    ln.login();
    cy.wait(5000);

 })

  
  it('Replicate asset', () => {

    const rep_asset = new replicate_asset();
  
    rep_asset.click_assets();
    rep_asset.click_list_assets();
    rep_asset.click_view_asset();
    rep_asset.click_more_actions();
    rep_asset.select_replicate_option();
    rep_asset.replicate_single();
    // rep_asset.replicate_multiple();
    rep_asset.click_replicate_button();
    rep_asset.enter_asset_tag_id("1122");
    rep_asset.click_submit();
    rep_asset.click_view_asset_popup();
    rep_asset.click_list_assets();

})
  
      
  it('Same Asset ID error', () => {

     const rep_asset = new replicate_asset();
      
        rep_asset.click_assets();
        rep_asset.click_list_assets();
        rep_asset.click_view_asset();
        rep_asset.click_more_actions();
        rep_asset.select_replicate_option();
        rep_asset.replicate_single();
        // rep_asset.replicate_multiple();
        rep_asset.click_replicate_button();
        rep_asset.enter_asset_tag_id("1122");
        rep_asset.click_submit();
        cy.xpath("//*[@id='8']/div[1]/div[2]").should('have.text', 'This Asset Tag ID is already in use!');
      
    
  })
      










      })

  
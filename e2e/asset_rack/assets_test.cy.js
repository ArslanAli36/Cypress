import assets from "./assets.cy.js";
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
    
   
    it('Add an asset', () => {

    const asset = new assets();
    
    asset.click_assets_link();
    asset.add_asset();
    asset.enter_description("Sample Description for QA testing");
    asset.enter_purchased_from("Sample shop");
    asset.enter_asset_tag_id("Sample ID");
    asset.enter_brand("quality Assurance");
    asset.enter_purchase_date("2024-10-10");
    asset.enter_model("Sample Model");
    asset.enter_cost("100");
    asset.enter_serial_no("QA-1");
    asset.enter_ram("32 GB");
    asset.enter_stands("2");
    asset.enter_storage("512 GB");
    asset.enter_batteries("Sample battery");
    asset.enter_iemi_number("123456789101112");
    asset.enter_bulbs("5");
    asset.enter_ports("2");
    asset.enter_lens("1");
    asset.enter_mbps("4");
    asset.select_site("Main Office");
//    asset.click_add_site();
    asset.select_category("Software");
//    asset.click_add_category();
    asset.select_location("Johar Town");
//    asset.click_add_location();
    asset.select_department("HR");
//    asset.click_add_department();
    asset.click_restrict_asset_yes();
//    asset.click_restrict_asset_no();

    asset.add_asset_image();
   

       })
  
  
    it('Required fields error', () => {

        const asset = new assets();
        
        asset.click_assets_link();
        asset.add_asset();
        cy.get("#description").focus();  //focus on description

        cy.get("#assetTagId").focus();  //focus on sample ID

 
        cy.get("#purchaseFrom").focus();

        cy.xpath("//*[@id='kt_account_profile_details']/form/div[1]/div[2]/div/div[1]/div[1]/div[2]/div/div/div").should('have.text', 'Description is required');
        cy.xpath("//*[@id='kt_account_profile_details']/form/div[1]/div[2]/div/div[1]/div[2]/div[2]/div/div/div").should('have.text', 'Asset tag id is required');
    
    })
  
    
    it('Asset ID error', () => {

        const asset = new assets();
        
        asset.click_assets_link();
        asset.add_asset();
        cy.get("#description").type("Asset ID error test");  //focus on description

        cy.get("#assetTagId").type("1122");  //focus on sample ID

        asset.click_submit();
        cy.wait(2000);
        cy.xpath("//*[@id='3']/div[1]/div[2]").should('have.text', 'This Asset Tag ID is already in use!');
        

    })
  
 })

  
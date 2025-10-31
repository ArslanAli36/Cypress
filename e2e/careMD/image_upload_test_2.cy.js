import assets from "../assets.cy.js";
import Login from "../login.cy.js";

describe('Assets Test', () => {
   
    it('Add an asset', () => {

    cy.viewport(1366, 768);
    
    cy.visit("https://assets.arhamsoft.dev/auth");
    
    const ln = new Login();
    
    ln.enter_email("arslan.ali.ghost@gmail.com");
    ln.enter_password("Arslanali127@");
    ln.login();
    cy.wait(5000);

    const asset = new assets();
    
    asset.click_assets_link();
    asset.add_asset();
    asset.enter_description("Sample Description for QA testing");

    asset.select_site("Main Office");

    asset.select_category("Software");

    asset.select_location("Johar Town");

    asset.select_department("HR");

    asset.click_restrict_asset_yes();

    cy.xpath("//*[@id='kt_account_profile_details']/form/div[1]/div[7]/div/div/div/div[2]/div").click();

    cy.wait(4000);
    
 //  cy.xpath("//*[@id='kt_body']/div[5]/div/div/div[2]/div/div").click();   
 //  cy.get('#file-input').as('fileInput');
 //  cy.xpath('//*[@id="file-input"]');
 //  cy.get('reactEasyCrop_Image.reactEasyCrop_Contain');

 //    cy.get('#file-input').click();  // element not visible

    cy.fixture('5.png', 'binary').then(fileContent => {
    
        cy.get('#file-input').attachFile({
    
    fileContent,
    fileName: '5.png',
    mimeType: 'image/jpg',
    encoding: 'utf-8'
      });
    });
   cy.wait(5000);

       })
  })

  
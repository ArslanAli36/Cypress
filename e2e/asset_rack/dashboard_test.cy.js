import dashboard from "./dashboard.cy.js";
import Login from "./login.cy.js";

describe('Login Test', () => {
   
   
  beforeEach(function() {
       
    cy.viewport(1366, 768);
     
    cy.visit("https://assets.arhamsoft.dev/auth");
 
    const ln = new Login();
    
    ln.enter_email("arslan.ali.ghost@gmail.com");
    ln.enter_password("Arslanali127@");
    ln.login();
    cy.wait(5000);
    
   }) 
  
  
  it('Verify Full Name and Title', () => {


    const dash_board = new dashboard();
  //  dash_board.click_profile_link_header();
  //  dash_board.click_profile_link();
  //  dash_board.click_dashboard_link();
    dash_board.verify_name("Arslan Ali");
    dash_board.verify_role("SQA Engineer");


  })


  it('Verify Dashboard Stats', () => {

    const dash_board = new dashboard();

    dash_board.verify_assets("5");
    dash_board.verify_users("0");
    dash_board.verify_employees("0");

})

})
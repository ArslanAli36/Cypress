import dashboard from "./dashboard.cy.js";
import Login from "./login.cy.js";

describe('Login Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768);  


 cy.visit("https://assets.arhamsoft.dev/auth");

// cy.get("a[href='/auth']").click();

const ln = new Login();
    

ln.enter_email("arslan.ali.ghost@gmail.com");
ln.enter_password("Arslanali127@");

ln.login();

cy.wait(6000);

    const dash_board = new dashboard();
    dash_board.click_profile_link_header();
    dash_board.click_profile_link();
    dash_board.click_dashboard_link();



  })

})
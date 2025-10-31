import Login from "../pages/login.cy.js";  // npx cypress run --reporter mochawesome
import search_page from "../pages/search_page.cy.js";
import tour_page from "../pages/tour_page.cy.js";
import guide_page from "../pages/guide_page.cy.js";
import request_tour from "../pages/request_tour.cy.js";
import messages_page from "../pages/messages_page.cy.js";
import Homepage from "../pages/homepage.cy.js";
import dashboard from "../pages/dashboard.cy.js";

describe('Login Test', () => {

    const ln = new Login();
    const h_page = new Homepage();
    const messages_p = new messages_page();
    const d_board = new dashboard();


it('Login and send message', () => {

 
 cy.viewport(1366, 768);  

 cy.visit("https://tour27.prod.arhamsoft.dev/login");

 cy.wait(3000);

 cy.wait(3000);
 ln.enter_number("0450364907");
 ln.enter_password("Yakman@15");
 cy.wait(3000);
 ln.click_login();
 cy.wait(6000);
 h_page.select_dashboard();
 cy.wait(3000);
 d_board.select_messages();
 cy.wait(3000);
 messages_p.select_chat_tab("Arslan Guide");
 messages_p.write_message("QA Testing");
 messages_p.send_message();

  })
})
  
//import { beforeEach } from "mocha";
import Login from "../Login/login.cy.js";
import Dashboard from "./dashboard.cy.js";

describe('Dashboard Test', () => {
   
    beforeEach(() => {

        cy.visit("https://portal.thefreedomunit.com/login");
        const ln = new Login();
        ln.setUserName("admin2@test.com");
        ln.setPassword("admin2@test.com");
        ln.login();
        cy.wait(12000);
       
      })
    
    const db = new Dashboard();
    
   it('Hover over test', () => {

    //     db.sales_history();
    //   db.order_history();
       db.order_status();



       })
  })

  
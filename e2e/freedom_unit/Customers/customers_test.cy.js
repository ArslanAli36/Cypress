//import { beforeEach } from "mocha";
import Login from "../Login/login.cy.js";
import Customers from "./customers.cy.js";

describe('Customer Test', () => {
   
    beforeEach(() => {

        cy.visit("https://portal.thefreedomunit.com/login");
        const ln = new Login();
        ln.setUserName("admin2@test.com");
        ln.setPassword("admin2@test.com");
        ln.login();
        cy.wait(8000);
       
      })
    
    
    
   it('Select Customer', () => {

       const cust = new Customers();

       cy.xpath("//*[@id='side-menu']/li[9]/a").click();
       cy.xpath("//*[@id='side-menu']/li[9]/ul/li[1]/a").click();
       cy.wait(7000);
       cust.select_customer("Brandon Mitchell");



       })
  })

  
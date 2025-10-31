// npm install --save-dev cypress-mochawesome-reporter
// npx cypress run --reporter mochawesome
// npx cypress run --spec "cypress/e2e/mage_guard/tests/mage_guard_tests.cy.js"

import login from "../pages/login.cy.js";
import update_password from "../pages/update_password.cy.js";
import authentication from "../pages/authentication.cy.js";
import dashboard from "../pages/dashboard.cy.js";

describe('Mage Guard Test Suite', () => {


    it('Create Monitor', () => {

        cy.viewport(1366, 768);

        cy.visit('http://182.176.169.225:9060/');

        const ln = new login();

        const dash_board = new dashboard();

        ln.login_user("sqa1", "Testing123!");

        cy.wait(15000);

        dash_board.warning_popup_close();

        dash_board.add_new_monitor("Test Monitor 1", "www.google1.com");  // update these input parameters for every test run
        
        dash_board.dashboard_add_monitor_verification("Test Monitor 1");   // update these input parameters for every test run

    });


     it('Update Monitor', () => {


        cy.viewport(1366, 768);

        cy.visit('http://182.176.169.225:9060/');

        const ln = new login();

        const dash_board = new dashboard();

        ln.login_user("sqa1", "Testing123!");

        cy.wait(15000);

        dash_board.warning_popup_close();

        cy.wait(10000);

        dash_board.edit_monitor("Edited name 1", "www.gamespot1.com");  // update these input parameters for every test run
        
        dash_board.dashboard_edit_monitor_verification("Edited name 1"); // update these input parameters for every test run

    });

   
     it('Delete Monitor', () => {


        cy.viewport(1366, 768);

        cy.visit('http://182.176.169.225:9060/');

        const ln = new login();

        const dash_board = new dashboard();

        ln.login_user("sqa1", "Testing123!");

        cy.wait(15000);

        dash_board.warning_popup_close();

        cy.wait(10000);

        dash_board.delete_monitor("Edited name 1"); // first monitor name // update this input parameter for every test run

    //  dash_board.dashboard_delete_monitor_verification("Edited name 1"); // update this input parameter for every test run

    });




})



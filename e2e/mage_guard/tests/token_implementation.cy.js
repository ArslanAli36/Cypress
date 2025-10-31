import login from "../pages/login.cy.js";
import update_password from "../pages/update_password.cy.js";
import authentication from "../pages/authentication.cy.js";
import dashboard from "../pages/dashboard.cy.js";


describe('Mage Guard Test Suite', () => {



    it('Login with sending token directly in localStorage', () => {


        cy.visit('http://182.176.169.225:9060/', {

            onBeforeLoad(win) {

                win.localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTg4ZjVmNzY4ZGFkYjE1YWE4NzkyMSIsInJvbGUiOiJzdWJBZG1pbiIsInVzZXJuYW1lIjoic3FhMSIsImVtYWlsIjoic3FhMUBnbWFpbC5jb20iLCJzZXNzaW9uSWQiOiJiMWE2NTMxN2QwNmQ2ZDUxMmY1Mjg1NTE4ZDIxMTRlZDc4NjA1YWYyMDVkMWVmYmM0YTk0NzZiZWY4NGM2YzkzIiwiYWNjZXNzIjp7Im1vbml0b3IiOnsiR0VUIjp0cnVlLCJQT1NUIjp0cnVlLCJQQVRDSCI6dHJ1ZSwiREVMRVRFIjp0cnVlfX0sImlhdCI6MTc2MDEyNzgyMywiZXhwIjoxNzYwMjE0MjIzfQ.Fwn4aWV8FQLMPrSe-mZ1ufCeMsZSUrZ7dYf8jCvgIB0');
                win.localStorage.setItem('loggedUser', 'sqa1');

            }

        });

        cy.wait(10000);

        const dash_board = new dashboard();


    })


})

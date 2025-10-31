import Signup from "./signup.cy.js";

describe('Signup Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768);


cy.visit("https://thecaremd.arhamsoft.net/signup");

    
    const sign_up = new Signup();
    

    sign_up.enter_first_name("Arslan");
    
    sign_up.enter_last_name("Ali");
    
    sign_up.enter_email("arslan.ali.sqa@gmail.com");

    sign_up.enter_dob("02", "17", "1988");

    sign_up.select_gender("Male");

    sign_up.enter_phone("3334341835");

    sign_up.enter_password("Arslanali128@");
 
 //   sign_up.click_show_password();

    sign_up.enter_confirm_password("Arslanali128@");
 
 //   sign_up.click_show_password_2();

     sign_up.check_sms();

     sign_up.upload_file();

//   sign_up.click_submit();

     cy.wait(6000);
   
    })
  
  
})

  
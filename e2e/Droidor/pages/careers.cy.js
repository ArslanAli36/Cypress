class Careers {


  apply_here_form = "//*[@id='comp-knob0xng']";

  first_name = "//*[@id='input_comp-knob0xp6']";

  first_name_id = "#input_comp-knob0xp6";

  last_name = "//*[@id='input_comp-knob0xpe']";

  last_name_id = "#input_comp-knob0xpe'";

  email = "//*[@id='input_comp-knob0xpg1']";

  email_id = "#input_comp-knob0xpg1";

  phone = "//*[@id='input_comp-knob0xpo1']";

  phone_id = "#input_comp-knob0xpo1";

  position_dropdown = "//*[@id='comp-knob0xpr']/div";

//  position_select = "//*[@id='collection_comp-knob0xpr']";

  android_native_developer = "//*[@id='menuitem-0']";

  senior_react_developer = "//*[@id='menuitem-1']";

  react_native_developer = "//*[@id='menuitem-2']";

  mern_developer = "//*[@id='menuitem-3']";
  
  php_developer = "//*[@id='menuitem-4']";

  internship_program = "//*[@id='menuitem-5']";

  open_calendar = "//*[@id='comp-knob0xq12']/div/div/button";

  start_date = "//*[@id='portal-comp-knob0xq12']/div[2]/div[2]/table/tbody/tr[5]/td[3]";

  resume_link = "//*[@id='input_comp-knob0xq9']";

  submit_button = "//*[@id='comp-knob0xqb1']/button";


  submit_apply_here_form(first_value, last_value, email_value, phone_value, job_title, date_value, resume_url) {

    cy.xpath(this.apply_here_form).scrollIntoView();

    cy.xpath(this.first_name).type(first_value);
    cy.xpath(this.last_name).type(last_value);
    cy.xpath(this.email).type(email_value);
    cy.xpath(this.phone).type(phone_value);
    
     cy.xpath(this.position_dropdown).click();

     cy.wait(3000);

    if (job_title == 'Android Native Developer') {

    cy.xpath(this.android_native_developer).click();
    
    }
    else if (job_title == 'Senior React.js Developer') {
      cy.xpath(this.senior_react_developer).click();
    }

    else if (job_title == 'React Native Developer') {
      cy.xpath(this.react_native_developer).click();
    }

    else if (job_title == 'Mern Developer') {
      cy.xpath(this.mern_developer).click();
    }
    else if (job_title == 'Php Developer') {
      cy.xpath(this.php_developer).click();
    }

    else if (job_title == 'Internship Program') {
      cy.xpath(this.internship_program).click();
    }
    
    cy.xpath(this.open_calendar).click();

    cy.xpath(this.start_date).click();
    
    cy.xpath(this.resume_link).type(resume_url);
    
    cy.xpath(this.submit_button).click();



  }


}

export default Careers;
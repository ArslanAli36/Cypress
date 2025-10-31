class contact_us {

question_locator = ".react-select__single-value.css-1dimb5e-singleValue";
dropdown_icon = "/html/body/div[1]/section[7]/div[3]/div/div[2]/div/form/div/div[1]/div/div/div[2]/div";    
name_locator= "//input[@placeholder='Name']";
email_locator = "//input[@placeholder='Email']";
country_locator = "";
number_locator = "//input[@placeholder='111-222-333']";
company_locator = "//input[@placeholder='Company']";
description= "//textarea[@placeholder='Enter Here']";
nda_locator = "#formBasicCheckbox";
submit_locator= ".btn-get-touch.btn.btn-primary";


select_question(question_value){
 
  cy.xpath(this.dropdown_icon).click();
  
// /html/body/div[1]/section[7]/div[3]/div/div[2]/div/form/div/div[1]
 
// cy.get(this.question_locator).select(question_value);
  cy.get(this.question_locator).should('contain', question_value);
}

enter_name(name_value){
      
    cy.xpath(this.name_locator).type(name_value);

  }

enter_email(email_value){
      
    cy.xpath(this.email_locator).type(email_value);

  }

  enter_country(country_value){
      
//    cy.xpath(this.country_locator).type(country_value);

  }
  enter_number(number_value){
      
    cy.xpath(this.number_locator).type(number_value);

  }
  enter_company(company_value){
      
    cy.xpath(this.company_locator).type(company_value);

  }

  enter_question(question_value){
      
    cy.xpath(this.description).type(question_value);

  }

  select_nda_check(){

    cy.get(this.nda_locator).click();
  }

  submit_form(){

    cy.get(this.submit_locator).click();
  }

}

export default contact_us;
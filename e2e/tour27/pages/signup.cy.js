class Signup {

    
    form_heading = "";
    
    first_step = "";
    
    second_step = "";
    
    third_step = "";
    
    fourth_step = "";
    
    country= "";
    
    number = "";

    continue = "";
    
    login= "";
    
    error_text="";
    
    google_play = "";
    
    app_store = "";
   
    verify_form_heading(){

      cy.xpath(this.form_heading).should('have.text', 'Tourist Sign Up');
    }
  
    verify_first_step(){
  
      cy.xpath(this.first_step).should('have.text', 'Mobile Number');
    }
  
    verify_second_step(){
  
      cy.xpath(this.second_step).should('have.text', 'OTP Verification');
    }
  
    verify_third_step(){
  
      cy.xpath(this.third_step).should('have.text', 'Set Password');
    }
  
    verify_fourth_step(){
  
      cy.xpath(this.fourth_step).should('have.text', 'Profile');
    }

   select_country(country_value){
      
      cy.xpath(this.country).select(country_value);

    }

   enter_number(number_value){

        cy.xpath(this.number).type(number_value);
   }
    
   click_continue(){

      cy.xpath(this.continue).click();

 }
   
  
    click_login(){

      cy.xpath(this.login).click();
 }

    verify_error_text(){

      cy.xpath(this.error_text).should('have.text', '');
    }

    google_play(){
    
      cy.xpath(this.google_play).click();
    }
 
    app_store(){

      cy.xpath(this.app_store).click();
    }
   
}

export default Signup;
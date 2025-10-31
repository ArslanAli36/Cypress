class Signup {


    first_name = "#floatingInputfirstname";
    last_name= "#floatingInputlastname";

    email = "#floatingInputemailaddress";
    month = "#floatingInputmm";
    date= "#floatingInputdd";
    year = "#floatingInputyy";
    gender= ".user-select.ps-1.mb-0.input-wrapper.starik.me-3.form-select";
    phone = "#floatingInputphonenumber";
    password = "#floatingInputpassword";
    eye_icon_1 = "/html/body/div[5]/div/div/div/div/div[1]/form/div[5]/div/div[1]/div";
    confirm_password = "#floatingInputconfirmedpassword";
    eye_icon_2 = "/html/body/div[5]/div/div/div/div/div[1]/form/div[5]/div/div[2]/div";
    signup_sms = ".me-2.checkbox-scale";
    file_upload = "/html/body/div[5]/div/div/div/div/div[1]/form/div[7]/div[2]/input";
    file_path = ".pt-0.form-control";

    submit = ".btn-light-blue.auth-btn.w-100.mb-4.btn.btn-primary";


   enter_first_name(first_name_value){
      
      cy.get(this.first_name).type(first_name_value);

    }

   enter_last_name(last_name_value){

        cy.get(this.last_name).type(last_name_value);
   }

    
   enter_email(email_value){

      cy.get(this.email).type(email_value);

 }
   
  
 enter_dob(month_value, date_value, year_value){

    cy.get(this.month).type(month_value);
    cy.get(this.date).type(date_value);
    cy.get(this.year).type(year_value);

}


select_gender(gender_value){

    cy.get(this.gender).select(gender_value);


}

enter_phone(phone_value){

    cy.get(this.phone).type(phone_value);

}


enter_password(pss_value){

      cy.get(this.password).type(pss_value);
 }

   click_show_password(){

    cy.get(this.eye_icon_1).click();
 }
   
   
enter_confirm_password(confirm_pss_value){

    cy.get(this.confirm_password).type(confirm_pss_value);
}

click_show_password_2(){

    cy.get(this.eye_icon_2).click();
}

check_sms(){

    cy.get(this.signup_sms).click();

}

upload_file(){

//    cy.xpath(this.file_upload).click();
    cy.get(this.file_path).click();    

}

   
click_submit(){
      
    cy.get(this.submit).click();

}
   
   
}

export default Signup;
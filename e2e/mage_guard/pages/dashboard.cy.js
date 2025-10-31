class dashboard {


  warning_popup = "/html/body/div[2]/div[3]/div";

  warning_yes = "/html/body/div[2]/div[3]/div/div[2]/button[2]";
  
  warning_no = "/html/body/div[2]/div[3]/div/div[2]/button[1]";

  login_success = "//*[@id='ts4u10h']/div[1]/div[2]";

  drop_down_list = "//*[@id='root']/div[2]/header/div/div[2]/div/div[1]/div";
  
  services_header_link = "//*[@id='root']/div[2]/header/div/div[2]/div/button[1]";
  
  dashboard_header_link = "//*[@id='root']/div[2]/header/div/div[2]/div/button[2]";
  
  profile_link = "//*[@id='root']/div[2]/header/div/div[2]/div/div[2]/div";
  
  settings_link = "//*[@id='account-menu']/div[3]/ul/div[2]/li/p";
  
  logout_link = "//*[@id='account-menu']/div[3]/ul/div[3]/li/p";

  add_new_monitor_link = "//*[@id='root']/div[3]/div/div[1]/button";

  first_monitor_tab = "//*[@id='root']/div[3]/div/div[1]/div/div[2]/div[1]";

  first_monitor_name = "//*[@id='root']/div[3]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/p";
  
  second_monitor_tab = "//*[@id='root']/div[3]/div/div[1]/div/div[2]/div[2]";

  third_monitor_tab = "//*[@id='root']/div[3]/div/div[1]/div/div[2]/div[3]";

  monitor_type_dropdown = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[2]/div";

  http_option = "//*[@data-value='http']";
 
  https_option = "//*[@data-value='https']";

  friendly_name_input_1 = "/html/body/div[1]/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[3]/div/div/input";

  url_input = "//*[@name='url']";

  heart_beat_unit_dropdown = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[5]/div";

  heart_beat_unit_s = "//*[@data-value='s']";

  heart_beat_unit_m = "//*[@data-value='m']";
  
  heart_beat_unit_h = "//*[@data-value='h']";

  heart_beat_interval = "//*[@name='heartbeat']";

  retries_input = "//*[@name='retries']";

  resend_time = "//*[@name='resendTimes']";

  accepted_status_code = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[9]/div/div";

  status_code_input = "//*[@data-value='300-399']";

  add_tags_button = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[10]/div/div[1]/button";

  name_input = "/html/body/div[2]/div[3]/div/div/div[1]/div[1]/div/input";

  select_color = "/html/body/div[2]/div[3]/div/div/div[1]/div[2]/div";

  color_input = "//*[@data-value='#0000CC']";

  value_input = "/html/body/div[2]/div[3]/div/div/div[3]/div/input";

  add_button = "/html/body/div[2]/div[3]/div/div/div[4]/button";

  certificate_expiry_checkbox = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[11]/div/label[1]/span[1]/input";

  ignore_tls_ssl = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[11]/div/label[2]/span[1]/input";

  upside_down_mode = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[1]/div[11]/div/label[3]/span[1]/input";

  setup_notification_button = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[1]/div[1]/button";

  notification_type_dropdown = "/html/body/div[4]/div[3]/div/div/form/div[1]/div/div";

    email_input = "//*[@data-value='email']";

  discord_input = "//*[@data-value='discord']";

  friendly_name_input_2 = "/html/body/div[4]/div[3]/div/div/form/div[2]/div/div/input";

  email_input_value = "/html/body/div[4]/div[3]/div/div/form/div[3]/div/div/input";

  setup_notification_friendly_name = "";

  default_enabled = "/html/body/div[4]/div[3]/div/div/form/label/span[1]/span[1]/input";

  yes_button = "/html/body/div[4]/div[3]/div/div/form/div[4]/button";

  popup_window_close_link = "/html/body/div[4]/div[3]/div/h2/div";

  edit_setup_notification = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[1]/div[2]/div/button";

  update_button = "/html/body/div[4]/div[3]/div/div/form/div[4]/button[2]";

  select_platform_dropdown = "//*[@data-cy='addPaltform']";

  platform_option = "/html/body/div[7]/div[3]/ul/li[2]";

  method_dropdown = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[2]/div[3]/div/div/div[2]";

  http_post = "//*[@data-value='post']";

  http_delete = "//*[@data-value='delete']";

  http_patch = "//*[@data-value='patch']";

  body_input = "/html/body/div[1]/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[2]/div[4]/div/div/div/textarea[1]";

  headers_input = "/html/body/div[1]/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[2]/div[5]/div/div/div/textarea[1]";

  auth_method_dropdown = "/html/body/div[1]/div[3]/div/div[2]/div[2]/form/div[1]/div[2]/div[2]/div[6]/div/div[1]/div[2]/div";

  auth_method_none = "//*[@data-value='none']";

  auth_method_basic = "//*[@data-value='http basic auth']";

  auth_method_oauth = "//*[@data-value='oauth2: client credentials']";

  username_input = "//*[@name='usernameAuth']";

  password_input = "//*[@name='passwordAuth']";

  save_button = "//*[@id='root']/div[3]/div/div[2]/div[2]/form/div[2]/button";

  edit_monitor_link = "//*[@id='root']/div[3]/div/div[2]/div/div/div[2]/button";

  delete_monitor_link = "//*[@id='root']/div[3]/div/div[2]/div/div/div[2]/div/div/button";

  confirm_delete_yes = "/html/body/div[2]/div[3]/div/div[2]/button[1]";

  confirm_delete_no = "/html/body/div[2]/div[3]/div/div[2]/button[2]";

     add_monitor_success_message = "/html/body/div/div[1]/div/div[1]/div[1]/div[2]";

   notification_assigned_message = "/html/body/div/div[1]/div/div[2]/div[1]/div[2]";

     edit_monitor_success_message = "/html/body/div/div[1]/div/div/div[1]/div[2]";

  delete_monitor_success_message = "/html/body/div/div[1]/div/div/div[1]/div[2]";



  warning_popup_close(){

//    if(cy.xpath(this.warning_popup).length){

    cy.xpath(this.warning_yes).click();

//    }

  }


  login_success(){

    cy.xpath(this.login_success).should('have.text','You are logged in successfuly');

  }

  add_new_monitor(monitor_name, url_value) {

    cy.xpath(this.add_new_monitor_link).click();

    cy.wait(5000);

    cy.xpath(this.monitor_type_dropdown).click(); ///
     
    cy.xpath(this.http_option).click();

    cy.xpath(this.friendly_name_input_1).type(monitor_name);

    cy.xpath(this.url_input).type(url_value);

    cy.xpath(this.heart_beat_unit_dropdown).click();

    cy.xpath(this.heart_beat_unit_h).click();

    cy.xpath(this.heart_beat_interval).clear();

    cy.xpath(this.heart_beat_interval).type("20");

    cy.xpath(this.retries_input).clear();

    cy.xpath(this.retries_input).type("4");

    cy.xpath(this.resend_time).clear();

    cy.xpath(this.resend_time).type("7");

    cy.xpath(this.accepted_status_code).click();

    cy.xpath(this.status_code_input).click();

    cy.xpath(this.add_tags_button).click();

    cy.xpath(this.name_input).type("SQA Engineer");

    cy.xpath(this.select_color).click();

    cy.xpath(this.color_input).click();

    cy.xpath(this.value_input).type("QA testing");

    cy.xpath(this.add_button).click();

    cy.xpath(this.certificate_expiry_checkbox).click();

    cy.xpath(this.ignore_tls_ssl).click();

    cy.xpath(this.upside_down_mode).click();

    cy.xpath(this.setup_notification_button).click();

    cy.xpath(this.notification_type_dropdown).click();
    
    cy.xpath(this.email_input).click();

    cy.xpath(this.friendly_name_input_2).type("SQA Engineer");

    cy.xpath(this.email_input_value).type("sample_email@gmail.com");

 //   cy.xpath(this.discord_input).type("QA Tester");

 //   cy.xpath(this.setup_notification_friendly_name).type("QA Engineer");

 //   cy.xpath(this.yes_button).click();

    cy.xpath(this.popup_window_close_link).click();

    cy.xpath(this.select_platform_dropdown).click();

    cy.xpath(this.platform_option).click();

    cy.xpath(this.method_dropdown).click();

    cy.xpath(this.http_post).click();

    cy.xpath(this.body_input).click();
  
    cy.xpath(this.body_input).type('{{}"name":"Arslan"{}}');

    cy.xpath(this.headers_input).click();

    cy.xpath(this.headers_input).type('{{}"job":"SQA Engineer"{}}');

    cy.xpath(this.auth_method_dropdown).click();

    cy.xpath(this.auth_method_none).click();

  //  cy.xpath(this.username_input).type("arslan123");

  //  cy.xpath(this.password_input).type("123456");

    cy.xpath(this.save_button).click();

    cy.wait(3000);

  //  cy.xpath(this.add_monitor_success_message).should('have.text', 'Monitor added successfully&nbsp;');

    cy.xpath(this.notification_assigned_message).should('have.text', 'Notification assigned successfully');

  }

 
  edit_monitor(monitor_name, url_value) {


    cy.xpath(this.first_monitor_tab).click();

    cy.xpath(this.edit_monitor_link).click();

    cy.xpath(this.monitor_type_dropdown).click();
     
    cy.xpath(this.http_option).click();

    cy.xpath(this.friendly_name_input_1).clear();

    cy.xpath(this.friendly_name_input_1).type(monitor_name);

    cy.xpath(this.url_input).clear();

    cy.xpath(this.url_input).type(url_value);

    cy.xpath(this.heart_beat_unit_dropdown).click();

    cy.xpath(this.heart_beat_unit_s).click();

    cy.xpath(this.heart_beat_interval).clear();

    cy.xpath(this.heart_beat_interval).type("21");

    cy.xpath(this.retries_input).clear();

    cy.xpath(this.retries_input).type("3");

    cy.xpath(this.resend_time).clear();

    cy.xpath(this.resend_time).type("6");

    cy.xpath(this.accepted_status_code).click();

    cy.xpath(this.status_code_input).click();

    cy.xpath(this.add_tags_button).click();

    cy.xpath(this.name_input).clear();

    cy.xpath(this.name_input).type("Developer");

    cy.xpath(this.select_color).click();

    cy.xpath(this.color_input).click();

    cy.xpath(this.value_input).clear();

    cy.xpath(this.value_input).type("Edited Text");

    cy.xpath(this.add_button).click();

    cy.xpath(this.certificate_expiry_checkbox).click();

    cy.xpath(this.ignore_tls_ssl).click();

    cy.xpath(this.upside_down_mode).click();

    cy.xpath(this.edit_setup_notification).click();

    cy.xpath(this.notification_type_dropdown).click();

    cy.xpath(this.email_input).click();

    cy.xpath(this.friendly_name_input_2).clear();

    cy.xpath(this.friendly_name_input_2).type("Edited Friendly Name");

    cy.xpath(this.email_input_value).clear();

    cy.xpath(this.email_input_value).type("edited_email@gmail.com");

  //  cy.xpath(this.popup_window_close_link).click();

  //  cy.xpath(this.discord_input).type("QA Tester");

  //  cy.xpath(this.setup_notification_friendly_name).type("QA Engineer");

    cy.xpath(this.update_button).click();

    cy.xpath(this.method_dropdown).click();

    cy.xpath(this.http_post).click();

    cy.xpath(this.body_input).click();

    cy.xpath(this.body_input).clear();

    cy.xpath(this.body_input).type('{{}"name":"Edited Name"{}}');

    cy.xpath(this.headers_input).click();

    cy.xpath(this.headers_input).clear();

    cy.xpath(this.headers_input).type('{{}"job":"Edited Job"{}}');

    cy.xpath(this.auth_method_dropdown).click();

  //  cy.xpath(this.).click();

    cy.wait(4000);

    cy.xpath(this.auth_method_basic).click();

    cy.xpath(this.username_input).clear();

    cy.xpath(this.username_input).type("saqib123");

    cy.xpath(this.password_input).clear();

    cy.xpath(this.password_input).type("7891011");

    cy.xpath(this.save_button).click();

    cy.wait(3000);

   cy.xpath(this.edit_monitor_success_message).should('have.text', 'Monitor  updated successfully');
   
 
  }

  delete_monitor(first_monitor_name_value) {


    cy.xpath(this.first_monitor_name).should('have.text', first_monitor_name_value);

    cy.xpath(this.first_monitor_tab).click();

    cy.xpath(this.delete_monitor_link).click();

    cy.xpath(this.confirm_delete_yes).click();

    cy.wait(3000);
    
    cy.xpath(this.delete_monitor_success_message).should('have.text', 'Monitor  deleted successfully');


  }


  dashboard_add_monitor_verification(first_monitor_name_value){

  //  cy.wait(4000);

   cy.xpath(this.first_monitor_name).should('have.text', first_monitor_name_value);

  }

  dashboard_edit_monitor_verification(edited_monitor_name_value){

    //  cy.wait(4000);

    cy.xpath(this.first_monitor_name).should('have.text', edited_monitor_name_value);


  }

  dashboard_delete_monitor_verification(deleted_monitor_name_value){

    //  cy.wait(4000);

    cy.xpath(this.first_monitor_name).should('not.have.text', deleted_monitor_name_value);


  }


}

export default dashboard;
class assets {

    
assets_link= "//*[@id='#kt_aside_menu']/div[4]/span/span[2]";
list_of_assets = "//*[@id='#kt_aside_menu']/div[4]/div/div[1]/a";
add_an_asset = "//*[@id='#kt_aside_menu']/div[4]/div/div[2]/a";
    
description= "#description";
purchased_from= "#purchaseFrom";
asset_tag_id= "#assetTagId";
brand= "#brand";
purchase_date= "#purchaseDate";
model= "#model";
cost= "#cost";
serial_no= "#serialNum";
ram= "#ram";
stands= "#stands";
storage= "#storage";
batteries= "#batteries";
iemi_number= "#imeiNum";
bulbs= "#bulbs";
ports= "#ports";
lens= "#lens";
mbps= "#mbps";
site= "#siteId";
add_site = "//*[@id='kt_account_profile_details']/form/div[1]/div[6]/div[1]/div[1]/div[2]/div/button";
category= "#categoryId";
add_category ="//*[@id='kt_account_profile_details']/form/div[1]/div[6]/div[2]/div[1]/div[2]/div/button";
location= "#locationId";
add_location ="//*[@id='kt_account_profile_details']/form/div[1]/div[6]/div[1]/div[2]/div[2]/div/button";
department= "#departmentId";
add_department ="//*[@id='kt_account_profile_details']/form/div[1]/div[6]/div[2]/div[2]/div[2]/div/button";
restrict_asset_yes= "#restrictYes";
restrict_asset_no= "#restrictNo";


single_upload = "//*[@id='file-input']";
image_upload_cancel = "//*[@id='kt_body']/div[5]/div/div/div[3]/button";
image_upload_window_close = "//*[@id='kt_body']/div[5]/div/div/div[1]/button";
save_button = "//*[@id='kt_body']/div[5]/div/div/div[3]/div/button[5]";

//asset_image_value = "//*[@id='kt_account_profile_details']/form/div[1]/div[7]/div/div/div/div[2]/div/label/img";
asset_image_section = "//*[@id='kt_account_profile_details']/form/div[1]/div[7]/div/div/div/div[2]/div";
asset_image= "#photo";
asset_image_2= "#photoId";
cancel = "//*[@id='kt_account_profile_details']/form/div[2]/a";
submit = "//*[@id='kt_account_profile_details']/form/div[2]/button";

print_tag = "//*[@id='kt_body']/div[5]/div/div/div[2]/div/div/button";
close_button ="//*[@id='kt_body']/div[5]/div/div/div[3]/button[1]";
view_asset = "//*[@id='kt_body']/div[5]/div/div/div[3]/button[2]";
close_window_icon= "//*[@id='kt_body']/div[5]/div/div/div[1]/button";


more_actions = "#more_actions_dropdown";
replicate_option = "//*[@id='kt_content_container']/div[1]/div[2]/div/div[1]/div/div[2]/ul/li[8]/span";

replicate_single_time = "#option1";
replicate_multiple_time = "#option2";
replicate_button= "//*[@id='kt_body']/div[5]/div/div/div[2]/div[2]/button[1]";
cancel_button = "//*[@id='kt_body']/div[5]/div/div/div[2]/div[2]/button[2]";

   
click_assets_link(){
      
    cy.xpath(this.assets_link).click();

  }

   add_asset(){
      
    cy.xpath(this.add_an_asset).click();

  }

  enter_description(description_value){
   
    cy.get(this.description).type(description_value);

  }

  enter_purchased_from(purchased_from_value){
   
    cy.get(this.purchased_from).type(purchased_from_value);

  }
  enter_asset_tag_id(tag_id_value){
   
    cy.get(this.asset_tag_id).type(tag_id_value);

  }
  enter_brand(brand_name){
   
    cy.get(this.brand).type(brand_name);

  }
  enter_purchase_date(p_date){
   
    cy.get(this.purchase_date).type(p_date);

  }
  
  enter_model(model_name){
   
    cy.get(this.model).type(model_name);

  }
  enter_cost(cost_value){
   
    cy.get(this.cost).type(cost_value);

  }
  enter_serial_no(sr_num){
   
    cy.get(this.serial_no).type(sr_num);

  }
  enter_ram(ram_size){
   
    cy.get(this.ram).type(ram_size);

  }
  enter_stands(stand_name){
   
    cy.get(this.stands).type(stand_name);

  }
  enter_storage(storage_size){
   
    cy.get(this.storage).type(storage_size);

  }
  enter_batteries(battery_name){
   
    cy.get(this.batteries).type(battery_name);

  }
  enter_iemi_number(iemi_no){
   
    cy.get(this.iemi_number).type(iemi_no);

  }
  enter_bulbs(bulb_name){
   
    cy.get(this.bulbs).type(bulb_name);

  }
  enter_ports(port_name){
   
    cy.get(this.ports).type(port_name);

  }
  enter_lens(lens_name){
   
    cy.get(this.lens).type(lens_name);

  }
  enter_mbps(speed){
   
    cy.get(this.mbps).type(speed);

  }
  select_site(site_name){
   
    cy.get(this.site).select(site_name);

  }
  click_add_site(){
   
    cy.get(this.add_site).click();

  }
select_category(category_value){
   
    cy.get(this.category).select(category_value);

  }
click_add_category(){
   
    cy.get(this.add_category).click();

  }
select_location(location_name){
   
    cy.get(this.location).select(location_name);

  }
click_add_location(){
   
    cy.get(this.add_location).click();

  }
select_department(dept_name){
   
    cy.get(this.department).select(dept_name);

  }
click_add_department(){
   
    cy.get(this.add_department).click();

  }

click_restrict_asset_yes(){
   
    cy.get(this.restrict_asset_yes).click();

  }
click_restrict_asset_no(){
   
    cy.get(this.restrict_asset_no).click();

  }
add_asset_image(){
   
  cy.xpath(this.asset_image_section).click();
 
//  cy.xpath(this.single_upload).click();
  cy.wait(9000);
  
 // cy.get('#file-input').as('fileInput');
  cy.fixture('2.jpg', 'binary').then(fileContent => {
    cy.get('#file-input').attachFile({
    
    fileContent,
    fileName: '2.jpg',
    mimeType: 'image/jpg',
    encoding: 'utf-8'
      });
    });
   cy.wait(5000);
   
   // cy.get(this.asset_image_value);
   // cy.get(this.asset_image).type(image_path);

  }

click_cancel(){
   
    cy.xpath(this.cancel).click();

  }
click_submit(){
   
    cy.xpath(this.submit).click();

  }

  click_print_tag(){
   
    cy.xpath(this.print_tag).click();

  }

  click_close_button(){
   
    cy.xpath(this.close_button).click();

  }

  click_view_asset(){
   
    cy.xpath(this.view_asset).click();

  }
  click_close_window_icon(){
   
    cy.xpath(this.close_window_icon).click();

  }

click_more_actions(){

    cy.get(this.more_actions).click();

}


select_replicate_option(){

    cy.xpath(this.replicate_option).click();

}

replicate_single(){

    cy.get(this.replicate_single_time).click();

}

replicate_multiple(){

    cy.get(this.replicate_multiple_time).click();

}

click_replicate_button(){

    cy.xpath(this.replicate_button).click();

}
click_cancel(){

    cy.xpath(this.cancel_button).click();

}

}

export default assets;
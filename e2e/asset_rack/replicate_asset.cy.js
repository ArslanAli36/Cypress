class replicate_asset {

assets= "//*[@id='#kt_aside_menu']/div[4]/span/span[2]";

list_of_assets = "//*[@id='#kt_aside_menu']/div[4]/div/div[1]/a";

view_asset = "//*[@id='kt_table_users']/tbody/tr[1]/td[8]/a";

more_actions = "#more_actions_dropdown";

replicate_option = "//*[@id='kt_content_container']/div[1]/div[2]/div/div[1]/div/div[2]/ul/li[8]/span";

replicate_single_time = "#option1";

replicate_multiple_time = "#option2";

replicate_button= "//*[@id='kt_body']/div[5]/div/div/div[2]/div[2]/button[1]";

cancel_button = "//*[@id='kt_body']/div[5]/div/div/div[2]/div[2]/button[2]";

asset_tag_id= "#assetTagId";

submit = "//*[@id='kt_account_profile_details']/form/div[2]/button";

view_asset_popup = "//*[@id='kt_body']/div[5]/div/div/div[3]/button[2]";

click_assets(){

    cy.xpath(this.assets).click();

}

click_list_assets(){

    cy.xpath(this.list_of_assets).click();

}

click_view_asset(){

    cy.xpath(this.view_asset).click();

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

enter_asset_tag_id(tag_id_value){
   
    cy.get(this.asset_tag_id).type(tag_id_value);

  }

click_submit(){
   
    cy.xpath(this.submit).click();

  }

click_view_asset_popup(){

    cy.xpath(this.view_asset_popup).click();

}


}

export default replicate_asset;
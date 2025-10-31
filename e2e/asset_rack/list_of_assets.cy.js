class list_of_assets {
  assets_link = "//*[@id='#kt_aside_menu']/div[4]/span/span[2]";

  list_of_assets = "//*[@id='#kt_aside_menu']/div[4]/div/div[1]/a";

  entries_dropdown_list =
    "//*[@id='kt_content_container']/div/div[2]/div[4]/div[1]/select";

  search_criteria =
    "//*[@id='kt_content_container']/div/div[2]/div[2]/div[2]/button[1]";

  export_to_excel =
    "//*[@id='kt_content_container']/div/div[2]/div[2]/div[2]/button[2]";

  add_an_asset =
    "//*[@id='kt_content_container']/div/div[2]/div[2]/div[2]/button[3]";

  setup_column =
    "//*[@id='kt_content_container']/div/div[2]/div[4]/div[2]/button";

  select_all_checkboxes = "//*[@id='kt_table_users']/thead/tr/th[1]/div/input";

  select_checkbox = "//*[@id='kt_table_users']/tbody/tr[1]/td[1]/div/input";

  view_asset = "//*[@id='kt_table_users']/tbody/tr[1]/td[8]/a";

  scan_asset = "//*[@id='kt_table_users']/tbody/tr[1]/td[8]/span";

  asset_tag_id = "//*[@id='kt_table_users']/tbody/tr[1]/td[3]/span";
  asset_tag_id_2 = "//*[@id='kt_table_users']/tbody/tr[2]/td[3]/span";
  asset_tag_id_3 = "//*[@id='kt_table_users']/tbody/tr[3]/td[3]/span";

  click_assets_link() {
    cy.xpath(this.assets_link).click();
  }

  click_list_of_assets() {
    cy.xpath(this.list_of_assets).click();
  }

  select_entries(no_of_enteries) {
    cy.xpath(this.entries_dropdown_list).select(no_of_enteries);
  }

  click_search_criteria() {
    cy.xpath(this.search_criteria).click();
  }

  click_export_to_excel() {
    cy.xpath(this.export_to_excel).click();
  }

  click_add_asset() {
    cy.xpath(this.add_an_asset).click();
  }

  click_setup_column() {
    cy.xpath(this.setup_column).click();
  }

  click_select_all_checkboxes() {
    cy.xpath(this.select_all_checkboxes).click();
  }

  click_view_asset() {
    cy.xpath(this.view_asset).click();
  }

  click_scan_asset() {
    cy.xpath(this.scan_asset).click();
  }

  async search_asset_1(asset_tag) {
    //https://www.tutorialspoint.com/cypress/cypress_web_tables.htm

    let i;

    let asset_name;

    for (i = 1; i <= 5; i++) {
      let flag = false;

      await cy.xpath("//*[@id='kt_table_users']/tbody/tr[" + i + "]/td[3]/span").then(
        ($div) => {
          asset_name = $div.text(); // Extract the text
          cy.log(asset_name);
          //  cy.log(asset_tag);

          if (asset_name == asset_tag) {
            cy.log(i); // this var i converts to 6 which is causing issue!! It should have same value as that of loop i

            //  cy.log(asset_name);

            // //*[@id="kt_table_users"]/tbody/tr[3]/td[8]/a

            cy.xpath(
              "//*[@id='kt_table_users']/tbody/tr[" + i + "]/td[8]/a"
            ).click();

            flag = true;
          }
        }
      );

      if (flag)
        break;
    }
  }

  search_asset(asset_tag) {
    //https://www.tutorialspoint.com/cypress/cypress_web_tables.htm

    let i;

    cy.xpath("//*[@id='kt_table_users']/tbody").then(($div) => {
      let asset_name = [];
      asset_name = $div.text(); // Extract the text
      cy.log(asset_name);
      //  for(i=1; i<=5; i++){
      //  cy.log(i);
      //  cy.xpath("//*[@id='kt_table_users']/tbody/tr["+i+"]/td[8]/a").click();

      //}
    });
  }
}

export default list_of_assets;

//   cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[3]/span").should('contain', "32323");

//   cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[4]/span").should('contain', 'Sample');

//   cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[8]/a").click(); // View

//   cy.xpath("//*[@id='kt_table_users']/tbody/tr["+i+"]/td[1]/div/input").click();  // checkbox

//  cy.xpath("//*[@id='kt_table_users']/tbody/tr[1]/td[8]/span").click();  //scan asset

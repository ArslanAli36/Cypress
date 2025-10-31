require('cypress-xpath');
require("soft-assert");

const config = require('../config.js');


class also_like {


  add_to_cart(item_name) {


    cy.xpath(config.locators.header.cart_link).click();

    cy.wait(5000);

    cy.xpath("//h5[contains(text(), '" + item_name + "')]").then(($el) => {

      cy.xpath("//h5[contains(text(), '" + item_name + "')]").next().next().next().click({ multiple: true, force: true });

    }
    )

  }

  //////////////////////////////////////////////////////////////////////////////////////////////////////////

  // const textArray = ['Text1', 'Text2', 'Text3']; // Your array of text values

  // let foundMatch = false; // Flag to indicate if a match is found

  // textArray.forEach((text) => {
  //   if (!foundMatch) {
  //     cy.xpath(`//element[contains(text(), '${text}')]`).then(($el) => {
  //       if ($el.length > 0) {
  //         foundMatch = true; // Set the flag to true if a match is found
  //         cy.wrap($el).within(() => {
  //           cy.xpath('.//button').click(); // Click the button within the matched element
  //         });
  //       }
  //     });
  //   }
  // });


}

export default also_like;

require('cypress-xpath');
import common_login_page from "../../common/pages/common_login_page.cy";
const common_config = require('../../common/config.js');
const config = require('../config.js');

class my_address_page extends common_login_page {


  add_address(search_input, house_number, block, main_area, address_type) {



  }


  edit_address(search_input, house_number, block, main_area) {  // hard coded




  }


  verify_add_address(){

 

  }

  verify_edit_address(){



  }

  delivery_on_current_location_error(){

 
  }

  delete_address() {


  }



}

export default my_address_page;

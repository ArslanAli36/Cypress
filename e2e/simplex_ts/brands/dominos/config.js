//const { default: track_order } = require("./pages/track_order.cy");

module.exports =
{
  brand: "Dominos",
  base_url: "https://dominoswebstg.simplexts.com.au/",  // change it
  prod_url: "https://www.dominos.com.pk/",
  locators: {

    header: {

      home_link: "//*[@id='root']/div[1]/div[1]/div[1]/nav/div/span/a",
      my_account: "//*[@id='basic-navbar-nav']/a[2]",
      menu: "//*[@id='basic-navbar-nav']/div/a[1]",
      stores: "//*[@id='basic-navbar-nav']/div[1]/a[2]",
      our_apps: "//*[@id='basic-navbar-nav']/div[1]/a[3]",
      cart_link: "//*[@id='basic-navbar-nav']/a",
      cart_link_without_login: "//*[@id='basic-navbar-nav']/a[1]",
      header_name_link: "/html/body/div/div[1]/nav/div/div[2]/div[2]/button",


      header_name_link_1: "/html/body/div[1]/div[1]/div[1]/div[1]/nav/div/div[2]/div[2]/button",

      header_my_account_link: "//*[@id='basic-navbar-nav']/div[2]/div/a[1]",
      //html/body/div/div[1]/nav/div/div[2]/div[2]/div/a[1]

      logout_link: "//*[@id='basic-navbar-nav']/div[2]/div/a[2]",
    },

    login: {

      deal_popup: "/html/body/div[3]/div/div/div[1]/button",
      not_today: "//*[@id='button-1']",
      count_me_in: "//*[@id='button-2']",
      special_deal_popup: "/html/body/div[4]/div/div/div[2]",
      special_deal_close: "/html/body/div[4]/div/div/div[1]/button",
      my_account: "//*[@id='basic-navbar-nav']/a[2]",
      sign_in_heading: "//*[@id='root']/div[3]/div/div/div/h3",
      login_form: "//*[@id='root']/div[3]/div/div/div",
      phone: "//*[@id='otp-input']/div/input",

      send_otp: "/html/body/div[1]/div[3]/div/div/div/button[1]",
      otp_sent: "//*[@id='y5wm3nswn']/div[1]",
      otp_error: "/html/body/div[2]/div/div/div/div[1]",
      //*[@id="bvchxfdqg"]/div[1]
      ///html/body/div[2]/div/div/div/div[1]

      otp_delay_error_window: "",

      otp_delay_error: "//*[@id='7wizgkmg3']/div[1]",

      otp_value_1: "//*[@id='OTPInput']/div/input[1]",
      otp_value_2: "//*[@id='OTPInput']/div/input[2]",
      otp_value_3: "//*[@id='OTPInput']/div/input[3]",
      otp_value_4: "//*[@id='OTPInput']/div/input[4]",
      otp_verify: "//*[@id='root']/div[3]/div/div/div/button[2]",
      otp_verified: "//*[@id='sd2oriwwi']/div[1]",
      otp_resend: "//*[@id='root']/div[3]/div/div/div/div[3]/div/button",
      login_success: "//*[@id='gm6rolu9s']/div[1]"
    },

    signup: {

      first_name: "//*[@name='first_name']",
      last_name: "//*[@name='last_name']",
      email_address: "//*[@name='email_address']",
      create_profile: "/html/body/div[4]/div/div/div[2]/form/button"
    },

    my_details: {

      profile_pic: "//*[@id='left-tabs-example-tabpane-first']/div/div[1]/div/div/button/input",
      profile_pic_error: "/html/body/div[2]/div/div/div/div[1]",   ////*[@id='ms08p1g5x']/div[1]
      my_details: "//*[@id='left-tabs-example-tab-first']",
      first_name: "//*[@id='round' and @name='firstname' and @type='text']",
      first_name_error: "",
      last_name: "//*[@id='round' and @name='lastname' and @type='text']",
      last_name_error: "",
      mobile_no: "//*[@class='form-control ' and @name='phone' and @type='tel']",
      mobile_error: "//*[@id='left-tabs-example-tabpane-first']/div/div[3]/small",
      email_address: "//*[@id='round' and @name='email' and @type='email']",
      email_error: "//*[@id='left-tabs-example-tabpane-first']/div/div[5]/small",
      date_birth: "/html/body/div/div[3]/div/div/div[2]/div/div[1]/div/div[6]/div/input",
      gender: "/html/body/div/div[3]/div/div/div[2]/div/div[1]/div/div[7]/select",
      save_changes: "//*[@id='roundb']",
      //*[@id='roundb' and @class='login-btn2.mb-3' and @type='submit']
      my_favorites: "//*[@id='left-tabs-example-tab-fifth']",
      my_address: "//*[@id='left-tabs-example-tab-sixth']",
      my_order: "//*[@id='left-tabs-example-tab-seven']"

    },

    my_favorites: {

      my_favorites_tab: "//*[@id='left-tabs-example-tab-fifth']",

      favourite_item_1: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div/div/div/h3",

      favourite_item_2: "",

      favourite_item_3: "",

      red_heart_1: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div[1]/div/div/i",
      red_heart_2: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div[2]/div/div/i",
      red_heart_3: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div[3]/div/div/i",
      red_heart_4: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div[4]/div/div/i",
      red_heart_5: "//*[@id='left-tabs-example-tabpane-fifth']/div/div/div/div/div/div[5]/div/div/i",

      fav_item_removed: "/html/body/div[2]/div/div/div/div[1]"


    },

    my_address: {

      my_address_tab: "//*[@id='left-tabs-example-tab-sixth']",

      remove_address: "//*[@id='left-tabs-example-tabpane-sixth']/div/div/div/div[1]/div/a[1]",

      edit_address: "//*[@id='left-tabs-example-tabpane-sixth']/div/div/div/div[1]/div/a[2]",

      add_new_address: "//*[@id='left-tabs-example-tabpane-sixth']/div/button",

      search_text: "//*[@id='simplex-maps-search-input']",

      first_option: "",


      add_street_name: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[3]/input",

      add_street_no: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[4]/input",

      add_your_details: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[3]/input",

      add_address_type: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[3]/div/select",

      add_address: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/button",


      street_name: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[3]/div[2]/div[1]/input",
      street_no: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[3]/div[2]/div[2]/input",
      your_details: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[3]/div[3]/input",
      address_type: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/div/div[2]/div[3]/div[4]/select",
      update_address: "/html/body/div/div[3]/div/div/div/div[2]/div/div[5]/div/button"


    },

    my_order: {

      my_order_tab: "//*[@id='left-tabs-example-tab-seven']",

      current_orders: "//*[@id='left-tabs-example-tabpane-seven']/div/div[1]/button[1]",


      past_orders: "//*[@id='left-tabs-example-tabpane-seven']/div/div[1]/button[2]",

      past_order_1_no: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[1]/div[1]/h5[1]",

      past_order_1_time: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[1]/div[1]/p",

      past_order_1_price: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[1]/div[1]/h5[2]/span[2]",

      past_order_2: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[2]/div[1]/h5[1]",

      order_placed_link_1: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[1]/div[2]",

      order_placed_link_2: "//*[@id='left-tabs-example-tabpane-seven']/div/div[2]/div/div/div/div/div/div[2]/div[2]",

      order_1_info: "/html/body/div[3]/div/div/div/div[2]/div/div[7]/h4[2]",
      order_2_info: "/html/body/div[3]/div/div/div/div[2]/div/div[7]/h4[2]",

      your_order_popup_close: "/html/body/div[3]/div/div/div/div[1]/button"

    },

    menu_page: {

      menu_popup: "/html/body/div[4]/div/div/div[1]/button",
      pop_up_window: "/html/body/div[3]/div/div/div[1]/button",
      menu_text: "//*[@id='11-73']/div/h3",
      user_name: "//*[@id='dropdown-basic']/span",
      food_title: "//*[@id='1-9']/div/div/div/div/h3",

      add_to_cart: "//*[@id='1-9']/div/div/div/div/div/button[2]", // half n half

      ///html/body/div[1]/div[1]/div[2]/div[1]/div/section[1]/div/div/div/div/div/button[2]
      ///html/body/div[1]/div[1]/div[2]/div[1]/div/section[1]/div/div/div/div/a[2]/button


      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[2]/div/div/div/div/div[2]/button[2]", // mid night deal
      //   add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[3]/div/div/div/div/div/button[2]", // cheese burger
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[4]/div/div/div[1]/div/div/button[2]", // premium flavors
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[5]/div/div/div/div/div[2]/button[2]", // test sub group
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[6]/div/div/div[1]/div/div/button[2]", // favorite flavors
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[9]/div/div/div/div/div[2]/button[2]", // freedom deals
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[14]/div/div/div[1]/div/div/button[2]", // desserts
      // add_to_cart: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[15]/div/div/div[1]/div/div/button[2]", // sides chicken corner


      item_name: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[1]/div/div/div/div/div/a/h3",
      item_name_2: "/html/body/div[1]/div[1]/div[2]/div[1]/div/section[3]/div/div/div/div/div/a/h3",


      heart_link: "/html/body/div/div[1]/div[2]/div[1]/div/section[1]/div/div/div/div/div/button[1]", // half n half



      heart_link_1: "/html/body/div/div[1]/div[2]/div[1]/div/section[2]/div/div/div/div/div[2]/button[1]", // mid-night deal large pizza
      heart_link_2: "/html/body/div/div[1]/div[2]/div[1]/div/section[3]/div/div/div/div/div/button[1]", // crispy chicken cheese burger
      heart_link_3: "",
      heart_link_4: "",

      added_to_fav: "//html/body/div[2]/div/div/div/div[1]",
      // //html/body/div[2]/div/div/div/div[1]
      //*[@id='um4ay53t9']/div[1]
      pickup_tab: "/html/body/div[4]/div/div/div[1]/div/p[1]",
      select_city: "//*[@id='react-select-2-input']",
      pickup_store: "//*[@id='react-select-3-input']",
      pickup_now: "/html/body/div[4]/div/div/div[2]/div/div/div[3]/div/form/div/div[1]/label",
      pickup_later: "/html/body/div[4]/div/div/div[2]/div/div/div[3]/div/form/div/div[2]/label",
      start_order: "/html/body/div[4]/div/div/div[2]/div/div/button",
      sorry_error: "/html/body/div[2]/div/div/div/div[1]",

      delivery_tab: "/html/body/div[4]/div/div/div[1]/div/p[2]",
      delivery_search_input: "//*[@id='simplex-maps-search-input']",
      //*[@id="simplex-maps-search-input"]
      delivery_first_recommendation: "",
      confirm_location: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[1]/div[2]/button",

      save_address: "",
      delivery_home: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[1]/div[2]/div[1]/div/input",
      delivery_street: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[1]/div[2]/div[2]/div[1]/input",
      delivery_sector: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[1]/div[2]/div[2]/div[2]/input",

      saved_addresses_radio_option: "",
      add_new_address_link: "/html/body/div[4]/div/div/div[2]/div/h6[2]",

      deliver_now: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[2]/form/div/div[1]/label",

      deliver_later: "/html/body/div[4]/div/div/div[2]/div/div[2]/div[2]/form/div/div[2]/label",

      start_delivery_order: "/html/body/div[4]/div/div/div[2]/div/div[2]/button"

    },

    order_popup: {

      step_1: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/h2/button/div/span[1]/strong",
      small: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[1]/div/label",

      medium_size: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[1]/div/label",  // these xpaths are changing
      ///html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[1]/div/label

      large_size: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[2]/div/label",
      ///html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[2]/div/label


      extra_size: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[3]/div/label",
      ///html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[3]/div/label

      step_2: "//*[@id='key-Crust']/div/div/h2/button/div/span[1]/strong",
      select_crust: "//*[@id='key-Crust']/div/div/div/div/div[1]/div/label",

      step_3: "//*[@id='key-Select Flavour 1']/div/div/h2/button/div/span[1]/strong",
      select_flavour_1: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[5]/div/div/div/div/div/div/div[1]/div/div/div/div/div/div[1]/div/label",

      step_4: "//*[@id='key-Select Flavour 2']/div/div/h2/button/div/span[1]/strong",
      select_flavour_2: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[5]/div/div/div/div/div/div/div[2]/div/div/div/div/div/div[1]/div/label",

      step_extra: "//*[@id='key-Extra Toppings']/div[1]/span[1]/strong",
      select_extra: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[5]/div/div/div/div/div/div/div[3]/div[2]/div/div[1]/div/label",

      kitchen_dropdown: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[6]/div/div/h2/button",
      kitchen_instr: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[6]/div/div/div/div/textarea",
      nutrition_dropdown: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[7]/div/div/h2/button",
      nutrition_link: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[7]/div/div/div/div/a",

      increase_quantity: "/html/body/div[4]/div/div/div/div/div/div/div/div[3]/span/button[2]",
      decrease_quantity: "/html/body/div[4]/div/div/div/div/div/div/div/div[3]/span/button[1]",
      add_to_order: "/html/body/div[4]/div/div/div/div/div/div/div/div[2]/button",
    },


    order_popup_without_login: {

      small: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[1]/div/label",

      medium_size: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[1]/div/label",  // these xpaths are changing

      large_size: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[2]/div/label",

      extra_size: "/html/body/div[3]/div/div/div/div/div/div/div/div[1]/div[3]/div/div/div/div/div[3]/div/label",

      step_2: "//*[@id='key-Crust']/div/div/h2/button/div/span[1]/strong",
      select_crust: "//*[@id='key-Crust']/div/div/div/div/div[1]/div/label",

      step_3: "//*[@id='key-Select Flavour 1']/div/div/h2/button/div/span[1]/strong",
      select_flavour_1: "//*[@id='key-Select Flavour 1']/div/div/div/div/div[1]/div/label",


      step_4: "//*[@id='key-Select Flavour 2']/div/div/h2/button/div/span[1]/strong",
      select_flavour_2: "//*[@id='key-Select Flavour 2']/div/label",

      step_extra: "//*[@id='key-Extra Toppings']/div[1]/span[1]/strong",
      select_extra: "//*[@id='key-Extra Toppings']/div[2]/div/div[1]/div/label",

      kitchen_dropdown: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[6]/div/div/h2/button",
      kitchen_instr: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[6]/div/div/div/div/textarea",
      nutrition_dropdown: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[7]/div/div/h2/button",
      nutrition_link: "/html/body/div[4]/div/div/div/div/div/div/div/div[1]/div[7]/div/div/div/div/a",

      increase_quantity: "/html/body/div[4]/div/div/div/div/div/div/div/div[3]/span/button[2]",
      decrease_quantity: "/html/body/div[4]/div/div/div/div/div/div/div/div[3]/span/button[1]",
      add_to_order: "/html/body/div[3]/div/div/div/div/div/div/div/div[2]/button",

    },

    cart: {

      cart_link: "//*[@id='basic-navbar-nav']/a",
      cart_link_without_login: "//*[@id='basic-navbar-nav']/a[1]",
      cart_header_link: "//*[@id='basic-navbar-nav']/a",
      voucher_code_input: "//*[@id='root']/section/div/div/div[2]/div[1]/div[1]/div/div/input", //
      voucher_code_error: "/html/body/div[2]/div/div/div/div[1]",

      apply_voucher: "//*[@id='root']/section/div/div/div[2]/div[1]/div[1]/div/button",

      delivery_instr: "//*[@id='root']/section/div/div/div[2]/div[1]/div[2]/div/div/div/div/div[4]/textarea",
      grand_total: "//*[@id='root']/section/div/div/div[2]/div[1]/div[2]/div/div/div/div/div[5]/div[4]/h5[2]",
      confirm_order: "//*[@id='root']/section/div/div/div[2]/div[1]/div[2]/div/div[6]/a",
      restart_order: "//*[@id='root']/section/div/div/div[2]/div[1]/div[2]/div/div/div/div/div[6]/p",
      start_your_order: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/a",

      item_name: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/div/div/div[1]/p",

      item_price: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/div/div/div[1]/h5",
      //*[@id="root"]/section/div/div/div[1]/div[1]/div[2]/div[1]/div/div/div[1]/h5  // if there are multiple items in cart
      item_price_1: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[2]/div/div/div[1]/h5",
      item_price_2: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[3]/div/div/div[1]/h5",
      item_price_3: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[4]/div/div/div[1]/h5",
      item_price_4: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[5]/div/div/div[1]/h5",

      grand_total: "//*[@id='root']/section/div/div/div[2]/div[1]/div[2]/div/div[5]/div[4]/h5[2]",



      delete_item: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/div/div/div[2]/div[1]/button[1]",
      //*[@id="root"]/section/div/div/div[1]/div[1]/div[2]/div[1]/div/div/div[2]/div[1]/button[1]  // if there are multiple items in cart
      delete_item_1: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[2]/div/div/div[2]/div[1]/button[1]",
      delete_item_2: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[3]/div/div/div[2]/div[1]/button[1]",
      delete_item_3: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[4]/div/div/div[2]/div[1]/button[1]",
      delete_item_4: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[5]/div/div/div[2]/div[1]/button[1]",

      increase_quantity: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/div/div/div[2]/div[1]/button[2]",
      //*[@id="root"]/section/div/div/div[1]/div[1]/div[2]/div[1]/div/div/div[2]/div[1]/button[2] // if there are multiple items in cart

      quantity: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[1]/div/div/div[2]/div[1]/div",
      quantity_1: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[2]/div/div/div[2]/div[1]/div",
      quantity_2: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[3]/div/div/div[2]/div[1]/div",
      quantity_3: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[4]/div/div/div[2]/div[1]/div",

      order_details: "//*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div/div/div/div[2]/div[2]/button",
      //*[@id='root']/section/div/div/div[1]/div[1]/div[2]/div[1]/div/div/div[2]/div[2]/button // if there are multiple items in cart

      also_like_item: "//*[@id='root']/section/div/div/div[1]/div[2]/div/div/div[1]/div/h5",
      //*[@id="root"]/section/div/div/div[1]/div[2]/div/div/div[2]/div/h5
      //*[@id="root"]/section/div/div/div[1]/div[2]/div/div/div[3]/div/h5
      //*[@id="root"]/section/div/div/div[1]/div[2]/div/div/div[4]/div/h5


      add: "//*[@id='root']/section/div/div/div[1]/div[2]/div/div/div[1]/div/button",
      //*[@id="root"]/section/div/div/div[1]/div[2]/div/div/div[2]/div/button
      //*[@id="root"]/section/div/div/div[1]/div[2]/div/div/div[3]/div/button

    },

    payment_method: {

      cash_payment_label: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[1]/label",

      cash_place_order: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[1]/div/div/button",
      //*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[1]/div/div/button

      //html/body/div[1]/div[3]/div/div/div[1]/div/form/div/div[1]/div/div/button

      //*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[1]/div/div/button
      //button[@class='login-btn.mt-0']

      credit_card_label: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[2]/label",


      card_no: "//input[@id='creditCard']",
      ///html/body/div/form/div[1]/div/input
      //*[@id="creditCard"]
      //input[@id='creditCard'] //selector hub
      expiry_date: "/html/body/div/form/div[2]/div[1]/input",
      //*[@id="exp"]
      cvc_no: "/html/body/div/form/div[2]/div[2]/div/input",
      //*[@id="cvc"]
      save_details: "//*[@id='x-pay-payment-form-wrapper']/p/input",
      credit_place_order: "//*[@id='x-pay-payment-form-wrapper']/div[2]/div/button",


      jazz_cash_label: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[3]/label",
      //*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[3]/label


      jazz_as_fourth_option: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[4]/label",


      another_no: "//*[@id='jazz-checkbox']",
      jazz_mobile_no: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[4]/form/div/div[2]/div/div/input",

      jazz_order_fourth_option: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[4]/div/div/button",


      another_no: "//*[@id='jazz-checkbox']",
      mobile_no: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[3]/form/div/div[2]/div/div/input",

      jazz_place_order: "//*[@id='root']/div[3]/div/div/div[1]/div/form/div/div[3]/div/div/button",
      //*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[3]/div/div/button
      //*[@id="root"]/div[3]/div/div/div[1]/div/form/div/div[3]/div/div/button


      congrats_text: "/html/body/div[4]/div/div/div/div/p",

      order_placed_text: "/html/body/div[4]/div/div/div/h2",

      tracking_id: "",

      ok_button: "/html/body/div[4]/div/div/div/div/div/button",

      track_order_button: "/html/body/div[4]/div/div/div/button"

    },

    track_order: {

      bad_icon: "/html/body/div/div[3]/main/div[2]/div[1]/div/div/div/div[1]/div[2]/div[1]/div[1]/div/label",
      fair_icon: "/html/body/div/div[3]/main/div[2]/div[1]/div/div/div/div[1]/div[2]/div[1]/div[2]/div/label",
      good_icon: "/html/body/div/div[3]/main/div[2]/div[1]/div/div/div/div[1]/div[2]/div[1]/div[3]/div/label",
      excellent_icon: "/html/body/div/div[3]/main/div[2]/div[1]/div/div/div/div[1]/div[2]/div[1]/div[4]/div/label",
      review_text: "//*[@id='exampleFormControlTextarea1']",
      review_button: "//*[@id='root']/div[3]/main/div[2]/div[1]/div/div/div/div[1]/div[2]/div[3]/button",
      track_button: "/html/body/div/div[3]/main/div[2]/div[1]/div/div/div/div[2]/div[3]/button"
    },

    stores: {

      city_dropdown: "/html/body/div/div[3]/div[2]/div/div[1]/div[1]/div/div/div[2]",
      city_input_text: "/html/body/div/div[3]/div[2]/div/div[1]/div[1]/div/div/div[1]/div[2]/input",
      //*[@id="react-select-2-input"]

      first_result: "/html/body/div/div[3]/div[2]/div/div[1]/div[2]/div[1]",
      second_result: "/html/body/div/div[3]/div[2]/div/div[1]/div[2]/div[2]"
    },

    our_apps: {

      google_play_link: "//*[@id='root']/div[3]/div/div[1]/div/div/a[1]",
      app_store_link: "//*[@id='root']/div[3]/div/div[1]/div/div/a[2]"
    },

    footer: {

      footer_container: "//*[@id='root']/div[4]/div/div[1]",

      about_us: "//*[@id='root']/div[6]/div/div[1]/div[1]/ul/li[2]/a",
      privacy_policy: "//*[@id='root']/div[6]/div/div[1]/div[1]/ul/li[3]/a",
      terms: "//*[@id='root']/div[6]/div/div[1]/div[1]/ul/li[4]/a",
      nutritional_info: "//*[@id='root']/div[6]/div/div[1]/div[1]/ul/li[5]/a",
      download_menu: "//*[@id='root']/div[6]/div/div[1]/div[1]/ul/li[6]/a[1]",
      call_us: "//*[@id='root']/div[6]/div/div[1]/div[2]/ul/li[2]/a",
      feed_back: "//*[@id='root']/div[6]/div/div[1]/div[2]/ul/li[3]/a",
      track_order: "//*[@id='root']/div[6]/div/div[1]/div[3]/ul/li[2]/a",
      store_finder: "//*[@id='root']/div[6]/div/div[1]/div[3]/ul/li[3]/a"

    }
  }
}

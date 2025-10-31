//const { default: track_order } = require("../pages/track_order.cy");

module.exports =
{
  brand: "pizza-hut",
  base_url: "https://ph-sa-web.simplexts.com.au/en", // change it
  prod_url: "https://www.pizzahutpakistan.com/",
  locators: {

    header: {


      login_link: "/html/body/header[1]/nav/div[2]/a",
      cart_button: "//*[@id='empty-card-btn']",  //html/body/header[1]/nav/div[2]/button[1]
      menu_icon: "/html/body/header[2]/nav/div/div[1]/i",
      close_link: "//*[@id='radix-:r6:']/button",
      light_theme: "//*[@id='radix-:r8:']/div[2]/div/button[1]",
      dark_theme: "//*[@id='radix-:r8:']/div[2]/div/button[2]",

      explore_menu: "//*[@id='radix-:r8:']/ul/li[1]/a",
      store_locator: "//*[@id='radix-:r8:']/ul/li[2]/a",
      track_order: "//*[@id='radix-:r8:']/ul/li[3]/a",

      menu_link: "/html/body/header[2]/nav/div/div[2]/a",
      homepage_link: "/html/body/header[1]/nav/div[1]/a[1]",
      delivery_button: "/html/body/header[1]/nav/div[1]/div/button[1]",
      pickup_button: "/html/body/header[1]/nav/div[1]/div/button[2]",

      find_rest: "/html/body/header[2]/nav/a",

      cart_link:"/html/body/header[1]/nav/div[2]/button[1]",
      
      profile_link: "/html/body/header[1]/nav/div[2]/a",
      
      user_name: "/html/body/header[1]/nav/div[2]/a/h5",
      
      logout_button: ""
    },


    cookies_popup: {

      manage_cookies: "//*[@id='onetrust-pc-btn-handler']",

      accept_all: "//*[@id='onetrust-accept-btn-handler']"

    },

    login: {

      phone_input: "/html/body/main/div/div/div/span/div/div/input",
      send_otp: "/html/body/main/div/div/div/span/div/button",

      otp_success: "",

      otp_error: "/html/body/section[1]/ol/li/div[2]/div",

      otp_sent: "",

      otp_value: "/html/body/main/div/div/div/span/div/div/div/div/div[2]/input",


    },

    signup: {


    },

    home_page: {

      reorder: "/html/body/main/div/div[2]/button",
      view_all_menu: "/html/body/main/div/div[7]/a"

    },


    pickup_popup: {

      store_input: "//*[@id='radix-:r3:']/div[2]/div[1]/div[1]/div/input",

      test_store: "//*[@id='radix-:r8g:']/div[2]/div[1]/div[2]/div",

      test_store_get_direction: "//*[@id='radix-:r3:']/div[2]/div[1]/div[2]/div/label/div[2]/button",

      start_order: "//*[@id='radix-:r3:']/div[2]/button",

      close_popup: "//*[@id='radix-:r3:']/button"

    },


    delivery_popup: {

      area_input: "//*[@id='radix-:r0:']/div/div[2]/div[1]/div/div/div/input",

      current_location: "//*[@id='radix-:r0:']/div/div[2]/div[1]/div/button",

      confirm_location: "//*[@id='radix-:r0:']/div/div[2]/button",

      start_order: "//*[@id='radix-:r0:']/div/button",

      close_window: "//*[@id='radix-:r0:']/button"


    },

    account_popup: {



    },


    popups: {



    },


    user_profile: {

      first_name: "/html/body/main/div/div/div/div/div[1]/div/input",

      last_name: "/html/body/main/div/div/div/div/div[2]/div/input",

      phone_no: "/html/body/main/div/div/div/div/div[3]/div/input",

      otp_value:"//*[@id='radix-:r3o:']/div/div[2]/div/div/div[2]/input",

      save_changes:"//*[@id='radix-:r3o:']/div/div[3]/div/button",

      otp_error:"",

      email_address: "/html/body/main/div/div/div/div/div[4]/div/input",

      email_address_error:"/html/body/section[1]/ol/li/div[2]/div",

      date_of_birth: "/html/body/main/div/div/div/div/div[5]/div/input",

      age_group: "//*[@id='r1']",

      age_group: "//*[@id='r2']",

      age_group: "//*[@id='r3']",


      male_gender: "//*[@id='male']",

      female_gender: "//*[@id='female']",

      other_gender: "//*[@id='other']",


      stay_connected: "/html/body/main/div/div/div/div/div[8]/button",

      push_notification: "/html/body/main/div/div/div/div/div[9]/button",

      email_notification: "/html/body/main/div/div/div/div/div[10]/button",

      submit: "/html/body/main/div/div/div/button"



    },

    logout_link: {

      profile_link: "",

      logout_button: ""
    },


    menu_page: {

      heart_1: "//*[@id='deals']/div/div[1]/div[1]/button",

      add_1: "//*[@id='deals']/div/div[1]/div[2]/div/button",

      heart_2: "//*[@id='deals']/div/div[2]/div[1]/button",
      //html/body/main/div/div/div/div[1]/div[1]/div/div[2]/div[1]/button

      add_2: "//*[@id='deals']/div/div[2]/div[2]/div/button",

      heart_3: "//*[@id='deals']/div/div[3]/div[1]/button",

      add_3: "//*[@id='deals']/div/div[3]/div[2]/div/button"

    },


    item_popup: {

      drink_1: "//*[@id='radio-0-55']",
      drink_2: "//*[@id='radio-1-55']",
      drink_3: "//*[@id='radio-2-55']",
      drink_4: "//*[@id='radio-3-55']",

      add_to_cart: "//*[@id='radix-:r3o:']/div/div[2]/div[3]/button",

      increase_quantity: "//*[@id='radix-:r1s:']/div/div[2]/div[3]/div/button[2]",
      decrease_quantity: "//*[@id='radix-:r1s:']/div/div[2]/div[3]/div/button[1]",
      close_popup: "//*[@id='radix-:r1s:']/button",

      cart_addition_success:"",

    },

    channel_popup: {

      delivery_link: "//*[@id='radix-:r3l:']/div/div[2]/div/div/button[1]",

      first_address:"//*[@id='radix-:ra9:']/div/div[2]/div[1]/div/label[1]",

      second_address:"//*[@id='radix-:ra9:']/div/div[2]/div[1]/div/label[2]",

      third_address:"//*[@id='radix-:ra9:']/div/div[2]/div[1]/div/label[3]",

      fourth_address:"//*[@id='radix-:ra9:']/div/div[2]/div[1]/div/label[4]",

      add_new_address:"//*[@id='radix-:ra9:']/div/div[2]/div[2]/button",

      start_order:"//*[@id='radix-:ra9:']/div/button",


      pickup_link: "//*[@id='radix-:r3l:']/div/div[2]/div/div/button[2]",

      search_store:"//*[@id='radix-:rac:']/div[2]/div[1]/div[1]/div/input",

      first_store:"//*[@id='radix-:rac:']/div[2]/div[1]/div[2]/div/label",




    },


    address_page: {



    },


    order_history: {



    },

    favorites_page: {



    },

    cart: {

      explore_menu: "/html/body/main/div/div/div[2]/a",

      item_price: "/html/body/main/div/div/div[1]/div[1]/div[1]/div/div[2]/div[1]/h6[2]",
      item_details: "/html/body/main/div/div/div[1]/div[1]/div[1]/div/div[2]/div[2]/button",
      increase_quantity: "/html/body/main/div/div/div[1]/div[1]/div[1]/div/div[2]/div[2]/div/button[2]",
      item_amount: "/html/body/main/div/div/div[1]/div[1]/div[1]/div/div[2]/div[2]/div/span",
      delete_item: "/html/body/main/div/div/div[1]/div[1]/div[1]/div/div[2]/div[2]/div/button[1]",

      voucher_input: "/html/body/main/div/div/div[2]/div[1]/input",
      voucher_apply: "/html/body/main/div/div/div[2]/div[1]/button",

      voucher_error:"/html/body/section[1]/ol/li/div[2]/div",
      voucher_success:"",
      discount:"/html/body/main/div/div/div[2]/div[3]/div[2]/span[2]",
      
      special_instr: "/html/body/main/div/div/div[2]/div[4]/textarea",
      
      check_out: "/html/body/main/div/div/div[2]/button",

      donation_input: "/html/body/main/div/div/div[1]/div[2]/div[2]/div/div/input",

      donate_5:"/html/body/main/div/div/div[1]/div[2]/div[2]/div/button[1]",

      donate_10:"/html/body/main/div/div/div[1]/div[2]/div[2]/div/button[2]",

      donate_15:"/html/body/main/div/div/div[1]/div[2]/div[2]/div/button[3]",

      donation_add: "/html/body/main/div/div/div[1]/div[2]/div[2]/div/div/button",

      donation_amount:"/html/body/main/div/div/div[2]/div[3]/div[3]/span[2]",

      add_also_link_item_1: "/html/body/main/div/div/div[1]/div[1]/div[2]/div/div[1]/div/button",
      
      add_also_link_item_2: "/html/body/main/div/div/div[1]/div[1]/div[2]/div/div[2]/div/button",

      total_bill:"/html/body/main/div/div/div[2]/div[3]/div[4]/span[2]",

      cart_login_no: "/html/body/main/div/div/div[1]/div/div/div/span/div/div/input",
      
      cart_send_otp: "/html/body/main/div/div/div[1]/div/div/div/span/div/button",

      select_payment_method:"/html/body/main/div/div/div[2]/button",

      cash_payment:"//*[@id='Cash_1']",
      
      online_payment:"//*[@id='Card_2']",
      
      card_on_arrival:"//*[@id='CDD_3']",
      
      place_order:"/html/body/div[4]/div/button",
      
      close_popup:"/html/body/div[4]/button",

      track_order:"/html/body/main/div/div/div/button",


      order_success_text:"/html/body/main/div/div/div/p",

      order_price:"/html/body/main/div/div/div/div[1]/h6[1]",

      order_date:"/html/body/main/div/div/div/div[1]/h6[2]",

      payment_method:"/html/body/main/div/div/div/div[2]/h6[2]",

      order_id:""



    },

    late_login: {



    },


    payment_method: {


    },

    store_locator: {


    },

    track_order: {



    },

    careers_page: {


    },


    footer: {





    }

  }

}


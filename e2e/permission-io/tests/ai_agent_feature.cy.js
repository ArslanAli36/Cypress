import login_page from "../pages/login_page.cy.js";
import home_page from "../pages/home_page.cy.js";
import permission_agent from "../pages/permission_agent.cy.js";

describe('Permission IO test cases', () => {
   
    
    it('AI page loads correctly and chat interface is visible', () => {

    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);

    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(8000);
    per_agent.verify_headings_text();
    per_agent.verify_chat_interface();


    })
    
    
    it('Input field and send button are functional', () => {

    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);

    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(8000);
    per_agent.select_option();
    per_agent.send_message("QA Testing");

    })

    
    it('Verify Placeholder text', () => {
    
    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);

    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(5000);
    per_agent.select_option();
    per_agent.verify_placeholder_text();

    })


    it('Send simple text messages and validate responses', () => {
    
    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);

    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(5000);
    per_agent.select_option();
    per_agent.send_message("QA Testing");
    
    })


    it('Validate timestamps on messages', () => {
    
    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);

    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(8000);
    per_agent.select_option();
    per_agent.send_message("QA Testing");
    cy.wait(8000);
    per_agent.validate_timestamps();

    })


    it('Verify message history persistence during session', () => {
    
    cy.viewport(1350, 900);
    cy.visit("https://ask.permission.io/ai");
    cy.wait(7000);
    const h_page = new home_page();
    const l_page = new login_page();
    const per_agent = new permission_agent();
    h_page.accept_cookies();
    h_page.login_page();
    cy.wait(5000);
    l_page.setEmail("arslanali_3@hotmail.com");
    l_page.setPassword("Arslanmuna123@");
    l_page.login();
    cy.wait(5000);
    per_agent.select_option();

    per_agent.send_message("QA Testing");
    cy.wait(8000);
    
    first_input_text = "//*[@id='root']/div/div/div/div[2]/div[2]/div[1]/div[1]/div/div[2]/div/div/div/div/div[1]/div/div[1]/p";

    cy.xpath(first_input_text).invoke('text').then((response_text) => {

    per_agent.send_message("What is permission io tool?");
    cy.wait(5000);
    per_agent.send_message("Is permission io better than other AI tools?");
    cy.wait(5000);
  
    cy.xpath(first_input_text).should('have.text', response_text);
        
    });

  })

})

  
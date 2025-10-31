class Dashboard {

     sales_history_path = "//*[@id='layout-wrapper']/div[2]/div/div/div/div[1]/div[1]/div[2]/div[2]/div";

     order_status_red = "/html/body/div/div[2]/div[2]/div/div/div/div[1]/div[2]/div[2]/div/div/div/div[1]/div/div/div/svg/g/g/g/g/g[2]";


    sales_history(){
      
        
        cy.xpath("").scrollIntoView();
        cy.wait(10000);
        cy.xpath(this.sales_history_path).trigger('mouseover')
        // cy.xpath(this.sales_history_path).should('be.visible')
        // cy.xpath(this.sales_history_path).invoke('show').click()
   

    }

   
    order_history(){


    }

    
    order_status(){

        cy.wait(10000);
        cy.xpath("").trigger('mouseover')
    }

}

export default Dashboard;
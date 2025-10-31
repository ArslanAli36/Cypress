describe('Image upload Test', () => {
   
    it.only('First test', () => {

    cy.viewport(1366, 768);


cy.visit("https://thecaremd.arhamsoft.net/signup");

    
 
//    cy.xpath("/html/body/div[3]/div/div/div/div/div[1]/form/div[7]/div[2]/input").click();
//      cy.get('#file-input');
    cy.wait(8000);

    cy.fixture('5.png', 'binary').then(fileContent => {
        cy.xpath('/html/body/div[3]/div/div/div/div/div[1]/form/div[7]/div[2]/input').attachFile({
        
        fileContent,
        fileName: '5.png',
        mimeType: 'image/jpg',
        encoding: 'utf-8'
          });
        });


})
  
  
})

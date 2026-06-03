const {test,expect}=require('@playwright/test');
test('ExampleLocators',async({page})=>{
    await page.goto('https://www.demoblaze.com/');
    const pageName=await page.title();
    console.log('page name is',pageName);
    expect (pageName).toBe('STORE');
    await page.waitForSelector("//div[@id='tbodyid']//div//h4//a");
    const productname =await page.$$("//div[@id='tbodyid']//div//h4//a");
    for(const product of productname)
    {
        const productText = await product.textContent();
        console.log('product name is',productText);
    }
 
})
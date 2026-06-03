const{test,expect}=require('@playwright/test');

test('Homepage',async({page})=>{
    await page.goto('http://localhost:5003/Home');
    const pageTitle=await page.title();
    console.log('page title is',pageTitle);
    //expect(pageTitle).toBe('STORE');

    const pageURL = await page.url();
    console.log('page url is',pageURL);
    const pageSource = await page.content();
    console.log('page source is',pageSource);
    //expect(pageURL).toBe('https://www.demoblaze.com/');
//page.waitForSelector("//div[@class='container']//div//h4");
    //page.waitForTimeout(3000);
   /*const productsname=await page.$$("//div[@class='container']//div//h4");
   for(const productname of productsname)
    {
        const productnameText = await productname.textContent();
        console.log('product name is',productnameText);
    }*/
   
})
const {test,expect}=require('@playwright/test');
test('Autosuggestion',async({page})=>{
    await page.goto('https://www.booking.com/');
    await page.locator("//input[@name='ss']").fill('Taupo');
    await page.waitForSelector("//div[@class='b08850ce41 d704c15739']");
   const options=await page.$$("//div[@class='b08850ce41 d704c15739']");
   for(var option of options){
    const optionText=await option.textContent();
    console.log('option is',optionText);
    if(optionText.includes('Taupo')){
        await option.click();
        break;
    }
   }
})
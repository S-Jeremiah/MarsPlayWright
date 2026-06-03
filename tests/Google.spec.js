const{test,expect}= require('@playwright/test');
test('Google page',async({page})=>{
    await page.goto('https://www.google.com/');
    const pagetitle=await page.title();
    console.log('page title is',pagetitle);
    expect(pagetitle).toBe('Google');

    await page.fill("textarea[name='q']",'demoblaze');
    //await page.fill("textarea[name='q']",'Enter');
    await page.keyboard.press('Enter');
   // await page.waitForSelector('id=_4RPDabCBA8aanesP85CO-QI_49');
  //  await page.click('id=_4RPDabCBA8aanesP85CO-QI_49');
  await page.click("//h3[contains(normalize-space(), 'Demo Blaze')]")
   //const pageTitle=await page.title();
    //console.log('page title is',pageTitle);
    //expect(pageTitle).toBe('STORE');
    const pagenames =await page.$$("//div[@class='dURPMd']//div//span//h3");

    for(const pagename of pagenames)
    { 
        const pagenameText = await pagename.textContent();
        console.log('page name is',pagenameText);

    }
});
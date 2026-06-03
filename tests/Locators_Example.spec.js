const{test,expect}=require('@playwright/test');
test('Locators_Example',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const pageName = await page.title();
    console.log('page name is',pageName);
    expect(pageName).toBe('OrangeHRM');

    const companyLogo = await page.getByAltText('company-branding');
    await expect(companyLogo).toBeVisible();


    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button',{name:'Login'}).click();
    //const name=await page.locator("//p[@class='oxd-userdropdown-name']");
    //await expect(await page.getByText(name)).toBe('New Name user');
    const allframes=await page.frames();
    console.log("no of frames",allframes.count);

})


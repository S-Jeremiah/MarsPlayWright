const {test,expect}=require('@playwright/test')
test('Webtable',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    expect (await page.title()).toBe('Automation Testing Practice');

    const table=page.locator("//table[@id='productTable']")

    //No of coulmns
 const colunms=await table.locator("//thead//tr//th");
 console.log("total no of coulnms ",await colunms.count());

 expect(await colunms.count()).toBe(4);


 //Noofrows
const rows=await table.locator("//tbody//tr");
console.log("total no of rows ",await rows.count());
//expect(await rows.count()).toBe(5);

 /*const matchedrows=rows.filter({
    has: page.locator("td"),
    hasText : "Smartwatch"

})
await matchedrows.locator('input').check();*/
await selectoptions(rows,page,'Laptop');
await selectoptions(rows,page,'Tablet');
await selectoptions(rows,page,'Smartwatch');
await page.waitForTimeout(3000);

const pages=await page.locator('.pagination li a');
console.log("total number of pages is",await pages.count());

for(let p=0; p<await pages.count();p++)
{

    if(p>0)
    {
       await pages.nth(p).click();
    }

    for(var i=0;i<await rows.count();i++)
    {
      const row=rows.nth(i);
      const tds=row.locator('td');
        for(var j=0;j<await tds.count();j++)
        {
            console.log(await tds.nth(j).textContent());
        }
    }
}
 await page.waitForTimeout(3000);
})

async function selectoptions(rows,page,name){
 const matchedrows=rows.filter({
    has: page.locator("td"),
    hasText : name

})
await matchedrows.locator('input').check();
}

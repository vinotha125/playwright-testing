// const{test,expect}=require('@playwright/test');

// test('Locate Multiple Elements',async({page})=>{

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{
//         waitUntil:'networkidle'
//     });
//     const links=await page.$$('a');
//     for (const link of links)
//     {
//         const linktext=await link.textContent();
//         console.log(linktext);
//     }
//     const products=await page.$$("//div[@id='tbodyid']/div/h4/a");
//     for (const product of products)
//     {
//         const pdtName=await product.textContent();
//         console.log(pdtName);
//     }
// });
const {test,expect} = require('@playwright/test');

test('Locator Built-in Element Test', async ({ page }) => {
  
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  const  logo=await page.getByAltText('company-branding');
  await expect(logo).toBeVisible();
  console.log("Logo is visible");

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').type('admin123');

  await page.getByRole('button', { type: 'submit' }).click();

  await page.waitForLoadState('domcontentloaded');

  await page.getByText('John Doe').waitFor();
  const dashboardHeader= await page.getByText('John Doe');
  await expect(dashboardHeader).toBeVisible();
   // or can write as below
  //  await expect(await page.getByText('John Doe')).toBeVisible();

//     or can write as below
    const name=await page.locator('xpath=//p[@class="oxd-userdropdown-name"]').textContent();
    await expect(await page.getByText(name)).toBeVisible();

  console.log("Login is successful and Dashboard is visible");

})

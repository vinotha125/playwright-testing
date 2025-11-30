// const {test, expect}=require('@playwright/test');

// test('Input box & Radio Buttons', async ({page})=>{

//     await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'domcontentloaded'});

//     //Inputbox - first name
//     await expect.soft(page.locator("//input[@id='name']")).toBeVisible();
//     await expect.soft(page.locator("//input[@id='name']")).toBeEmpty();
//     await expect.soft(page.locator("//input[@id='name']")).toBeEditable();
//     await expect.soft(page.locator("//input[@id='name']")).toBeEnabled();

//     // page.locator("//input[@id='name']").fill('Kowsalya');
//     await page.fill("//input[@id='name']",'Kowsalya');
//     await page.waitForTimeout(3000);

//     //scroll down
//     const element=page.locator("//label[@for='days']");
//     await element.scrollIntoViewIfNeeded();

 
//     //Radio button
//     await page.locator("//input[@id='female']").check();

//     await page.waitForTimeout(3000);

//     //This checks that Female radio button is selected.
//     await expect.soft(await page.locator("//input[@id='female']").isChecked()).toBeTruthy(); //toBeTruthy() -> The condition/value must be True - When a checkbox should be checked
//     //This checks that male radio button is not selected.   
//     await expect.soft(await page.locator("//input[@id='male']").isChecked()).toBeFalsy();  //toBeFalsy() -> The condition/value must be False - When a checkbox should not be checked
//     await expect.soft(page.locator("//input[@id='female']")).toBeChecked(); //Verify checkbox/radio is selected


//     //single Checkbox button
//     await page.locator("//input[@id='sunday' and @type='checkbox']").check();
//     await expect.soft(page.locator("//input[@id='sunday']")).toBeVisible();
//     await expect.soft(page.locator("//input[@id='sunday']")).toBeChecked();
//     await expect.soft(page.locator("//input[@id='sunday']").isChecked()).toBeTruthy();

//     //mutliple checkbox
//     const checkboxes=[
//         '//input[@id="monday"]',
//         '//input[@id="wednesday"]',
//         '//input[@id="friday"]'
//     ];
// for(const checkbox of checkboxes){
//     await page.locator(checkbox).check();
//     await expect.soft(page.locator(checkbox)).toBeChecked();
// }
// await page.waitForTimeout(8000);
// //unselect multiple checkbox which is already selected
// for(const checkbox of checkboxes){
//     if (await page.locator(checkbox).isChecked())
//     {
//     await page.locator(checkbox).uncheck();
//     }
// }

// await page.waitForTimeout(3000);
// });
  const { test, expect } = require('@playwright/test');

test('Input box & Radio Buttons', async ({ page }) => {

    // Blogger site loads very slow → use "load" + increased timeout
    await page.goto('https://testautomationpractice.blogspot.com/', {
        waitUntil: 'load',
        timeout: 60000
    });

    // ---------------- INPUT BOX ----------------
    const nameInput = page.locator('#name');

    await expect.soft(nameInput).toBeVisible();
    await expect.soft(nameInput).toBeEmpty();
    await expect.soft(nameInput).toBeEditable();
    await expect.soft(nameInput).toBeEnabled();

    await nameInput.fill('vinotha');

    // Scroll into view
    await page.locator('label[for="days"]').scrollIntoViewIfNeeded();

    // ---------------- RADIO BUTTONS ----------------
    const female = page.locator('#female');
    const male = page.locator('#male');

    await female.check();

    await expect.soft(female).toBeChecked();
    await expect.soft(male).not.toBeChecked();

    // ---------------- SINGLE CHECKBOX ----------------
    const sunday = page.locator('#sunday');
    await sunday.check();
    await expect.soft(sunday).toBeChecked();

    // ---------------- MULTIPLE CHECKBOXES ----------------
    const checkboxes = ['#monday', '#wednesday', '#friday'];

    for (const box of checkboxes) {
        const checkbox = page.locator(box);
        await checkbox.check();
        await expect.soft(checkbox).toBeChecked();
    }

    // Uncheck them
    for (const box of checkboxes) {
        const checkbox = page.locator(box);
        if (await checkbox.isChecked()) {
            await checkbox.uncheck();
        }
    }
});

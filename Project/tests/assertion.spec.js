import {test,expect} from '@playwright/test';

test('Assertion example',async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/register',{waitUntil:'domcontentloaded'});

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    const logoElement=await page.locator('.header-logo')
    await expect(logoElement).toBeVisible();

    await page.waitForTimeout(2000);

        //Radio button
    const maleRadioButton= page.locator('#gender-male')
    await maleRadioButton.click()
    await expect(maleRadioButton).toBeChecked();

    //Newsletter checkbox (use label locator to find the associated input)
    const newsletterCheckbox = page.locator('#NewsLetterSubscriptions_0__IsActive');
    await newsletterCheckbox.uncheck();
    await expect(newsletterCheckbox).not.toBeChecked();

    await page.waitForTimeout(2000);

    //to have attribute
    const regButton= page.locator('#register-button')
    await expect(regButton).toHaveAttribute('type','submit');

    //to have class
    const searchBox= page.locator('input[id="small-searchterms"]')
    await expect(searchBox).toHaveClass(/search-box-text/)

    await page.waitForTimeout(2000);

    //toBeEnabled
    const searchStoreBox= page.locator('input[id="small-searchterms"]')
    await expect(searchStoreBox).toBeEnabled();

    await page.waitForTimeout(2000);

    //tohavetext
    const welcomeText= page.locator("div[class='page-title'] h1")
    await expect(welcomeText).toHaveText('Register');
    await expect(welcomeText).toContainText('Reg');

    //tohaveValue(value)
    const emailInput=await page.locator('#Email');
    await emailInput.fill('test@demo.com');
    await expect(emailInput).toHaveValue('test@demo.com')

    await page.waitForTimeout(2000);

    //tohaveCount
    // const dob = page.locator('select[name="DateOfBirthMonth"] option');
    // await expect(dob).toHaveCount(13);
})  

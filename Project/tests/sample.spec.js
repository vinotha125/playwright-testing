const {test,expect}=require('@playwright/test');

test('home page has title',async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html',{waitUntil:'domcontentloaded'});

    const pageTitle=await page.title();
    console.log('page title is:',pageTitle);
    await expect(page).toHaveTitle('STORE');

    const pageURL=page.url();
    console.log('the page url is',pageURL);
    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

    await page.screenshot({path:'homepage.png'});



})
import {test,chromium,browser,page,expect} from '@playwright/test';


test('First test', async()=>{

    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');

    await page.pause();

});
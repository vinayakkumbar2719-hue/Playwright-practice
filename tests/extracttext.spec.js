import {test,expect} from '@playwright/test';


test('extract and display text on console',async({page})=>{
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/');
    await page.locator('#username').fill('mynameiserror');
    await page.locator('#password').fill('learning');
    await page.locator('#signInBtn').click();
    const text = await page.locator('[style*="block"]').textContent();
    await expect(page.locator('[style*="block"]')).toContainText(text);


    await page.fill('#username','rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    
    console.log(await page.locator('.card-body a').first().textContent());
    console.log(await page.locator('.card-body a').nth(1).textContent());

    

});
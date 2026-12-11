import {test} from '@playwright/test';

test('locators', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
})
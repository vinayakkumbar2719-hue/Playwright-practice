import{test,expect} from '@playwright/test';


test('handling windows', async({page,context})=>{
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('.blinkingText').first().click()    
    ])

    console.log(await newPage.locator('.im-para.red').textContent());
})


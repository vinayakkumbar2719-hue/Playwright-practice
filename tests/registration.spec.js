import {test,expect} from '@playwright/test';

test('register and login',async({page})=>{
    await page.goto('https://www.rahulshettyacademy.com/client');
    await page.locator('a[class="text-reset"]').click();
    await page.locator('#firstName').fill('vinayak');
    await page.locator('#lastName').fill('kumbar');
    await page.locator('#userEmail').fill('vinayakkumbar29002@getMaxListeners.com');
    await page.locator('#userMobile').fill('1234567890');
    await page.locator('select[formcontrolname="occupation"]').selectOption('Student');
    await page.locator("input[value='Male']").check();
    await page.locator('#userPassword').fill('Welcome01#');
    await page.locator('#confirmPassword').fill('Welcome01#');
    await page.locator("input[type='checkbox']").click();
    console.log(await page.locator("input[type='checkbox']").isChecked());
    await expect(page.locator("input[type='checkbox']")).toBeChecked();
    await page.locator('#login').click();
    // await expect(page.getByText('Account Created Successfully')).toBeVisible();

})
import {test,expect} from '@playwright/test'


let email = 'vinayakk73346@gmail.com';
const password = 'Welcome01#';
const phoneNumber = '9788965432';


test('e2e checkout', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    // await page.locator("a[class='text-reset']").click()
    // await expect(page).tohaveURL('https://rahulshettyacademy.com/client/#/auth/register')
    // await page.locator('#firstName').fill('john')
    // await page.locator('#lastName').fill('doe')
    // await page.locator('#userEmail').fill(email)
    // // email = email.split('@')[0] + Math.floor(Math.random() * 1000) + '@' + email.split('@')[1]
    // await page.locator('#userMobile').fill(phoneNumber)
    // await page.locator("select[class*='custom-select']").selectOption({label: 'Student'})
    // await page.locator('input[value="Male"]').check()
    // await page.locator('#userPassword').fill(password)
    // await page.locator('#confirmPassword').fill(password)
    // await page.locator('input[type="checkbox"]').check()
    // expect(page.locator('input[type="checkbox"]')).toBeChecked()
    // await page.locator('#login').click()
    // await expect(page.locator('h1[class="headcolor"]')).toHaveText('Account Created Successfully')

    // await page.getByRole('button',{name:'Login'}).click()
    await page.locator('#userEmail').fill('')
    await page.locator('#userEmail').fill(email)
    await page.locator('#userPassword').fill(password)
    await page.locator('#login').click()
    // await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard')
    await page.locator('.card').first().waitFor()
    const products = await page.locator('.card')
    for (let i = 0; i < await products.count(); ++i) {

        if(await products.nth(i).locator('b').textContent() === 'ZARA COAT 3'){
            await products.nth(i).locator('text= Add To Cart').click()
            break;
    
        }
    }
    // click on cart and perform actions on cart page

    await page.locator('[routerlink*="cart"]').click()
    await expect(page.locator('h3:has-text("ZARA COAT 3")')).toHaveText('ZARA COAT 3')
    await page.locator('text=Checkout').click()

    const emverify = await page.locator('label[style="color: lightgray; font-weight: 600;"]').textContent()
    await expect(emverify).toEqual(email)

    //Enter card details and perform checkout
    await page.locator('input[placeholder="Select Country"]').pressSequentially('ind')
    const countries = await page.locator('button[class="ta-item list-group-item ng-star-inserted"]').allTextContents()
    console.log(countries)

    for (let i = 0; i < countries.length; ++i) {
        if(countries[i] === ' India'){
            await page.locator('button[class="ta-item list-group-item ng-star-inserted"]').nth(i).click()
            break;
        }
    }
    
    await page.pause()



})

// CVV Code 
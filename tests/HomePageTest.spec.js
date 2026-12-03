/*
// import { test, expect } from '@playwright/test';

// test('Homepage', async ({ page }) => {
//     await page.goto('https://in.bookmyshow.com/explore/home/chennai');

//     const pageTitle = await page.title();
//     console.log("Page title is:", pageTitle);

//     await expect(page).toHaveTitle(
//         'Movie Tickets, Plays, Sports, Events & Cinemas near Chennai - BookMyShow Chennai.'
//     );

//     const pageUrl = page.url();
//     console.log("Page URL is:", pageUrl);

//     await expect(page).toHaveURL(
//         'https://in.bookmyshow.com/explore/home/chennai'
//     );
// });
*/
/*
// import { test, expect } from '@playwright/test'

// test('Homepage', async ({ page }) => {
//     await page.goto('https://chatgpt.com/')

//     const pageTitle = await page.title()
//     console.log("Page title is:", pageTitle)

//     await expect(page).toHaveTitle('ChatGPT')

//     const pageUrl = page.url()
//     console.log("Page URL is:", pageUrl)

//     await expect(page).toHaveURL(
//         'https://chatgpt.com/')
// })
*/
/*
// import {test ,expect  } from '@playwright/test'
// test ('HomePage',async({page})=>{
    
//     await page.goto('https://www.google.com/maps/@8.2678666,77.5049425,2989m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D')
//     const pageTitle=await page.title()
//     console.log("page title is:",pageTitle)
   
//     await expect(page).toHaveTitle('Google Maps')
//     const pageUrl=page.url()
//     console.log("page url is:",pageUrl)
//     await expect(page).toHaveURL('https://www.google.com/maps/@8.2678666,77.5049425,2989m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D')
// })
*/









import{test,expect} from'@playwright/test'
test ('Homepage',async({page})=>{
    await page.goto('https://www.google.com/maps/@8.2678666,77.5049425,2989m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D')
    const pageTitle=await page.title
    console.log("page title is:",pageTitle)

    await expect(page).toHaveTitle('Google Maps')
    const pageUrl=page.url()
    console.log("page url is:",pageUrl)
    await expect(page).toHaveURL('https://www.google.com/maps/@8.2678666,77.5049425,2989m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D')
    
})
// import { test, expect } from '@playwright/test';

// test('IFrame', async ({ page }) => {

//     await page.goto('https://demo.automationtesting.in/frames.html');

//     await page.locator('a[href="#Multiple"]').click();

//     // Parent frame
//     const parentFrame = page.frame({
//         url: 'https://demo.automationtesting.in/MultipleFrames.html'
//     });

//     // Child frames
//     const childFrame = parentFrame.childFrames();

//     await childFrame[0]
//         .locator('input[type="text"]')
//         .fill('Hello All !!');
// });



import{test,expect}from'@playwright/test'
test('iframe',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    
    
    // Parent frame
   const parentFrame = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
   const childFrame=parentFrame.childFrames()[0]
     await childFrame.locator('[type="text"]').fill('Hello All !!');

     await page.waitForTimeout(3000)

     // Child frames
    await childFrame.locator('//class="AB7Lab Id5V1"').check();

await childFrame.locator('//input[@type="checkbox"]').check();

await childFrame.locator('//button[contains(text(),"Next")]').click();

     
       
})
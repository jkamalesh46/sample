import{test,expect} from '@playwright/test'
test('screenshort',async({page})=>{
    await page.goto('https://www.flipkart.com/')
await page.waitForTimeout(4000)
await page.screenshot({path:'tests/screenshort/'+'homepage.png'})

})

test('fullpage',async({page})=>{
    await page.goto('https://www.flipkart.com/')
await page.waitForTimeout(4000)
await page.screenshot({path:'tests/screenshort/'+ Date.now()+'fullpage.png',fullPage:true})

})

test.only('element screenshort',async({page})=>{
    await page.goto('https://www.amazon.in/ASIAN-Wonder-13-Sports-Running-Shoes/dp/B01N54ZM9W/ref=sr_1_1?_encoding=UTF8&content-id=amzn1.sym.03b732a9-d8a6-42eb-8e31-1450d66b50fc&dib=eyJ2IjoiMSJ9.Klh8aAK4J3sROFgBXZT57ZzLs3hi10JTahlHhf7OjMLETWRPfXRfPQcKKcEwIcVicZt8YqeSK-83rse_crdyC82QsqDbTj_SYsigqsGbIk7V-_RsMb6j91mPCFKmGDg6aDEhqR9iMNdoqJV4NasldmqAGF3XYyPWbRn2Ty268wsUXQF2IRxdmVrqTxxpHIQdn6UEEGflY4CwnYRrDfLqJP0P77myRguiAqMDXk4WlDLSI20m--mI86N9Sx2eTi1tPx8IRFo4YoMg2q0kCmkI7jiIzM8NcGQ6hPi5JUYBQPw.1NyKc7aU8lwuLF76ne7oiUFc3DX0GWHyAgbV3zcFJ48&dib_tag=se&pd_rd_r=7281539f-34b6-4edf-b5c9-a3bb9bfb2ce5&pd_rd_w=pkrcF&pd_rd_wg=fptWn&qid=1788517648&refinements=p_36%3A-60000&s=shoes&sr=1-1&th=1&psc=1')
    await page.waitForTimeout(3000)
    await page.locator('span#productTitle').screenshot({path:'tests/screenshort/'+'elementscreenshort.png'})
})
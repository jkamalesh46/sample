import{test,expect} from '@playwright/test'
test('Auto suggest',async({page})=>{
    await page.goto('https://www.ixigo.com/')

   await page.locator('outline-none w-full bg-transparent placeholder:text-disabled pt-3 focus:caret-selection text-primary placeholder:opacity-0 focus:placeholder:opacity-100 font-medium text-lg !pt-5') .fill('che')
  
 await page.waitForSelector('body-sm text-secondary group-data-[disabled=true]:text-disabled');


const option=await page.$$('body-sm text-secondary group-data-[disabled=true]:text-disabled')

for (let country of option){
          const value = await country.textContent();
           console.log(value);

    if (value.includes('chennai')){
        await country.click();
        break;
    }
    await page.waitForTimeout(30000)
}
await page.waitForTimeout(30000)
})
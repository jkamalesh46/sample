import{test,expect}from'@playwright/test'
test('Handling tables',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')


    const table = await page.locator('#productTable')

//total number of rows and columns
const columns = await table.locator('thead tr th')
console.log("No of columns:",await columns.count())


expect(await columns.count()).toBe(4)



const rows = await table.locator('tbody tr')
console.log("No of rows:",await rows.count())



//2.Select checkbox for product

const matchedRows = rows.filter({
    has:page.locator('td'),
    hasText:'Smartphone'

})

const checkBox = matchedRows.locator('input').first()
await checkBox.check()

await page.waitForTimeout(3000)





//3.Select multiple products

await selectProducts(rows,page, 'Smartwatch'),
await selectProducts(rows,page, 'Laptop'),
await selectProducts(rows,page, 'Tablet'),
await selectProducts(rows,page,'Wireless Earbuds'),


  
await page.waitForTimeout



async function selectProducts(rows,page,name){

 
    const matchedRows = rows.filter({
    has:page.locator('td'),
    hasText: name
})

await matchedRows.locator('input').check()
await page.waitForTimeout(3000)

}




// 4.Print all products details using loop

for(let i = 0; i < await rows.count(); i ++){
    const row = rows.nth(i)
const tds = row.locator('td')

     for(let j = 0; j < await rows.count()-1;  j ++){
        console.log(await tds.nth(j).textContent())
     }


}




// 5.Print page using pagination:

const pages = await page.locator('.pagination li a');
console.log("No of pages:", await pages.count())

for(let p=0; p < await pages.count(); p ++){
    if (p > 0){
        await pages.nth(p).click()
    }
}

for (let i = 0; i < await rows.count(); i ++){
    
    const row = rows.nth(i)
    const tds = row.locator('td')
    for(let j = 0; j < await tds.count() -1 ; j ++){
        console.log(await tds.nth(j).textContent())
    }
}
})

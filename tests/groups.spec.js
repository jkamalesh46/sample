import{test,expect} from '@playwright/test'

test.beforeAll(async()=>{
    console.log("This is before all hook")
})

test.beforeAll(async()=>{
    console.log("This is before each hook")
})

test.beforeAll(async()=>{
    console.log("This is after each hook")
})
test.beforeAll(async()=>{
    console.log("This is after all hook")
})

test.describe('Group1',()=>{
    test('test1',async({page})=>{
        console.log("This is test1")
    })
 
    test('test2',async({page})=>{
        console.log("This is test2")
    })
    test.describe('Group2',()=>{
    test('test3',async({page})=>{
        console.log("This is test3")
    })
    
    test('test4',async({page})=>{
        console.log("This is test4")
    })
    })
    })
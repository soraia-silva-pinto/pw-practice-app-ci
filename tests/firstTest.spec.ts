import {test} from '@playwright/test'

// test.beforeAll(()) => {}                             // Hook that can be used if you have a general precondition before all tests started

test.beforeEach(async({page}) =>{                       // Hook > para os steps que iamos repetir em cada teste
    await page.goto('/')
    await page.getByText ('Forms').click()    
})


test('The first test', async ({page}) =>{
    await page.pause(); 
await page.getByText ('Form Layouts').click()
})



test('-navigate to the datepicker page', async ({page}) =>{
    await page.getByText ('Datepicker').click()
    })


//test.afterEach ()                                     // Hook that can be used to run something after eac test
//test.afterAll ()                                      // Hook that can be used to do something after all tests


// if we want to create a suite 

test.beforeEach(async({page})=>{
    await page.goto('/')
})

test.describe('suite1',() => {
    test.beforeEach(async({page})=>{
        await page.getByText ('Charts').click() 
    })
    test('The first test', async ({page}) =>{
        await page.getByText ('Form Layouts').click()
        })
    
    test('navigate to the datepicker page', async ({page}) =>{
        await page.getByText ('Datepicker').click()
        })
})

test.describe('suite2',() => {
    test.beforeEach(async({page})=>{
        await page.getByText ('Charts').click() 
        await page.getByText ('Forms').click() 
    })

    test('The second test', async ({page}) =>{
        await page.getByText ('Form Layouts').click()
        })
    
    test('navigate to the datepicker page2', async ({page}) =>{
        await page.getByText ('Datepicker').click()
        })
    })
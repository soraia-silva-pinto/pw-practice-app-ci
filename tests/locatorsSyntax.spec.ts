import {test} from '@playwright/test'

test.beforeEach(async({page}) =>{                     
    await page.goto('/')
    await page.getByText ('Forms').click()    
    await page.getByText ('Form Layouts').click()
})


test('Locator syntax rules', async ({page}) =>{
// by tag name
page.locator ('input',)

// by ID
page.locator('#inputEmail1')

//by class
page.locator('.shape-rectangle')

//by attribute
page.locator('[placeholder="Email"]')

//by entire class value (full)
page.locator ('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

//combine different selectors
page.locator('input[placeholder="Email"]')
page.locator('input[placeholder="Email"][nbinput]')

//by xPath - Not recommended

//by partial text match
page.locator(':text("Using")')


//by exact text match
page.locator(':text-is("Using the Grid")')
})


import {test, expect} from '@playwright/test'           // we have to import these so  we can use them on our code

test.beforeEach(async({page}) =>{                     
    await page.goto('/')
    await page.getByText ('Forms').click()    
    await page.getByText ('Form Layouts').click()
})


test('Locator syntax rules', async ({page}) =>{
// by tag name
// page.locator ('input',)              this is not specifi enough

await page.locator('input').first().click()

// by ID
await page.locator('#inputEmail1') .click() // added click so pw will click on it and as click has 'promise' we have to add await so it will wait for page to load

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


test('User facing locators', async ({page}) => {
await page.getByRole('textbox', {name: "Email"}).first().click()
await page.getByRole('button', {name: "Sign in"}).first().click()

await page.getByLabel('Email').first().click()

await page.getByPlaceholder('Jane Doe').first().click()

await page.getByText('Using the Grid').click()

//await page.getByTitle('IoT Dashboard').click()

await page.getByTestId('SignIn').click()

})


test('Locating child elements', async({page}) => {
await page.locator('nb-card nb-radio :text-is("Option 1")').click()                                 
await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click()           //another way of writing separating the locators

await page.locator('nb-card').getByRole('button', {name:"Sign in"}).first().click()                 // combination of get by + regular locator method

// await page.locator('nb-card').nth(3).getByRole('button').click()                                 // we can use the index number to locator - but try to avoid this approach because if the elements order changes it will not work

})

test('Locating parent elements', async({page}) => {
    await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"}).click()
    await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox',{name:"Email"}).click()
    
    await page.locator('nb-card').filter({hasText: "Basic Form"}).getByRole('textbox',{name:"Email"}).click()
    await page.locator('nb-card').filter({has: page.locator('.status-danger')}).getByRole('textbox',{name:"Password"}).click()     //using the color of the button that it is unique - status danger provides the color

    await page.locator('nb-card').filter({has: page.locator('nb-checkbox')}).filter({hasText: "Sign in"}).getByRole('textbox',{name:"Email"}).click()  // É como se filtrassemos o form que tem checkbox (pois só há 1), de seguida filtrássemos pelo que tem o nome Sign In e queremos clicar na caixa de texto que tem o nome password
})


test('Reusing the locators', async({page}) => {
    await page.locator('nb-card').filter({hasText: "Basic Form"}).getByRole('textbox',{name:"Email"}).fill('test@test.com')
    await page.locator('nb-card').filter({hasText: "Basic Form"}).getByRole('textbox',{name:"Password"}).fill('123')
    await page.locator('nb-card').filter({hasText: "Basic Form"}).getByRole('button').click()

    //but we can see that we are duplication the beginning in each one so on the next we can try to reuse it with a const
})


// same as previous one but using a cont to not repeat so many code
test('Reusing the locators with const for Basic form', async({page}) => {
    const basicForm = page.locator('nb-card').filter({hasText: "Basic Form"})

    await basicForm.getByRole('textbox', {name:"Email"}).fill('test@test.com')
    await basicForm.getByRole('textbox', {name:"Password"}).fill('123')
    await basicForm.getByRole('button').click()
})

// same as previous one but using another constant for email
test('Reusing the locators with const for Basic form and for email field ', async({page}) => {
    const basicForm = page.locator('nb-card').filter({hasText: "Basic Form"})
    const emailField = basicForm.getByRole('textbox', {name:"Email"})

    await emailField.fill('test@test.com')
    await basicForm.locator('nb-checkbox').click()
    await basicForm.getByRole('textbox', {name:"Password"}).fill('123')
    await basicForm.getByRole('button').click()


    await expect(emailField).toHaveValue('test@test.com')                          // expect needs to be added to import from the pw library so we can use it

})


test('Extracting values', async({page}) => {
 // single text value  - textContent method      ..... we want to assert that the name of the text button on basic form is " "
    
    const basicForm = page.locator('nb-card').filter({hasText: "Basic Form"})
    const buttonText = await basicForm.locator('button').textContent()                  // we want that const buttonText = conteudo do button que está no BasicForm - method textContent() retorna o texto
    expect(buttonText).toEqual('Submit')

// how to take all text values  - allTextContents method

    const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents()                           // to take all text values we use method allTextContents()  
    expect (allRadioButtonsLabels).toContain("Option 1")

// input values  inputValues method     ... when when we want the content of an input field -    as sometimes some content seems like text but is note in DOM as a text. Example if we submit the email it looks like a text but we will not find as a text

    const emailField = basicForm.getByRole('textbox',{name: "Email"})
    await emailField.fill('test@test.com')
    const emailValue = await emailField.inputValue()
    expect (emailValue).toEqual('test@test.com')


// value of an attribute   - getAttribute method       .... we want to assert that the placeholder for email field is Email

    const placeholderValue = await emailField.getAttribute('placeholder')
    expect (placeholderValue).toEqual('Email')
})


// Assertions 
// await expect vs expect 

test('assertions', async({page})=>{

    // General assertions

    const value = 5
    expect(value).toEqual(5)     // different assertions toBeFalsy, toBeNull, toContain, toBeLessThan, etc - when we start to type the hint says generic assertions for the list. Those are very straight forward


    // we create a const basicFormButton with the button then we create a cont text with the content of the button and then we assert that the content is equal to "Submit"
    const basicFormButton = page.locator('nb-card').filter({hasText: "Basic Form"}).locator('button')

    const text = await basicFormButton.textContent()
    expect (text).toEqual("Submit")

    // Locator assertion                        ...need an await first.... will wait up to 5 sec to be executed
    await expect(basicFormButton).toHaveText('Submit')


    // Soft assertion                           .... even if the first assertion fail it will continue the next steps. the execution continues..   !!This is not a good practice!!!
    await expect.soft(basicFormButton).toHaveText('Submit')
    await basicFormButton.click()
})




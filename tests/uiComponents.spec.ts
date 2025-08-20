import {test,expect} from '@playwright/test'
import { delay } from 'rxjs-compat/operator/delay'
import { hostReportError } from 'rxjs/internal-compatibility'

test.beforeEach(async({page}) =>{                     
    await page.goto('/')

})

test.describe('Form Layouts page @block', () => {
    test.describe.configure({retries:0})
    test.describe.configure({mode:'serial'})

    test.beforeEach (async ({page}) => {

    await page.getByText ('Forms').click()    
    await page.getByText ('Form Layouts').click()
    
})

test ('input fields', async ({page}) => {

    
    const usingTheGridEmailInput = page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox',{name:"Email"})
    await usingTheGridEmailInput.fill('test1@test.com')
    await usingTheGridEmailInput.clear()
    await usingTheGridEmailInput.pressSequentially('test2@test.com', {delay:500})


    //Generic Assertion

    const inputValue = await usingTheGridEmailInput.inputValue()
    expect (inputValue).toEqual('test2@test.com')


    //Locator Assertion
    await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')

})


    test.only('radio buttons',async ({page}) => {

    const usingTheGridForm = page.locator('nb-card', {hasText: "Using the Grid"})
    
    //await usingTheGridForm.getByLabel('Option 1').check({force:true})    

    await usingTheGridForm.getByRole('radio', {name: "Option 1"}).check({force:true})  

    const radioStatus = await usingTheGridForm.getByRole('radio', {name: "Option 1"}).isChecked()
    await expect (usingTheGridForm).toHaveScreenshot()

    //if you deal with very unstable env you can add this difference for example so it will consider the same. On this case adding this difference was enough to make the test pass with different selected options
    //await expect (usingTheGridForm).toHaveScreenshot({maxDiffPixels:150})
    
    //expect (radioStatus).toBeTruthy()


    //or another way..

    //await expect (usingTheGridForm.getByRole('radio', {name: "Option 1"})).toBeChecked()


    //now let's select the other radio button which means that radio button 1 will not be selected

    //await usingTheGridForm.getByRole('radio', {name: "Option 2"}).check({force:true}) 

    // then validate that radio button 2 is checked and 1 is not checked

    //expect (usingTheGridForm.getByRole('radio', {name: "Option 1"}).isChecked()).toBeFalsy()
    //expect (usingTheGridForm.getByRole('radio', {name: "Option 2"}).isChecked()).toBeTruthy()

})

})




test('checkboxes', async ({page}) => {

    await page.getByText ('Modal & Overlays').click()    
    await page.getByText ('Toastr').click()

    //This method click do not cares about the statues of the checkbox - do a click whicj might check or unchek 
    await page.getByRole('checkbox', {name:"Hide on click"}).click({force:true})

    // This method will not uncheck the check box if is already checked
    await page.getByRole('checkbox', {name:"Prevent arising of duplicate toast"}).check({force:true})
    
    // To uncheck this method should be used
    await page.getByRole('checkbox', {name:"Hide on click"}).uncheck({force:true})

    // This is a loop that create const box that will return the array with all checkboxes with method .all, will check or unchek each one and the validate if checked or unchecked
    const allBoxes = page.getByRole('checkbox')

    for (const box of await allBoxes.all()) {
        
        //await box.check({force:true})
        //expect (await box.isChecked()).toBeTruthy()

        // or the opposite -
        await box.uncheck({force:true})
        expect (await box.isChecked()).toBeFalsy()

    }

})



test('lists and dropdowns', async ({page})=> {

    const dropDownMenu = page.locator ('ngx-header nb-select')
    await dropDownMenu.click()

    page.getByRole('list')          // when the list has a UL tag  
    page.getByRole ('listitem')     // when the list has LI tag

    //const optionList = page.getByRole('list').locator('nb-option')

    const optionList = page.locator ('nb-option-list nb-option')
    await expect (optionList).toHaveText(["Light","Dark","Cosmic", "Corporate"])

    await optionList.filter({hasText: "Cosmic"}).click()   // to select one of the options in the dropdown list

    const header = page.locator ('nb-layout-header')
    await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)')


    const colors = {
        "Light": "rgb(255, 255, 255)",
        "Dark": "rgb(34, 43, 69)",
        "Cosmic": "rgb(50, 50, 89)",
        "Corporate": "rgb(255, 255, 255)"
    }
        await dropDownMenu.click()

        for (const color in colors){                                    //this will loop will create a const color in each color will see the colors object and click on each color
            await optionList.filter({hasText: color}).click()
            await expect(header).toHaveCSS('background-color',colors[color])
            if(color !="Corporate")                                                 // make the loop close - if color is not equal to corporate we want to click but if color is corporate we don't want to click as it means we are at the end of our list
            await dropDownMenu.click()
        }
})


test ('tolltips', async ({page}) => {

    await page.getByText ('Modal & Overlays').click()    
    await page.getByText ('Tooltip').click()

    const toolTipCard = page.locator('nb-card', {hasText: "Tooltip Placements"})

    await toolTipCard.getByRole('button',{name:"TOP"}).hover() 

    page.getByRole('tooltip') // if you have a role tooltip created

    const tooltip = await page.locator('nb-tooltip').textContent()    // has we don't have this role created we have to extract text on this way
    expect (tooltip).toEqual('This is a tooltip')
})




//test to validate that on a table we delete the first row after click on a native dialog box 
test ('Dialog Boxes', async ({page}) => {

    //select the tabs with intended option
    await page.getByText ('Tables & Data').click()    
    await page.getByText ('Smart Table').click() 

    // As it is a native dialog box we use this listener page.on as a workaround so the pw do not close the dialog
    page.on('dialog', dialog =>{
        expect(dialog.message()).toEqual('Are you sure you want to delete?')   // This is an assertion for the message if we want
        dialog.accept()                                                         // Here we will accept instead of the auto cancel by pw
    })

    //locator for the trash icon on the first row and click on it - but as it is a native dialog box the pw automatically close it. We have to do a workaround before (previous line)
    await page.getByRole('table').locator('tr',{hasText: 'mdo@gmail.com'}).locator('.nb-trash').click()

    // and then we assert that the 1st row is not there as the 1st row do not have email mdo@gmai.com
    await expect (page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')

})


test ('Web tables', async ({page}) => {

    //select the tabs with intended option
    await page.getByText ('Tables & Data').click()    
    await page.getByText ('Smart Table').click() 

    // 1 - get the row by any text in this row     -- this way might bring us issues if we have more than one column with the same text, pw will not know each one to select, that's why we have the option 2 
    
    // unique identifier of the row
    const targetRow = page.getByRole('row', {name:"twitter@outlook.com"})

    //click on edit icon
    await targetRow.locator('.nb-edit').click()

    //clear the content
    await page.locator('input-editor').getByPlaceholder('Age').clear()
    
    //fill with 35
    await page.locator('input-editor').getByPlaceholder('Age').fill('35')

    //we click on checkmark to confirm the edition
    await page.locator('.nb-checkmark').click()
    
    
    
    // 2 - get the row based on the value in the specific column - useful if we have same text in different columns... here we specify the intended column

    await page.locator('.ng2-smart-pagination-nav').getByText('2').click()

    // const targetRowById = page.getByRole('row', {name:'11'})   -- this will throw an error as 2 cells has text = '11'
    // await targetRowById.click()

    //so we need to add a filter to our locator
    const targetRowById = page.getByRole('row', {name:'11'}).filter ({has: page.locator('td').nth(1).getByText('11')})    //the locator will return two rows in the table, then the next filter will return all columns for each of these rows, and then we want to take only the first column for the two rows and then we want to find only text 11 on the first row
    await targetRowById.locator('.nb-edit').click()
    await page.locator('input-editor').getByPlaceholder('E-mail').clear()
    await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('.nb-checkmark').click()

    await expect (targetRowById.locator('td').nth(5)).toHaveText('test@test.com')


    // 3 - test filter of the table

    const ages = ["20", "30", "40", "200"]     // the values that we want to use on filter - test data that we want to use

    // we want to use these values, intert them on filter and validate if the table return the correct number os rows filtered by the intended value
    // we will use a loop to loop throught each of these values

    for (let age of ages) {

        await page.locator('input-filter').getByPlaceholder('Age').clear()
        await page.locator('input-filter').getByPlaceholder('Age').fill(age)          // until here it will fill the field "Age" with each values from the array

        await page.waitForTimeout(500)                                                  // the test failed so we add this here as it takes sometime to filter the values, so pw was doing it quicker that the actual behaviour.. so we need to hardcode a timeout of 5sec to slow this down

    // now for each value that we have filtered we need to validate the last column. so we loop inside of the already existing loop

        const ageRows = page.locator ('tbody tr')      // create a const with a locator for all rows inside the tbody - all rows as a result of each search made by the loop

        // so this cont will have a cell value for the row. ans since it is a loop, for each loop cycle we will get a cell values for each of the row
        for (let row of await ageRows.all()){                                 // here we get all rows returned by the search (made on our loop)
            const cellValue = await row.locator ('td').last().textContent()   // on this loop, row number one will gett the textContent, row number 2 will get the textContent, etc..

            if (age == "200"){
                expect(await page.getByRole('table').textContent()).toContain('No data found')
            } else {
                    expect(cellValue).toEqual(age) 
                }
            }

            //now we can asssert                                      // each row will be eauql to the age inserted on the filter - from the array                                                                         
            //expect(cellValue).toEqual(age)                            // we moved the assertion to an if that we had to create as we are searching for "200" and the table do not have this value, so we have to assert with condition

        }
    })




    test ('Datepicker', async ({page}) => {

        await page.getByText ('Forms').click()    
        await page.getByText ('Datepicker').click() 

        const calendarInputField = page.getByPlaceholder('Form Picker')

        await calendarInputField.click()


        await page.locator('[class="day-cell ng-star-inserted"]').getByText('1',{exact:true}).click()     // {exact:true} had to be added as with 1 the calendar will find more days which contain 1


        await expect (calendarInputField).toHaveValue('Aug 1, 2025')
    })




    test ('Datepicker different month/year', async ({page}) => {

        await page.getByText ('Forms').click()    
        await page.getByText ('Datepicker').click() 

        const calendarInputField = page.getByPlaceholder('Form Picker')
        await calendarInputField.click()

        let date = new Date()        
        date.setDate(date.getDate() + 200)                                              // use JS date object to get the current date and time // use https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear to help
        const expectedDate = date.getDate().toString()                                  // then we modify this date and time object as we need - here we extract date
        const expectedMonthShort = date.toLocaleString('En-US', {month: 'short'})       // here we extract month sort version
        const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})         // here we extract month long version
        const expectedYear = date.getFullYear ()                                        // here we extract the full year
        const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`   // here we form a string with value that we actually need

        let calendarMonthAndYear = await page.locator ('nb-calendar-view-mode').textContent()               // we get a text that is displayed in the current date picker selector
        const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`                                // then from date object we get the expected month and year that we want to select

        while (!calendarMonthAndYear.includes(expectedMonthAndYear)) {                                      // then we start a while loop that can select the desired month in the calendar in order to select the correct date
            await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()       // if the displayed month and year does not include the expected month in year we click on the chevron right
            calendarMonthAndYear = await page.locator ('nb-calendar-view-mode').textContent()               // and then after flipping to the right we want to get the text one more time and we repeat the cycle again giong to the while loop. And once the date will match (the date which is displayed match the date that is expected), this while loop will be stopped. And we select the expected date and assert this date. 
        }                               

        await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, {exact: true}).click()     // {exact:true} had to be added as with 1 the calendar will find more days which contain 1
        await expect (calendarInputField).toHaveValue(dateToAssert)
    })





    test ('Sliders', async ({page}) => {

        // Update attribute    - updating the HTML attributes that are responsible for coordinates of this web element

        const tempGauge = page.locator ('[tabtitle="Temperature"] ngx-temperature-dragger circle')
        await tempGauge.evaluate( node => {                                                             // we use evaluate expression
            node.setAttribute('cx', '232.630')                                                           // and then set the values to the desired coordinates
            node.setAttribute('cy', '232.630')
        })

        await tempGauge.click ()                                                                           // trigger the action on this web element in order to trigger the event to make this change

        // Mouse movement - here we simulate tthe actual mouse movement

        const tempBox = page.locator ('[tabtitle="Temperature"] ngx-temperature-dragger')                   
        await tempBox.scrollIntoViewIfNeeded()
        
        const box = await tempBox.boundingBox ()                       // define a bounding box of the area where you want to start with bounding box. Boundix box always start on the top left corner of the box with initial coordinates.

        const x = box.x + box.width / 2                                 // we can get the centre of our bounding box using the simple formula
        const y = box.y + box.height / 2

        await page.mouse.move(x, y)                                     // and then simply move the mouse around the screen, tiggering the mouse commands and providing x and y coordinates to your mouse
        await page.mouse.down()                                         // to simulate the mouse click without releasing it
        await page.mouse.move(x+100, y)
        await page.mouse.move(x+100, y+100)
        await page.mouse.up()                                           // to simulate the mouse release
        await expect(tempBox).toContainText('30')
    })
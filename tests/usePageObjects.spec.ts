// copy of tests on usePageObjects file but with refactoring on pageManager.ts file

import {test,expect} from '@playwright/test'
import { PageManager } from '../page-objects/pageManager'
import {faker} from '@faker-js/faker'

test.beforeEach(async({page}) =>{                     
    await page.goto('/')                    // URL was replaced by / that is cinfigured as baseURL on config file

})

test ('Navigate to form page @smoke @regression', async ({page}) => {
    const pm = new PageManager(page)                     
    await pm.navigateTo().formLayoutsPage()                                  
    await pm.navigateTo().smartTablePage()                                  
    await pm.navigateTo().toastrPage()                                        
    await pm.navigateTo().tooltipPage()                                        
})


test ('Parametrized methods @smoke', async ({page}) => {
    const pm = new PageManager (page)                                 // create instances of our imported methods to be used on page
    const randomFullName = faker.person.fullName()
    const randomEmail= `${randomFullName.replace(' ','')}${faker.number.int(1000)}@test.com`

    await pm.navigateTo().formLayoutsPage()
    await pm.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption('test123@test.com', 'Welcome', 'Option 2')
    await page.screenshot({path: 'screenshots/formsLayoutsPage.png'})   // this will create a snapshot of this step on a new folder
    const buffer = await page.screenshot()     // this will create a token on the console as a binary of the previous step on a new folder
    console.log (buffer.toString('base64'))   // this will create a token on the console as a binary of the previous step on a new folder
    await pm.onFormLayoutsPage().submitInLineFormWithNAmeEmailAndCheckbox(randomFullName, randomEmail, true)
    await page.locator('nb-card', {hasText: "Inline form"}).screenshot({path: 'screenshots/InlineForm.png'}) // this will create a snapshot of this locator on a new folder
    await pm.navigateTo().datepickerPage()
    await pm.onDatepickerPage().selectCommonDatePickerDateFromToday(3)
    await pm.onDatepickerPage().selectDatePickerWithRangeFromToday(1, 3)
})  


test.only ('testing with argos CI test', async ({page}) => {
    const pm = new PageManager(page)                     
    await pm.navigateTo().formLayoutsPage()                                  
    await pm.navigateTo().datepickerPage()                                                                     
})








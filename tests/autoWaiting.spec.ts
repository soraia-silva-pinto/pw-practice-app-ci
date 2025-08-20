import {test,expect} from '@playwright/test'

test.beforeEach(async({page}) =>{                      
    await page.goto(process.env.URL)
    await page.getByText ('Button Triggering AJAX Request').click()    
})


test('auto waiting', async({page}) => {
    const successButton = page.locator('.bg-success')

    //await successButton.click()

    //const text = await successButton.textContent()



    //await successButton.waitFor({state:"attached"})                         // we can add the waitFor as the allTextContents method doesn't have an auto waiting defined, so in case it takes long time the test will fail. So we say that we want that allTextContents wait until the attached state
    //const text = await successButton.allTextContents()

    //expect(text).toContain('Data loaded with AJAX get request.')    
    
    
    //await expect(successButton).toHaveText('Data loaded with AJAX get request.')      ... This method toHAveText has an auto-waiting time of 5 seconds (in this ex is not enough for the content to be ready)

    await expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout:20000})        //.... when the method has an auto-waiting default of 5 sec, we can define the intended timeout

})


test.skip('alternitive ways', async({page}) => {
    const successButton = page.locator('.bg-success')

    //____ wait for element

    await page.waitForSelector('.bg-success')

    const text = await successButton.allTextContents()
    expect (text).toContain('Data loaded with AJAX get request.')

})
import {expect} from '@playwright/test'
import { test } from '../test-options'

test ('Drag & drop with iFrame', async({page, globalsQaURL}) => {                     
    
    await page.goto(globalsQaURL)                       // replaced URL by baseURL configured on configs file using the testOptions feature (on file)

    const consentButton = page.getByRole('button', { name: 'Consent' })
    await consentButton.click()

    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')                   //when you look for locators on web page and if sometimes those locators don't work, check for iFrame on the web page. Sometimes is the reason why you cannot locate the web element because it is has it was hidden. To interact with iframe you need to switch to this iframe first, providing a frame locator of this frame. Then using this frame locator you can find the locators within the ifram and it works as usual
    await frame.locator('li', {hasText: 'High Tatras 2'}).dragTo(frame.locator('#trash'))       // use dragTo locator and provide the locator where you want to drop the element


    // more precise control                                                                 // for more control you can use the mouse
    await frame.locator('li', {hasText: 'High Tatras 4'}).hover()                           // movements using the mouse hover up and down to perform drag and drop
    await page.mouse.down()
    await frame.locator('#trash').hover()
    await page.mouse.up()


    await expect(frame.locator('#trash li h5')).toHaveText(["High Tatras 2", "High Tatras 4"])    // we assert that both elements are in the desired location


})
import {test as base} from '@playwright/test'
import { PageManager } from '../pw-practice-app/page-objects/pageManager'

export type TestOptions = {
    globalsQaURL:string
    formLayoutsPage: string
    pageManager: PageManager
}

export const test = base.extend<TestOptions>({
    globalsQaURL: ['', {option:true}],

    formLayoutsPage: async({page}, use )=> {
        await page.goto('/')
        await page.getByText('Forms').click()  
        await page.getByText('Form Layouts').click() 
        await use ('')                                                // code written before use will be run before the test - precondition
                                                                    // code written after use will be run after the test - teardown

        console.log("Tear Down")
        

    },                                                 


    pageManager: async({page, formLayoutsPage}, use) => {                           // if we add the formLayoutsPage , we create a dependency and this page manager will be trigger the formLayoutsPage to be triggered first than page Manager
    const pm = new PageManager (page)                                       // create instances of our imported methods to be used on page
    await use (pm)
    }
})

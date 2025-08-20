// import the page fixture from pw library
import { Page } from "playwright/test";
import { HelperBase } from "./helperBase";


// create a class (always starts with capital letter)

//inside of the constructor we need to put a required parameter that we expec to be constructed when we call this page object. We will call the page. This is ts syntax so when you want to define the type of your parameter or the type of your variable. This page is our fixture. you put like....  parameter : type_of_your_variable     ex: page: Page
// then we need to create a new field inside of this class. I will call it the same name page with type page...                               readonly page: Page
// then inside the constructor we need to assign the parameter that we pass inside the constructor to this field (page) of this class...      this.page = page

export class NavigationPage extends HelperBase {                                  // class need to be exported so we can import on our file
                            
    constructor(page: Page) {                           // 1 - create the constructor. our constructor expexts a page parameter to be passed inside the class                
        super(page)                                // 2 - file page is our fixture and we assign this parameter to the local field that is related to this particular class using the keyword this.page     "this" means that we want to use a field or the variable or property related only to this particular class wich is the page (after readonly)
    }



    async formLayoutsPage (){                           // 3 - create a method and use this page fixture inside of this method. This method is responsible for navigating to the forms layout page from our tests
        //await this.page.getByText ('Forms').click()                          // using the steps for navigation that we have been using on our tests  -  it was comented and replaced using the created method 
        await this.selectGroupMenuItem('Forms')  
        await this.page.getByText('Form Layouts').click()                   // we need to type this.page as it means we are going to use this instance (next to the readonly) of the page that we are going to read from the constructor (this.page = page)  and the instance constructor (page: Page) the first page will passed from our test 
        await this.waitForNumberOfSeconds(2)
    }                                                                      // 4 - To use the this method on our tests, the 1st thing is that we will need to import navigation page class inside of the test file 



// doing the same for other pages that we used on previous lesson on file "uiComponents"
// 1 - add this. before page

    async datepickerPage () {
        await this.selectGroupMenuItem('Forms')                                     // we replaced the line that was clicking on forms to a smarter method that will check the state of menu (collapsed or not)
        await this.page.waitForTimeout(1000)
        await this.page.getByText ('Datepicker').click() 
    }


    async smartTablePage () {
        await this.selectGroupMenuItem('Tables & Data') 
        await this.page.getByText ('Smart Table').click() 
    }

    async toastrPage () {
        await this.selectGroupMenuItem('Modal & Overlays') 
        await this.page.getByText ('Toastr').click()
    }

    async tooltipPage () {
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText ('Tooltip').click()
    }


// as we have a menu that is collapsed "Forms" and inside 2 submenus "Form Layout" and "Datepicker" we can see running the test that when the 2nd submenu is opened it has a little shake because the code clicks on forms and then clicks on formlayout and then click on forms again which will collapse the menu and then the click on datepicker. As the test runs very fast the pw is able to open datepicker as the collapse takes sometime but If we add a timeout between the forms and datepicker to slow daown the collapse we cannot execute the test as when the datepicker click is called the menu is collapsed
// so our code should be smart enough to know if the menu is expanded or not and if it expanded will not click on forms again. 
// to overpass this we  will add inside of the page object this logic

// it is private as we just want that it will not be visible outside this class
// we call this method 'selectGroupMenuItem' 
// the method will expect the name of the group we want to select - we will call this property 'groupItemTitle'
// and the type of data will be a string
// the next step is to create a locator for this group - create a const groupMenuItem

private async selectGroupMenuItem(groupItemTitle: string){
    const groupMenuItem = this.page.getByTitle(groupItemTitle)                      // title is the value that we are going to pass inside of this method "groupItemTitle"
    const expandedState = await groupMenuItem.getAttribute('aria-expanded')           // get the value of this property which is aria-expanded
    if (expandedState == "false")                                                    // then we create a condition based on this value. true or false?  I can either click on groupMenuItem or skip   
        await groupMenuItem.click()
}


}
// 1- import page, expect, NavigationPage, FormLayouts, DatepickerPage fixtures (we imported all our page objects to here our pageManager) 2- create class; 3- create a new field; 4- constructor

import {Page, expect} from '@playwright/test'
import {NavigationPage} from '../page-objects/navigationPage'
import {FormLayoutsPage} from '../page-objects/formLayoutsPage'
import { DatepickerPage } from '../page-objects/datepickerPage'

export class PageManager {



    // create a new field for every our page object - type of page is Page and so on for all our pages
private readonly page: Page
private readonly navigationPage: NavigationPage
private readonly formLayoutsPage: FormLayoutsPage
private readonly datepickerPage: DatepickerPage


// call all our pages inside of the constructor including the page fixture.
//1. assign this page equal to page that we pass into the constructor for the page manager 
//2. we need to initialize all of our page objects.. this navigation page equals to navigation page and we need to pass the page fixture inside the navigation page object. But instead of passing just page, we need to pass page fixture related to the page object manager (which is the page after the first readonly)
//we initialize 

constructor (page: Page){

this.page = page
this.navigationPage = new NavigationPage(this.page)             // this way we make sure that navigation page will use the fixture of the page that we passed from the test into the page manager and then from the page manager we are cascading it down to the navigation page here
this.formLayoutsPage = new FormLayoutsPage(this.page)
this.datepickerPage = new DatepickerPage(this.page)

}

// now we need a method that returns all the instances of the page objects. and we are going to call those instances exactly how we made call right here like navigae to onformslayoutpage, ondatepickerpage and so on

navigateTo(){

    return this.navigationPage
}

onFormLayoutsPage(){

    return this.formLayoutsPage
}

onDatepickerPage(){

    return this.datepickerPage
}
}
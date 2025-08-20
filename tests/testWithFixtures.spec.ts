// copy of tests on usePageObjects file but with refactoring on pageManager.ts file

import {test} from '../test-options'                                   
import {faker} from '@faker-js/faker'

test ('Parametrized methods', async ({pageManager}) => {

    const randomFullName = faker.person.fullName()
    const randomEmail= `${randomFullName.replace(' ','')}${faker.number.int(1000)}@test.com`

    await pageManager.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption(process.env.USERNAME, process.env.PASSWORD, 'Option 2')    // replacesd by username and password configured on .env file
    await pageManager.onFormLayoutsPage().submitInLineFormWithNAmeEmailAndCheckbox(randomFullName, randomEmail, true)

})  









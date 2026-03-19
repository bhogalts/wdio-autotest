import { Given, When } from "@cucumber/cucumber";
import LoginPage from '../../pageobjects/hdsAPP_pageObjects/login.page.js'
import { consoleError } from "../../helpers/customCommands.js";

// generic login step used by all features; the username string may include role or
// any qualifier (Administrator, designer, etc).  the step will only perform action
// if the user is not already signed in.
Given(/^I am logged in to HDS as a (.+)$/, async function (username) {
    try {
        if (!(await LoginPage.isLoggedIn())) {
            await LoginPage.open();
            await LoginPage.loginHDS(username);
        }
    } catch (error) {
        consoleError(error);
    }
});

When(/^I select an subscriber as (.+)$/, async function (subscriber) {
    await LoginPage.selectSubscriber(subscriber);
});

import { Given, When } from "@cucumber/cucumber";
import LoginPage from '../../pageobjects/hdsAPP_pageObjects/login.page.js'
import { consoleError } from "../../helpers/customCommands.js";

Given(/^I am logged into HDS as a Administrator (.+)$/, async function (username) {
    await LoginPage.open();
    await LoginPage.loginHDS(username);
});

When(/^I select an subscriber as (.+)$/, async function (subsciber) {
    await LoginPage.selectSubscriber(subsciber);
});

Given(/^I am logged into HDS as a designer (.+)$/, async function (username) {
    await LoginPage.open();
    await LoginPage.loginHDS(username);
});

Given(/^I am logged in to HDS as a (.+)$/, async function (username) {
    try {
        if (!(await LoginPage.isLoggedIn())) {
            await LoginPage.open();
            await LoginPage.loginHDS(username);
        }
    } catch (error) {
        consoleError(error);
    }
})

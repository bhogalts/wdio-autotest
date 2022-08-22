const { Given } = require("@cucumber/cucumber");
const { default: buyersPage } = require("../pageobjects/buyers.page");
const { default: homePage } = require("../pageobjects/home.page");

Given(/^I am on Buyer list page$/, async function () {
    homePage.navigateToBuyerList();
})

Given(/^A buyer with the following attributes is opened (.+) , (.+)$/, async function (communityName, buyerName) {
    await buyersPage.searchBuyer(buyerName);
})

Given(/^User navigates to the buyer's scenario options selector Page for (.+) Service Offering$/, async function (buyerName) {
    await buyersPage.openActiveBuyer();
})

Given(/^User navigates to the Buyer report page for (.+)$/, async function (svcOffering) {
    await buyersPage.navigateToServiceOffering(svcOffering);
    if ((svcOffering == 'Flooring') ){
        await buyersPage.openSVCRecord();
    }
    if ((svcOffering == 'Counter & Wall')) {
        await buyersPage.openSVCRecordCW();
    }
})

Given(/^User Navigates to The Buyer's Report page$/, async function () {
    await buyersPage.openActiveBuyer();
    await buyersPage.navigateToBuyersReportsPage();
})




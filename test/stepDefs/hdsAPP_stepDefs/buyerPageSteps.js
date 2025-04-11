import { Given } from "@cucumber/cucumber";
import buyersPage from  "../../pageObjects/hdsAPP_pageObjects/buyers.page.js"
import homePage from "../../pageObjects/hdsAPP_pageObjects/home.page.js"

Given(/^I am on Buyer list page$/, async function () {
    await homePage.navigateToBuyerList();
})

Given(/^I am on Buyer list page for (.+)$/, async function (service) {
    await homePage.navigateToBuyerList();
})

Given(/^A buyer with the following attributes is opened (.+) , (.+)$/, async function (communityName, buyerName) {
    await buyersPage.searchBuyer(communityName);
})

Given(/^a buyer (.+) with (.+) for (.+) service is opened$/, async function (buyerName, communityName, service) {
    await buyersPage.searchBuyer(communityName);
})

// Given(/^a buyer with the given attributes is opened Buyer_Status: (.+) and Community_Name: (.+)$/, async function (buyerStatus , communityName) {
//     //await buyersPage.searchBuyer(communityName, buyerName);
//     await homePage.searchPendingCommunity(buyerStatus, communityName);
// })

Given(/^User navigates to the buyer's scenario options selector Page for (.+) Service Offering$/, async function (service) {
    await buyersPage.openActiveBuyer();
})

Given(/^User navigates to the Buyer report page for (.+)$/, async function (svcOffering) {
    await buyersPage.navigateToServiceOffering(svcOffering);
    if ((svcOffering == 'Flooring')) {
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

Given(/^User Navigates to The Buyer's Report page for (.+)$/, async function (service) {
    await buyersPage.openActiveBuyer();
    await buyersPage.navigateToBuyersReportsPage();
})

Given(/^User clicks to The Buyer's Report page link$/, async function () {
    await buyersPage.navigateToBuyersReportsPage();
})



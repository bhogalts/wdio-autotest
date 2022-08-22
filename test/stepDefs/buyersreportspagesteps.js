const { Given, When, Then } = require("@cucumber/cucumber");

const { default: buyersReportsPage } = require("../pageobjects/buyers.reports.page");

Given(/^User navigates to the report configuration page for Preliminary Design summary report$/, async function () {
    await buyersReportsPage.navigateToPreliminaryDesignSummaryBuyer()
})

Given(/^User selects (.+) in the Service offering Drop down of the Configuration page for Preliminary Design summary report$/, async function (svcOffering) {
    await buyersReportsPage.setServiceOfferingToViewReport(svcOffering);
})

When(/^User clicks recalculate button to generate a report$/, async function () {
    await buyersReportsPage.calcualteAndViewReport();
})

When(/^User clicks recalculate button to generate a pdf report$/, async function () {
    await buyersReportsPage.calculateAndViewPDFReport();
})

Then(/^A Preliminary design summary report is successfully generated for (.+)$/, async function (svcOffering) {
    await buyersReportsPage.validateReportViewer(svcOffering);
})

When(/^User clicks on Flooring Quote Calculator Breakdown Link in the Buyer's Report list page$/, async function () {
    await buyersReportsPage.getFlooringQuoteCalculator();
})

Then(/^A Flooring Calculator Breakdown Quote report is successfully generated$/, async function () {
    await buyersReportsPage.validateFlooringQuoteBreakDownReportIsDownloaded();
})

Given(/^User navigates to the report configuration page for the Job detail report$/, async function () {
    await buyersReportsPage.navigateToJobDetailsReport();
})

Given(/^User selects (.+) in the Service offering Drop down of the Configuration page for the Job detail report$/, async function (svcOffering) {

    //await buyersReportsPage.setServiceOfferingToViewReport(svcOffering)
})

Then(/^A material and Labor breakdown report Cost Breakdown report is successfully generated for (.+)$/, async function (svcOffering) {
    await buyersReportsPage.validateReportViewer(svcOffering)
})

Given(/^User navigates to the report configuration page for the Design Summary - Participant report$/, async function () {
    await buyersReportsPage.navigateToParticipantReport();
})

Then(/^A Design Summary - Participant report is successfully generated$/, async function () {
    await buyersReportsPage.validateReportViewer('Participant Report')
})

Given(/^User navigates to the report configuration page for Design Summary Buyer - Quote Report$/, async function () {
    await buyersReportsPage.navigateToBuyerDesignSummary();
})

Given(/^User selects (.+) in the Service offering Drop down of the Configuration page for Design Summary Buyer - Quote Report$/, async function (svcOffering) {
    //  await buyersReportsPage.setServiceOfferingToViewReport(svcOffering);
})

Then(/^A Design Summary Buyer Quote Report for (.+) is successfully generated$/, async function (svcOffering) {
    await buyersReportsPage.validateReportViewer();
})



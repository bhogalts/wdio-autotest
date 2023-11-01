const { When, Then } = require("@cucumber/cucumber");
const { pauseBrowser, waitForFileToDownload } = require("../helpers/customcommands");
const { default: quotePage } = require("../pageobjects/quote.page");
const Flooring_Design_FileName = 'CalculatorBreakdown(Flooring Design_321668).xlsx';
const WallTile_FileName = 'CalculatorBreakdownWall(Wall Tile Design_93178).xlsx';


When(/^The create quote button is clicked in the Buyer Report page$/, async function () {
    await quotePage.createQuote();
})

When(/^The create quote button is clicked in the Buyer Report page for (.+)$/, async function (service) {
    await quotePage.createQuote();
})

Then(/^a quote should be successfully created for (.+)$/, async function (svcOffering) {
    await quotePage.validateQuoteIsCreated(svcOffering);
})

When(/^User Clicks on the Calculator Breakdown Report Link for (.+)$/, async function (svcOffering) {
    if (svcOffering == 'Flooring') {
        await quotePage.downloadReport();
    } else {
        await quotePage.downloadReportWallTile();
    }
})

Then(/^A Calculator breakdown report for the (.+) design scenario is successfully generated$/, async function (svcOffering) {
    if (svcOffering == 'Flooring') {
        // console.log("FILE DOWNLOAD---------")
        await quotePage.validateDownloadedFilesFor('Flooring Design');
        // waitForFileToDownload(Flooring_Design_FileName);
    } else if (svcOffering == 'Counter & Wall') {
        // console.log("FILE DOWNLOAD---------")
        await quotePage.validateDownloadedFilesFor('Counter & Wall');
    } else {
        await quotePage.validateDownloadedFilesFor('Wall Tile Design');
        //  waitForFileToDownload(WallTile_FileName);
    }
})
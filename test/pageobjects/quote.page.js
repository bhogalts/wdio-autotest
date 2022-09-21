import { waitForDebugger } from 'inspector';

const fs = require('fs')
const allureReporter = require('@wdio/allure-reporter').default
const { waitAndClick, waitUntilElementIsDisplayed, assertTextPresentOnElement, pauseBrowser, waitForDisappear } = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");

class QuotePage extends BasePage {
    get createQuoteBtn() { return $('//input[@value="Create Quote"]') }
    get acceptCreateQuote() { return $('#answerYes') }
    get quoteCreatedMsg() { return $('#umsg') }
    get downloadBreakdownReport() { return $('#_ctl0_body_hypDLExcel') }
    get downloadBreakdownReportWallTile() { return $('#_ctl0_body_btnCalculatorBreakdownReport') }
    get LoadingGif() {
        return $("//h3[contains(text(),'Loading')]");
    }
    get CreateQuoteGif() {
        return $("//h3[normalize-space()='Creating Quote']");
    }
    get DiagramsGif() {
        return $("//h3[normalize-space()='Processing Diagrams']");
    }


    async createQuote() {
        await waitForDisappear(await this.LoadingGif)
        await waitAndClick(await this.createQuoteBtn, "Create Quote");
        await waitAndClick(await this.acceptCreateQuote, "Yes Create Quote")
    }

    async validateQuoteIsCreated(svcOffering) {
        await waitForDisappear(await this.CreateQuoteGif)
        await waitForDisappear(await this.DiagramsGif)
        await waitUntilElementIsDisplayed(await this.quoteCreatedMsg, "Quote has been successfully created for " + svcOffering)
    }

    async downloadReport() {
        await waitAndClick(await this.downloadBreakdownReport, "Download Break Down Report")
    }

    async downloadReportWallTile() {
        await waitAndClick(await this.downloadBreakdownReportWallTile, "Download Breakdown report Wall Tile")
    }

    async validateDownloadedFilesFor(expectedFileName) {
        await pauseBrowser(10000)
        fs.readdirSync('./Reports/downloads/').forEach( file => {
            if (file.includes(expectedFileName)) {
                allureReporter.addStep('Validated that the Quote Reports ' + file + ' is downloaded successfully', 'passed')
            } else {
                pauseBrowser(10000)
            }
        })
    }

}

export default new QuotePage();
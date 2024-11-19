import homeLocators from '../locators/home.locators';

const fs = require('fs')
const allureReporter = require('@wdio/allure-reporter').default
const { waitAndClick, waitUntilElementIsDisplayed, pauseBrowser, waitForDisappear, switchBackParentWindow, sendKeyStroke, waitForDisplay, getTheWindowHandles, consoleLog, consoleError, switchToParentNoClosing, switchToIframe } = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");

class QuotePage extends BasePage {
    get createQuoteBtn() { return $('//input[@value="Create Quote"]') }
    get acceptCreateQuote() { return $('#answerYes') }
    get quoteCreatedMsg() { return $('#umsg') }
    get downloadBreakdownReport() { return $('#_ctl0_body_hypDLExcel') }
    get downloadBreakdownReportWallTile() { return $('#_ctl0_body_btnCalculatorBreakdownReport') }
    get LoadingGif() { return $("div[class='modal-header'] h3") }
    get iframeViewPDFdiv() { return $("#_ctl0_body_iframeViewPDF") }


    get homeLink() { return $("a[href='/']") }
    get closeBtn() { return $("input[value='Close']") }


    // get CreateQuoteGif() { return $("//h3[normalize-space()='Creating Quote']"); }
    //get DiagramsGif() { return $("//h3[normalize-space()='Processing Diagrams']"); }


    async createQuote() {
        try {
            await waitForDisappear(await this.LoadingGif)
            await waitAndClick(await this.createQuoteBtn, "Create Quote");
            await waitAndClick(await this.acceptCreateQuote, "Yes Create Quote")
        } catch (error) {
            consoleError(error)
        }

    }

    async validateQuoteIsCreated(svcOffering) {

        try {
            await pauseBrowser(15000)

            await waitUntilElementIsDisplayed(await this.iframeViewPDFdiv, "iframeViewPDFdiv")

            if (await (await this.iframeViewPDFdiv).isDisplayed) {
                consoleLog("41L ifi: " + await getTheWindowHandles())
                await switchToIframe(await this.iframeViewPDFdiv);
                await browser.keys("Shift", "Tab")
                await browser.keys("Shift", "Tab")
                await browser.keys("Shift", "Tab")
                await browser.keys("Shift", "Tab")
                
                await browser.switchToParentFrame()

                await pauseBrowser(1000)
                await waitAndClick(await this.closeBtn, "Close button")

            }

            await waitUntilElementIsDisplayed(await this.quoteCreatedMsg, "Quote has been successfully created")

        } catch (error) {
            consoleError(error)
        }
    }

    async downloadReport() {
        await waitAndClick(await this.downloadBreakdownReport, "Download Break Down Report")
    }

    async downloadReportWallTile() {
        await waitAndClick(await this.downloadBreakdownReportWallTile, "Download Breakdown report Wall Tile")
    }

    async validateDownloadedFilesFor(expectedFileName) {
        await pauseBrowser(6000);
        fs.readdirSync('./Reports/downloads/').forEach(file => {
            if (file.includes(expectedFileName)) {
                allureReporter.addStep('Validated that the Quote Reports ' + file + ' is downloaded successfully', "", 'passed')

            } else {
                // pauseBrowser(6000)
            }
        })
    }

}

export default new QuotePage();
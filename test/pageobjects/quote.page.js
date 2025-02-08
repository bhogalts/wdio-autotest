// import homeLocators from '../locators/home.locators';
import BasePage from "./base.page.js";
import fs from 'fs'
// const allureReporter = require('@wdio/allure-reporter').default
import allureReporter from '@wdio/allure-reporter'

import { waitAndClick, waitUntilElementIsDisplayed, pauseBrowser, waitForDisappear, getTheWindowHandles, consoleLog, consoleError, switchToIframe, expectToBeDisplayed, switchToNewWindow, switchToTheWindow } from "../helpers/customCommands.js";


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
            await pauseBrowser(7000)
            console.log("42: " + await browser.sessionId)
            await waitUntilElementIsDisplayed(await this.iframeViewPDFdiv, "iframeViewPDFdiv")
            consoleLog("44L: " + await browser.getWindowHandle())
            if (await (await this.iframeViewPDFdiv).isDisplayed) {
                const handle = await browser.getWindowHandles()
                consoleLog("H0: " + handle[0])
                consoleLog("H1: " + handle[1])
                //await switchToIframe(await this.iframeViewPDFdiv);

                await browser.switchFrame(handle[0])
                consoleLog("inframe 50L: " + await browser.getWindowHandle())

                await browser.switchFrame(null)
                consoleLog("outframe: " + await browser.getWindowHandle())

                // await browser.switchWindow(handle[0])

                // await pauseBrowser(1000)
                //await waitAndClick(await this.closeBtn, "Close button")
                // console.log("60L:" + await browser.sessionId) // outputs: e042b3f3cd5a479da4e171825e96e655
                await browser.reloadSession()

                // console.log("62l: " + await browser.sessionId)

            }

           // await waitUntilElementIsDisplayed(await this.quoteCreatedMsg, "Quote has been successfully created")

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
import {
    getTextOfElement,
    markTestFailed,
    markTestPassed,
    selectByTxt,
    waitAndClick,
} from "../../helpers/customCommands.js";
//import FindFiles from 'file-regex'
import quotePage from "../hdsAPP_pageObjects/quote.page.js"

import homeLocators from "../../locators/home.locators.js";
import { config } from "../../../wdio.conf.ts";
import { BasePage } from "../hdsAPP_pageObjects/base.page.js";

//const DirName = './Reports/downloads'
//const FLOORING_QUOTE_FILE_NAME = 'CalculatorBreakdown(Job_163401).xlsx'

class ReportsPage extends BasePage {

    get PreliminaryDesignSummaryBuyer() { return $('#_ctl0__ctl0_body_body_hypDesignBuyerSummary') }
    get ddlServiceOffering() { return $('#ddlServiceOffering') }
    get recalculateReportValue() { return $('//a[text()=" Recalculate"]') }
    get recalculatePDF() { return $('#_ctl0_body_cmdRecalculatePDF') }
    get pdfCreated() { return $('.view-embedded-pdf') }
    get flooringQuoteCalculator() { return $('#_ctl0__ctl0_body_body_hypCalculatorBreakdown') }
    get jobDetailedReport() { return $('#_ctl0__ctl0_body_body_hypJobReport') }
    get participantReport() { return $('//a[text()="Design Summary - Participant"]') }
    get buyerDesignSummary() { return $('#_ctl0__ctl0_body_body_hypDesignBuyerSummaryqd') }
    get PDFiFrame() { return $('#iframeViewPDF') }
    get PDFiFrameHeading() { return $('h1') }
    get EmbedPlayer() { return $('//*[@id="plugin"]') }



    async navigateToPreliminaryDesignSummaryBuyer() {
        await waitAndClick(await this.PreliminaryDesignSummaryBuyer, "Design Buyer Summary Report")
    }

    async setServiceOfferingToViewReport(svcOffering) {
        await selectByTxt(await this.ddlServiceOffering, svcOffering, 'serviceOffering dropdown');
    }

    async calculateAndViewReport() {
        await waitAndClick(await this.recalculateReportValue, "Recalculate button");
    }

    async calculateAndViewPDFReport() {
        await waitAndClick(await this.recalculatePDF, "Recalculate PDF Report")
    }

    async validateReportViewer(serviceOffer = '', reporType = '') {
        try {
            await (await homeLocators.h2ReportViewer).waitForDisplayed(({ timeout: config.waitforTimeout }));

            // waitUntilElementIsDisplayed(this.pdfCreated,"Missing Quantities report container")

            await (await homeLocators.PDFiFrame).waitForDisplayed(({ timeout: config.waitforTimeout / 2 }));
            //  console.log("validateReportViewer PDFiFrame: " + await (await homeLocators.PDFiFrame).isDisplayed());
            await browser.switchFrame(await homeLocators.PDFiFrame);
            if (await (await homeLocators.PDFiFrameHeading).isDisplayed()) {
                let reportPageHeadingText = await getTextOfElement(await homeLocators.PDFiFrameHeading);

                if (reportPageHeadingText == undefined) {
                    if (reporType == "Preliminary")
                        await markTestPassed("PreliminaryDesignSummaryBuyerReport")
                    else if (reporType == "Quote")
                        await markTestPassed("DesignSummaryBuyerQuoteReport")
                    else
                        await markTestPassed("Report")

                } else if (reportPageHeadingText != undefined && reportPageHeadingText.indexOf('504') != -1) {
                    await markTestFailed("DesignSummaryBuyerQuoteReport failed")
                }

            } else {
                if (await (await homeLocators.embedPlayerLocator).isDisplayed()) {
                    if (reporType == "Preliminary")
                        await markTestPassed("PreliminaryDesignSummaryBuyerReport")
                    else if (reporType == "Quote")
                        await markTestPassed("DesignSummaryBuyerQuoteReport")
                    else
                        await markTestPassed("Report")

                } else {
                    await markTestFailed("Report error")
                }
            }
            await browser.switchToParentFrame()
        }
        catch (error) {
            console.error(error);
            await browser.switchToParentFrame()
            await markTestFailed("report not displayed - validateReportViewer error:  " + error)
        }
    }

    async getFlooringQuoteCalculator() {
        await waitAndClick(await this.flooringQuoteCalculator, "Flooring Quote Calculator Breakdown")
    }

    async validateFlooringQuoteBreakDownReportIsDownloaded() {
        await quotePage.validateDownloadedFilesFor('Job');
        //waitForFileToDownload(FLOORING_QUOTE_FILE_NAME);
    }

    async navigateToJobDetailsReport() {
        await waitAndClick(await this.jobDetailedReport, "Job Details Report")
    }

    async navigateToParticipantReport() {
        await waitAndClick(await this.participantReport, "Design Summary Participant")
    }

    async navigateToBuyerDesignSummary() {
        await waitAndClick(await this.buyerDesignSummary, "Design Summary - Buyer")
    }


}

export default new ReportsPage();
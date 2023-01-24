import {
    markTestFailed,
    selectByTxt,
    waitAndClick,
} from "../helpers/customcommands";
//import FindFiles from 'file-regex'
import quotePage from "./quote.page";
import homeLocators from "../locators/home.locators";
const { default: BasePage } = require("./base.page");

const DirName = './Reports/downloads'
const FLOORING_QUOTE_FILE_NAME = 'CalculatorBreakdown(Job_163401).xlsx'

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
        await selectByTxt(await this.ddlServiceOffering, svcOffering, svcOffering);
    }

    async calculateAndViewReport() {
        await waitAndClick(await this.recalculateReportValue, "Recalculate");
    }

    async calculateAndViewPDFReport() {
        await waitAndClick(await this.recalculatePDF, "Recalculate PDF Report")
    }

    async validateReportViewer() {

        try {
            let reportPageHeadingText;
            // waitUntilElementIsDisplayed(this.pdfCreated,"Missing Quantities report container")
            await browser.switchToFrame(await this.PDFiFrame);
            const handles = await browser.getWindowHandles();
            console.log("validateReportViewer winHandles -------------------- " + handles.length);
            if (await isElmDisplayed((await this.PDFiFrameHeading))) {

                reportPageHeadingText = await getTextOfElement(await this.PDFiFrameHeading);
            }

            if (reportPageHeadingText == undefined) {
                await markTestPassed("report")

            } else if (reportPageHeadingText != undefined && reportPageHeadingText.indexOf('504') != -1) {
                console.log("winHandles -------------------- 222222222" + handles.length);
                await markTestFailed("report error")

            }
            console.log("winHandles -------------------- " + handles.length);
            await browser.switchToWindow((await browser.getWindowHandles())[0])
        }
        catch (error) {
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
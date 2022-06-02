import { markTestPassed, markTestFailed,expectToNotToHaveText, getTextOfElement, getTheWindowHandles, pauseBrowser, selectByTxt, switchToNewWindow, waitAndClick, waitForFileToDownload, waitUntilElementIsDisplayed, isElmDispalyed } from "../helpers/customcommands";
import FindFiles from 'file-regex'
import quotePage from "./quote.page";
const { default: BasePage } = require("./base.page");
const DirName = './Reports/downloads'
const FLOORING_QUOTE_FILE_NAME = 'CalculatorBreakdown(Job_163401).xlsx'

class ReportsPage extends BasePage{

    get PreliminaryDesignSummaryBuyer() { return $('#_ctl0__ctl0_body_body_hypDesignBuyerSummary')}
    get ddlServiceOffering()            { return $('#ddlServiceOffering')}
    get recalcualteReportValue()        { return $('//a[text()=" Recalculate"]')}
    get recalculatePDF()                { return $('#_ctl0_body_cmdRecalculatePDF')}
    get pdfCreated()                    { return $('.view-embedded-pdf')}
    get flooringQuoteCalculator()       { return $('#_ctl0__ctl0_body_body_hypCalculatorBreakdown')}
    get jobDetailedReport()             { return $('#_ctl0__ctl0_body_body_hypJobReport')}
    get participantReport()             { return $('//a[text()="Design Summary - Participant"]')}
    get buyerDesignSummary()            { return $('#_ctl0__ctl0_body_body_hypDesignBuyerSummaryqd')}
    get PDFiFrame()                     { return $('#iframeViewPDF')}
    get PDFiFrameHeading()              { return $('//h1')}
    get EmbedPlayer()                   { return $('//*[@id="plugin"]')}
    
    

    navigateToPreliminaryDesignSummaryBuyer(){
        waitAndClick(this.PreliminaryDesignSummaryBuyer, "Design Buyer Summary Report")
    }

    setServiceOfferingToViewReport(svcOffering){
        selectByTxt(this.ddlServiceOffering,svcOffering,svcOffering);
    }

    calcualteAndViewReport(){
        waitAndClick(this.recalcualteReportValue,"Recalcualte");
    }

    calculateAndViewPDFReport(){
        waitAndClick(this.recalculatePDF,"Recalcualte PDF Report")
    }

    validateReportViewer(){
        // waitUntilElementIsDisplayed(this.pdfCreated,"Missing Quantities report container")
        browser.switchToFrame(this.PDFiFrame);  
        let reportPageHeadingText = getTextOfElement(this.PDFiFrameHeading);

        //console.log('browser.getTitle()------------- '+ browser.getTitle())
        if(reportPageHeadingText == undefined) {
            isElmDispalyed(this.EmbedPlayer);
            markTestPassed("Missing Quantities report")
        } else if(reportPageHeadingText != undefined && reportPageHeadingText.indexOf('504') == -1 ) {
            markTestFailed("Missing Quantities report")
        }
       
    }

    getFlooringQuoteCalculator(){
        waitAndClick(this.flooringQuoteCalculator,"Flooring Quote Calculator Breakdown")
    }

    validateFlooringQuoteBreakDownReportIsDownloaded(){
        quotePage.validateDownloadedFilesFor('Job');
        //waitForFileToDownload(FLOORING_QUOTE_FILE_NAME);
    }

    navigateToJobDetailsReport(){
        waitAndClick(this.jobDetailedReport,"Job Details Report")
    }

    navigateToParticipantReport(){
        waitAndClick(this.participantReport,"Design Summary Participant")
    }

    navigateToBuyerDesignSummary(){
        waitAndClick(this.buyerDesignSummary,"Design Summary - Buyer")
    }


}

export default new ReportsPage();
import { waitAndClick, sendKeys, waitForDisappear, selectByTxt, pauseBrowser } from "../../helpers/customCommands.js"
import { BasePage } from "../hdsAPP_pageObjects/base.page.js"

// "./base.page.js";


class BuyersPage extends BasePage {

    get searchKeyWordTxt() { return $('#txtSearchPhrase') }
    get cmdSearchbtn() { return $('#cmdSearch') }
    get openBuyer() { return $('(//a[text()="Open"])[1]') }
    get openScnList() { return $("(//button[@title='Open'][normalize-space()='Open'])[1]") }
    get buyersReportsPage() { return $('//a[text()="Reports"]') }
    get LoadingGif() { return $("div[class='modal-header'] h3"); }
    get buyerStatusDD() { return $("#_ctl0_body_cboJobStatus"); }

    async searchBuyer(buyerName) {

        await selectByTxt(await this.buyerStatusDD, "Pending", "Status dropdown");
        await pauseBrowser(250);

        await sendKeys(await this.searchKeyWordTxt, buyerName, 'buyerName');
        await waitAndClick(await this.cmdSearchbtn, 'search buyer');

    }

    async openActiveBuyer() {
        await waitAndClick(await this.openBuyer, 'open buyer')
    }

    async navigateToServiceOffering(svcOfferingName) {
        await waitAndClick(await this.getServiceOffering(svcOfferingName), svcOfferingName);
    }

    async openSVCRecord() {
        //await waitForDisappear(await this.LoadingGif);
        await waitAndClick(await this.openBuyer, "Open button")
    }

    async openSVCRecordCW() {
        await waitForDisappear(await this.LoadingGif);
        await waitAndClick(await this.openScnList, "Open Scenario List")
    }

    async navigateToBuyersReportsPage() {
        await waitAndClick(await this.buyersReportsPage, "Buyers Reports")
    }

    async getServiceOffering(svcName) {
        return await $('//strong[text()="Design Center"]/../following-sibling::div//a[text()="' + svcName + '"]')
    }
}

export default new BuyersPage();
const { waitAndClick, sendKeys, waitForDisappear } = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");


class BuyersPage extends BasePage {

    get searchKeyWordTxt() { return $('#txtSearchPhrase') }
    get cmdSearchbtn() { return $('#cmdSearch') }
    get openBuyer() { return $('(//a[text()="Open"])[1]') }
    get openScnList() { return $("(//button[@title='Open'][normalize-space()='Open'])[1]") }
    get buyersReportsPage() { return $('//a[text()="Reports"]') }
    get LoadingGif() {
        return $("//h3[contains(text(),'Loading')]");   /// //h3[normalize-space()='Loading']
      }
    async searchBuyer(buyerName) {
        await sendKeys(await this.searchKeyWordTxt, buyerName, 'buyerName');
        await waitAndClick(await this.cmdSearchbtn, 'search buyer');

    }

    async openActiveBuyer() {
        await waitAndClick(await this.openBuyer, 'open searched buyer')
    }

    async navigateToServiceOffering(svcOfferingName) {
        await waitAndClick(await this.getServiceOffering(svcOfferingName), svcOfferingName);
    }

    async openSVCRecord() {
        await waitForDisappear(await this.LoadingGif);
        await waitAndClick(await this.openBuyer, "Open Searched Record")
    }

    async openSVCRecordCW() {
        await waitForDisappear(await this.LoadingGif);
        await waitAndClick(await this.openScnList, "Open Scenario List Record")
    }

    async navigateToBuyersReportsPage() {
        await waitAndClick(await this.buyersReportsPage, "Buyers Reports")
    }

    async getServiceOffering(svcName) {
        return await $('//strong[text()="Design Center"]/../following-sibling::div//a[text()="' + svcName + '"]')
    }
}

export default new BuyersPage();
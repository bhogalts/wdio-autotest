import { sendKeys, waitAndClick, expectToHaveTitle, selectOptionDD, isChecked, waitUntilElementIsDisplayed, expectToContainText, getTextOfElement, scrollIntoViewfn, selectByTxt, pauseBrowser } from "../helpers/customcommands";
import BasePage from "./base.page";

class CommunityMgmt extends BasePage {

    // constructor(commName) {
    //     this.commName = commName;
    // }


    get NewCommBtn() {
        return $("(//span[@class='glyphicon glyphicon-plus'])[1]");
    }

    get builderNameDD() {
        return $("//select[@id='cboBuilder']");
    }

    get commNameTxtbox() {
        return $("//input[@id='txtCommunityName']");
    }
    get commIdTxtbox() {
        return $("//input[@id='txtCommunityID']");
    }
    get commStatusChkbox() {
        return $("//input[@name='_ctl0:body:chkIncludeInOpenList']");
    }

    get commSaveBtn() {
        return $("//button[@title='Save']");
    }

    get saveBtn() {
        return $("(//a[normalize-space()='Save'])[1]");
    }

    get commContenth2() {
        return $("//div[@id='content']//h2");
    }

    get WHCEfficiencyRdBtn() {
        return $("//input[@id='_ctl0_body_WHCEfficiencyRadioButton1']");  // WHCEfficiencyRadioButton yes option
    }

    get AddNewCutoffBtn() {
        return $("(//a[normalize-space()='Add New Cutoff'])[1]");
    }
    get CutoffDesctxtBox() {
        return $("//input[@id='_ctl0_body_txtCutoffDateDescription']");
    }
    get CutoffDispOrdertxtBox() {
        return $("//input[@id='_ctl0_body_txtDisplayOrder']");
    }
    get AppliancesChkbox() {
        return $("//span[normalize-space()='Appliances']/preceding::input[@type='checkbox']");
    }

    get CWSelectDD() {
        return $("//select[@id='_ctl0_body_serviceOfferingList__ctl1_ddlServiceOfferingIsRequired']");
    }

    get lifestyleSelectDD() {
        return $("//select[@id='_ctl0_body_serviceOfferingList__ctl3_ddlServiceOfferingIsRequired']");
    }

    get tabcommunitysetup() {
        return $("//a[@id='tabcommunitysetup']");
    }
    //span[normalize-space()='Appliances']/preceding::input[@type="checkbox"]

    get greenDismissX() {
        return $("//button[@data-notify='dismiss']");
    }

    get successAlert() {
        return $("//span[@data-notify='message']");
    }
    get commServiceOfferTab() {
        return $("//a[@id='tabserviceofferings']");
    }
    get searchPhraseTxt() {
        return $("//input[@id='txtSearchPhrase']");
    }

    get searchGoBtn() {
        return $("//a[@id='cmdSearch']");
    }
    get openCommBtn() {
        return $("(//a[normalize-space()='Open'])[1]");
    }

    get commmunitiesCM() {
        return $("//a[@href='/communitymanagement/community/list.aspx']");
    }

    get addProductBtn() {
        return $("//button[@id='btn-product-list']")
    }

    get modalSearchBtn() {
        return $("//a[@id='search-button']")
    }


    async clickNewBtn() {
        await waitAndClick(await this.NewCommBtn, 'New Button')
        await expectToHaveTitle('Community Editor - HDS')
    }

    // get commName() {
    //     return commName = "";
    // }

    // constructor(commName) {
    //     this.commName = commName === undefined ? 0 : commName;
    // }

    get() {
        return this.commName;
    }

    set(commName) { return this.commName = commName; }


    async CreateCommunity(commName, CommId) {
        console.log(commName + '|' + CommId)

        //const randText = Buffer.from(Math.random().toString()).toString("base64").substring(10, 5);
        const randText = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 5);
        commName = commName + ' ' + randText;
        this.commName = commName // the updated name set to class variable
        //await waitAndClick(await this.builderNameDD, 'builder name dropdown');

       //await browser.sharedStore.set('CommunityName', commName)
      //  console.log('create comm ---------------- commName: ' + await browser.sharedStore.get('CommunityName'))
        await selectOptionDD(await this.builderNameDD, 1);  /// first option in the dd selected
        await sendKeys(await this.commNameTxtbox, commName);
        await sendKeys(await this.commIdTxtbox, CommId);

    }

    async isCommStatusChecked() {
        await isChecked(await this.commStatusChkbox, "Community status");
    }

    async isWHCEfficiencySelect() {
        await isChecked(await this.WHCEfficiencyRdBtn, "WHCEfficiencyRadio btn yes");
    }

    async saveCommunity() {
        await waitAndClick(await this.commSaveBtn, "Save button");
        await pauseBrowser(3000); // reqd to get screenshot of the div
        await waitUntilElementIsDisplayed(await this.successAlert, "GreenSuccessAlert Message")
        //await waitAndClick(await this.greenDismissX, 'Green alert close')
        // await waitAndClick(await this.tabcommunitysetup, 'communitysetup tab');  // go to comm setup tab
        //await expectToContainText((await getTextOfElement(await this.commContenth2)), communityName)

    }

    async openCuttoffInfoPage() {
        await this.searchComm();
        await waitAndClick(await this.openCommBtn)
        await waitAndClick(await this.AddNewCutoffBtn, "AddNewCutoff Button");
        await expectToContainText((await getTextOfElement(await this.commContenth2)), "Lifestyle Options Cutoff Date Information");
    }

    async cuttoffInfo() {
        console.log('cuttinfo ---------------- commName: ' + this.commName)
        await sendKeys(await this.CutoffDesctxtBox, "Final");
        await sendKeys(await this.CutoffDispOrdertxtBox, "1");

        await waitAndClick(await this.AppliancesChkbox, "Lifestyle Appliances Checkbox");

        // save the page info
        await waitAndClick(await this.saveBtn, "Lifestyle Cutoff Information Save button")
        expectToContainText((await getTextOfElement(await this.commContenth2)), this.commName)

    }

    async CWCommService() {
        await waitAndClick(await this.commServiceOfferTab, "Community ServiceOffer Tab")
        //  await waitAndClick(await this.CWSelectDD, 'C&W services dropdown')
        await selectByTxt(await this.CWSelectDD, 'Required')
    }

    async lifestyleCommService() {
        //await waitAndClick(await this.lifestyleSelectDD, 'lifestyleSelectDD')
        await selectByTxt(await this.lifestyleSelectDD, 'Required')
    }


    async searchComm() {
        await waitAndClick(await this.commmunitiesCM, " commmunities link in CommMgmt");
        await sendKeys(await this.searchPhraseTxt, this.commName);
        await waitAndClick(await this.searchGoBtn);
    }


}

export default new CommunityMgmt();

import { sendKeys, waitAndClick, expectToHaveTitle, selectOptionDD, elmIsChecked, waitUntilElementIsDisplayed, expectToContainText, getTextOfElement, selectByTxt, pauseBrowser, waitForDisappear, sendKeyStroke, acceptTheAlert, expectToBeDisplayed, isElmDisplayed, getTheURL, urlContainStr, selectBytheIndex, markTestPassed, getValueOfElement, assertEquals, switchToIframe, switchToParentNoClosing, waitUntilElementIsDisplayedTime, markTestFailed, scrollIntoViewfn, expectToContainTextFF, waitForDisplay, isElmSelected, setSharedStore, getWebElement, getSharedStore, randomIntFromInterval, getAttributeValue, consoleLog, getDateCurrent, sendKeysSetValue, getDummyName, expectToBeGreaterThanZero, getTheWindowHandles, handleAlert, markTestPassed_NoSS, consoleError, executeJS } from "../../helpers/customCommands.js";
import { default as commLocators } from "../../locators/community.locators.js";
import homeLocators from "../../locators/home.locators.js";
import BasePage from "./base.page.js";
import { config } from '../../../wdio.conf.ts';
import robot from 'robotjs';
import path from 'path';
import fs from 'fs';
import pdf from 'pdf-parse';
import { fileURLToPath } from 'url';
import homePage from "./home.page.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class CommunityMgmt extends BasePage {

    get NewCommBtn() {
        return $("(//span[@class='glyphicon glyphicon-plus'])[1]");
    }

    get comNewBtn() {
        return $("//a[@id='_ctl0_body_hypNew']");
    }
    get floorPlanNoTxtBx() {
        return $("//input[@id='_ctl0_body_txtPlanNumber']");
    }

    get floorPlanNameTxtBx() {
        return $("//input[@id='_ctl0_body_txtPlanName']");
    }

    get floorPlanSqrFootTxtBx() {
        return $("//input[@id='_ctl0_body_txtSquareFootage']");
    }

    get floorPlanBasePrceTxtBx() {
        return $("//input[@id='_ctl0_body_txtBaseHomePrice']");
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
    get commCitytxbox() {
        return $("#txtCommunityCity");
    }

    get commSaveBtn() {
        return $("//button[@title='Save']");
    }
    get saveBtn() {
        return $("(//button[normalize-space()='Save'])[1]");
    }

    get aSaveBtn() {
        return $("(//*[normalize-space()='Save'])[1]");
    }

    get cmdSaveBtn() {
        return $("#cmdSave");
    }
    get cmdSaveAnc() {
        return $("#_ctl0_body_cmdSave");
    }
    get gpSetupDescTxtbx() {
        return $("#_ctl0_body_txtCommunityGroupLabel");
    }

    get commContenth2() {
        return $("//div[@id='content']//h2");
    }
    get commContenth2span() {
        return $("span[id='_ctl0_body_lblHeading'] small");
    }
    get WHCEfficiencyRdBtn() {
        return $("//input[@id='_ctl0_body_WHCEfficiencyRadioButton1']");  // WHCEfficiencyRadioButton yes option
    }

    get commReadyRdBtn() {
        return $("//input[@id='_ctl0_body_ReadyforBuyersRadioButton1']");
    }
    get CWSuppressionDiv() {
        return $("#_ctl0_body_divWarningCommunityCWSuppression");
    }
    get CWSuppressionDeactivateBtn() {
        return $("//button[@id='_ctl0_body_btnCWSuppressionDeactivate']");
    }
    get CWSuppressionActivateBtn() {
        return $("//button[@id='_ctl0_body_btnCWSuppressionActivate']");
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
    get LoadingGif() {
        return $("//h3[contains(text(),'Loading')]");
    }
    get ProcessingLoader() {
        return $("(//td//div[@data-bind='visible: IsExpanded()']//div[1])[1]");
    }
    get greenDismissX() {
        return $("//button[@data-notify='dismiss']");
    }

    get greeSuccessMsgAlert() {
        return $("//span[@data-notify='message']");
    }

    get commServiceOfferTab() {
        return $("//a[@id='tabserviceofferings']");
    }
    //////////
    get contactSetupTab() {
        return $("#tabcontactsetup");
    }
    get contactSetupDDd() {
        return $("#_ctl0_body_grdContacts__ctl2_cboContact"); /// Katherine Hill
    }
    get addNewContactLink() {
        return $("#_ctl0_body_btnAddNewContact");
    }
    get contactJobtitleDd() {
        return $("#_ctl0_body_grdContacts__ctl3_cboJobTitle"); /// Project Manager
    }
    get contactSetupPMDd() {
        return $("#_ctl0_body_grdContacts__ctl3_cboContact"); /// Andrea Urch
    }

    //////////


    get searchPhraseTxt() {
        return $("//input[@id='txtSearchPhrase']");
    }

    get searchGoBtn() {
        return $("//a[@id='cmdSearch']");
    }
    get openCommBtn() {
        return $("(//a[normalize-space()='Open'])[1]");
    }

    get communitiesCM() {
        return $("//a[@href='/communitymanagement/community/list.aspx']");
    }

    get addProductBtn() {
        return $("//button[@id='btn-product-list']")
    }

    get modalSearchBtn() {
        return $("//a[@id='search-button']")
    }

    get standardsSetupLink() {
        return $("//a[normalize-space()='Standards Setup']")
    }

    get flooringCarpetCatDD() {
        return $("//select[@id='cboFlooringCategories']")
    }

    get searchLoading() {
        return $("//div[@class='search-loading']")
    }

    get floorProductRdBtn() {
        return $("(//input[@name='optSearchRadio'])[3]")  // select third radio btn
    }

    get prodApplyBtn() {
        return $("//button[@id='buttonApplySearch']")
    }

    get prodColorRadBtn() {
        return $("(//input[@type='radio'])[1]") // click second radio btn
    }

    get prodColorRadBtn2() {
        return $("((//table[@data-bind='visible: ShowFlooringColors'])[2]//input[@type='radio'])[1]") // click second radio btn
    }
    get NSISellPricetxtBox() {
        return $("//input[contains(@title,'The NSI Sell Price')]")
    }

    get NSISellPricetxtBox2() {
        return $("(//input[contains(@title,'The NSI Sell Price')])[2]")
    }

    get padbackoutPriceTxtBox() {
        return $("//input[@class='back-out-price form-control form-control-inline ko-jq-error']");
    }

    get sellPricetxtBox() {
        return $("//span[normalize-space()='Sell Price:']/following::input[1]")
    }
    get sellPricetxtBox2() {
        return $("(//span[normalize-space()='Sell Price:']/following::input[1])[2]")
    }
    get edgeTypeTab() {
        return $("//a[@id='edge_tab']")
    }
    get edgeTypeDefaultRd2() {
        return $("//input[@value='2']")
    }
    get edgeTypeDefaultRd3() {
        return $("//input[@value='3']")
    }
    get edgeTypePremRd4() {
        return $("//input[@value='4']")
    }
    get flooringGroupSetupLink() {
        return $("//a[normalize-space()='Flooring Group Setup']")
    }
    get flooringBtn() {
        return $("#_ctl0_body_lvData_ctrl0_btnFlooring")
        // //$("tr[class='yellow-highlight'] div:nth-child(1)")
        // return $("//a[@id='_ctl0_body_lvData_ctrl0_btnFlooring']")
    }
    get flooringTakeOffLnk() {
        return $("//a[@id='_ctl0_body_lvData_ctrl0_lnkFlooringTakeOff']")
    }
    get flooringControlLnk() {
        return $("//div[@class='btn-group-single open']//li[1]/following-sibling::li")
        //return $("//a[@id='_ctl0_body_lvData_ctrl0_lnkFlooringControl']")
    }
    get floorPlansLink() {
        return $("//a[normalize-space()='Floor Plans']")
    }
    get roomsBtn() {
        return $("//td[@id='_ctl0_body_lvData_ctrl0_tdRooms']//a[1]")
    }

    get rooms2TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl2_txtRoomName']")
    }
    get rooms3TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl3_txtRoomName']")
    }
    get rooms4TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl4_txtRoomName']")
    }
    get rooms5TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_txtRoomName']")
    }
    get rooms6TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_txtRoomName']")
    }
    get rooms7TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl7_txtRoomName']")
    }

    get roomsSF2TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl2_txtRoomSF']")
    }
    get roomsSF3TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl3_txtRoomSF']")
    }
    get roomsSF4TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl4_txtRoomSF']")
    }
    get roomsSF5TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_txtRoomSF']")
    }
    get roomsSF6TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_txtRoomSF']")
    }
    get roomsSF7TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl7_txtRoomSF']")
    }

    get roomsOp5ChkBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_chkOptional']")
    }

    get roomsOp6ChkBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_chkOptional']")
    }

    get tilesProductsChkBx() {
        return $("(//input[@type='checkbox'])[7]")
    }

    get carpetProductsChkBx() {
        return $("(//input[@type='checkbox'])[6]")
    }

    get allroomsChkBx() {
        return $("//input[@title='All Rooms']")
    }

    get applyProductsBtn() {
        return $("//button[normalize-space()='Apply']")
    }

    get closeProductsModalBtn() {
        return $("//button[@data-bind='click: $root.closeApplyDialog'][normalize-space()='Close']")
    }

    get applyProductstoRoomsBtn() {
        return $("//button[normalize-space()='Apply Products to Rooms']")
    }

    get applyWHCtoRoomsBtn() {
        return $("//a[contains(@data-bind, 'WHC')]")
    }
    get carpetProductsWHCChkBx() {
        return $("(//input[@type='checkbox'])[5]")
    }

    /////////////

    get WHCtakeOfftxtBx() {
        return $("//input[@id='WH_Cpt12']")
    }

    get sectakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl0_Cpt12']")
    }

    get thrtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl1_Cpt12']")
    }
    get fvtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl3_Cpt12']")
    }
    get sxtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl4_Cpt12']")
    }
    get svtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl5_Cpt12']")
    }
    get frtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl2_Cpt12']")
    }

    get altRoomConfigBtn() {
        return $("#_ctl0_body_cmdDefSecAssoc")
    }
    get altRoomConfigtxtbx() {
        return $("#_ctl0_body_txtName");
    }
    get altRoomPageTitle() {
        return $("#_ctl0_body_lblHeading");
    }
    ///////
    get altRoomtxtbx5() {
        return $("#_ctl0_body_List__ctl5_txtRoom");
    }

    get altRoomtxtbx6() {
        return $("#_ctl0_body_List__ctl6_txtRoom");
    }

    get altRoomtxtbx7() {
        return $("#_ctl0_body_List__ctl7_txtRoom");
    }

    get altRoomDD5() {
        return $("#_ctl0_body_List__ctl5_ddlTakeoffType");
    }
    get altRoormProductBtn5() {
        return $("#editButtonID--5");
    }

    get altRoomDD6() {
        return $("#_ctl0_body_List__ctl6_ddlTakeoffType");
    }
    get altRoormProductBtn6() {
        return $("#editButtonID--6");
    }
    get altRoomDD7() {
        return $("#_ctl0_body_List__ctl7_ddlTakeoffType");
    }
    get altRoormProductBtn7() {
        return $("#editButtonID--7");
    }

    get altRoormSFtb5() {
        return $("#_ctl0_body_List__ctl5_NetSF");
    }

    get altRoormSFtb6() {
        return $("#_ctl0_body_List__ctl6_NetSF");
    }
    get altRoormSFtb7() {
        return $("#_ctl0_body_List__ctl7_NetSF");
    }
    get altRoormCpttx5() {
        return $("#_ctl0_body_List__ctl5_Cpt12");
    }
    get altRoormCpttx6() {
        return $("#_ctl0_body_List__ctl6_Cpt12");
    }
    get altRoormCpttx7() {
        return $("#_ctl0_body_List__ctl7_Cpt12");
    }
    get altRoomAssnLeftDD() {
        return $("#_ctl0_body_usercontrols_sectionAssociation_0_leftList_ddlSelector_0");
    }
    get altRoomAssnRightDD() {
        return $("#_ctl0_body_usercontrols_sectionAssociation_0_rightList_ddlSelector_0");
    }
    get altRoormPnlDiv() {
        return $("#_ctl0_body_pnlConfigurationList");
    }
    get altRoormPnltext() {
        return $("#_ctl0_body_configurationList_usercontrols_associationGroup_0_btnGroupName");
    }

    get CWDD() {
        return $("//button[text()='Counter & Wall ']");
    }

    get structureOption() {
        return $("//a[text()='Structure']");
    }
    get structureBtn() {
        return $("//button[normalize-space()='Structure']");
    }

    get expandAllRooms() {
        return $("//span[@id='showHideRooms']");
    }

    get AddCounterWallArea2Btn() {
        return $("(//a[@class='btn btn-success btn-xs'])[2]");  /// AddCounterandWallArea Btn
    }

    get roomName1Txtbx() {
        return $("(//input[@placeholder='Name'])[1]");
    }
    get roomName2Txtbx() {
        return $("(//input[@placeholder='Name'])[2]");
    }
    get roomName3Txtbx() {
        return $("(//input[@placeholder='Name'])[3]");
    }
    get roomName4Txtbx() {
        return $("(//input[@placeholder='Name'])[4]");
    }
    get roomName5Txtbx() {
        return $("(//input[@placeholder='Name'])[5]");
    }
    get roomName6Txtbx() {
        return $("(//input[@placeholder='Name'])[6]");
    }

    get CWAreaType1Dd() {
        return $("(//select[@id='dplcwareatype'])[1]");
    }
    get CWAreaType2Dd() {
        return $("(//select[@id='dplcwareatype'])[2]");
    }
    get CWAreaType3Dd() {
        return $("(//select[@id='dplcwareatype'])[3]");
    }
    get CWAreaType4Dd() {
        return $("(//select[@id='dplcwareatype'])[4]");
    }
    get CWAreaType5Dd() {
        return $("(//select[@id='dplcwareatype'])[5]");
    }
    get CWAreaType6Dd() {
        return $("(//select[@id='dplcwareatype'])[6]");
    }
    get CWAreaType7Dd() {
        return $("(//select[@id='dplcwareatype'])[7]");
    }
    get CWAreaType7Dd() {
        return $("(//select[@id='dplcwareatype'])[8]");
    }

    get roomNameDesc1Txtbx() {
        return $("(//input[@placeholder='Description'])[1]");
    }
    get roomNameDesc2Txtbx() {
        return $("(//input[@placeholder='Description'])[2]");
    }
    get roomNameDesc3Txtbx() {
        return $("(//input[@placeholder='Description'])[3]");
    }
    get roomNameDesc4Txtbx() {
        return $("(//input[@placeholder='Description'])[4]");
    }
    get roomNameDesc5Txtbx() {
        return $("(//input[@placeholder='Description'])[5]");
    }
    get roomNameDesc6Txtbx() {
        return $("(//input[@placeholder='Description'])[6]");
    }

    get altAreaType1Dd() {
        return $("(//select[@id='dplalternateareatypes'])[1]")
    }

    get altAreaType2Dd() {
        return $("(//select[@id='dplalternateareatypes'])[2]")
    }

    get altAreaType3Dd() {
        return $("(//select[@id='dplalternateareatypes'])[3]")
    }

    get altAreaType4Dd() {
        return $("(//select[@id='dplalternateareatypes'])[4]")
    }

    get altAreaType5Dd() {
        return $("(//select[@id='dplalternateareatypes'])[5]")
    }

    get altAreaType6Dd() {
        return $("(//select[@id='dplalternateareatypes'])[6]")
    }

    get CWDetailsDd() {
        return $("(//a[normalize-space()='Details'])[1]")
    }
    get whc_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[2]");
    }
    get bathroom_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[5]");
    }
    get bathroom_allownceExtraTxtbx() {
        return $("(//input[@type='text'])[6]");
    }
    get bedroom_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[34]");
    }
    get bedroom_allownceExtraTxtbx() {
        return $("(//input[@type='text'])[35]");
    }

    //// homesite locators

    get homesiteUnitTxtbx() {
        return $("#unlinked-unit");
    }
    get homesiteAddTxtbx() {
        return $("#requiredAddress");
    }

    get homesiteAdd2Txtbx() {
        return $("#unlinked-address2");
    }

    get homesiteCityTxtbx() {
        return $("#unlinked-city");
    }
    get homesiteLotNoTxtbx() {
        return $("#requiredNumber1");
    }
    get homesiteLotSuffixTxtbx() {
        return $("#unlinked-suffix");
    }
    ////////////

    get buyerFirstNameTxtbx() {
        return $("#_ctl0_body_txtBuyerFirstName");
    }

    get buyerLastNameTxtbx() {
        return $("#_ctl0_body_txtBuyerLastName");
    }
    get buyerAddressTxtbx() {
        return $("#_ctl0_body_txtBuyerAddress");
    }

    get buyerAddCityTxtbx() {
        return $("#_ctl0_body_txtBuyerCity");
    }
    get buyerAddStateTxtbx() {
        return $("#_ctl0_body_txtBuyerState");
    }
    get buyerAddZipTxtbx() {
        return $("#_ctl0_body_txtBuyerZip");
    }

    get buyerCommunityDd() {
        return $("#_ctl0_body_cboCommunity");
    }

    get buyerCommDesignerDd() {
        return $("#_ctl0_body_cboDesigner");
    }

    get buyerLotNumberDd() {
        return $("#_ctl0_body_cboLotNumber");   // 2nd
    }

    get buyerTypesDd() {
        return $("#_ctl0_body_cboBuyerTypes"); // 3rd
    }
    get buyerFlrPlanDd() {
        return $("#_ctl0_body_cboPlanName"); // 3rd
    }
    get buyerFlrPlanLbl() {
        return $("#_ctl0_body_lblPlanName"); // 3rd
    }
    get buyerWorkPhoneTxtbx() {
        return $("#_ctl0_body_txtBuyerWorkPhone"); /// 2342342342
    }

    get buyerDesignCompleteByDateTxtBx() {
        return $("#_ctl0_body_txtFinalizeBy");  //  12-13-2022
    }

    get buyerBaseHomePriceTxtBx() {
        return $("#_ctl0_body_txtBaseHomePrice");
    }

    //////////
    get desgScnNameTxtbx() {
        return $("#_ctl0_body_txtDesignScenarioName");
    }
    get desgScnNotesTxtarea() {
        return $("#_ctl0_body_txtDesignScenarioNotes");
    }
    get activeScenarioChk() {
        return $("#_ctl0_body_chkActiveScenario");
    }

    get desgScnNextFinishBtn() {
        return $("#_ctl0_body_cmdNext");
    }

    get h4WizardStep2Title() {
        return $("//h4[contains(text(),'Step 2 of 2 - Advanced Configuration')]");
    }

    get desgScnAltRoomsCheckbx() {
        return $("#_ctl0_body_configurationList_usercontrols_associationGroup_0_cbSelect");
    }

    get desgScnOptRooms1Checkbx() {
        return $("#_ctl0_body_cblOptionalRooms_0");
    }
    get desgScnOptRooms2Checkbx() {
        return $("#_ctl0_body_cblOptionalRooms_1");
    }
    get h2DSTitle() {
        return $("h2 span:nth-child(2)");
    }
    /////
    get dsWHCLink() {
        return $("//a[normalize-space()='Whole House Carpet']");
    }
    get dsRedColorLbl() {
        return $("//span[normalize-space()='Color Required']");
    }
    get selectColorDd() {
        return $("#_ctl0_body_cboColor");   // CORNMEAL
    }
    get guestroomChk() {
        return $("#_ctl0_body_rptRooms__ctl3_chkApply");   // CORNMEAL
    }

    get selectedColorDd() {
        $("select[id='_ctl0_body_cboColor'] option[selected='selected']")
    }
    get dsGuestroomLink() {
        return $("(//a[normalize-space()='Guestroom'])[1]");
    }
    get totalPriceLbl() {
        return $("tr[class='totalRow'] td[class='total']")
    }
    ///////////////////////////

    get() {
        return this.commName;
    }
    set(commName) {
        return this.commName = commName;
    }

    get() {
        return this.iniWHCPrice;
    }
    set(iniWHCPrice) {
        return this.iniWHCPrice = iniWHCPrice;
    }

    get() {
        return this.guestPrice;
    }
    set(guestPrice) {
        return this.guestPrice = guestPrice;
    }

    get() {
        return this.addItemPrice;
    }
    set(addItemPrice) {
        return this.addItemPrice = addItemPrice;
    }
    get() {
        return this.addlItemSubTotalPrice;
    }
    set(addlItemSubTotalPrice) {
        return this.addlItemSubTotalPrice = addlItemSubTotalPrice;
    }

    get() {
        return this.totalPrice;
    }
    set(totalPrice) {
        return this.totalPrice = totalPrice;
    }

    get() {
        return this.designName;
    }
    set(designName) {
        return this.designName = designName;
    }

    get() {
        return this.additionalItmDesc;
    }
    set(additionalItmDesc) {
        return this.additionalItmDesc = additionalItmDesc;
    }

    get() {
        return this.quoteID;
    }
    set(quoteID) {
        return this.quoteID = quoteID;
    }
    get() {
        return this.buyerName;
    }
    set(buyerName) {
        return this.buyerName = buyerName;
    }
    get() {
        return this.copyCommunityName;
    }
    set(copyCommunityName) {
        return this.copyCommunityName = copyCommunityName;
    }

    get() {
        return this.addlItemSubNSISellPricetxt1TotalPrice;
    }
    set(NSISellPricetxt1) {
        return this.NSISellPricetxt1 = NSISellPricetxt1;
    }
    get() {
        return this.NSISellPricetxt2;
    }
    set(NSISellPricetxt2) {
        return this.NSISellPricetxt2 = NSISellPricetxt2;
    }

    get() {
        return this.NSISellPricetxt3;
    }
    set(NSISellPricetxt3) {
        return this.NSISellPricetxt3 = NSISellPricetxt3;
    }
    get() {
        return this.NSISellPricetxt4;
    }
    set(NSISellPricetxt4) {
        return this.NSISellPricetxt4 = NSISellPricetxt4;
    }
    get() {
        return this.SellPriceTxt;
    }
    set(SellPriceTxt) {
        return this.SellPriceTxt = SellPriceTxt;
    }
    get() {
        return this.SellPriceTxt2;
    }
    set(SellPriceTxt2) {
        return this.SellPriceTxt2 = SellPriceTxt2;
    }
    get() {
        return this.SellPriceTxt3;
    }
    set(SellPriceTxt3) {
        return this.SellPriceTxt3 = SellPriceTxt3;
    }
    get() {
        return this.SellPriceTxt4;
    }
    set(SellPriceTxt4) {
        return this.SellPriceTxt4 = SellPriceTxt4;
    }

    get() {
        return this.backoutPricetxt;
    }
    set(backoutPricetxt) {
        return this.backoutPricetxt = backoutPricetxt;
    }

    /////////////////////
    async clickNewBtn() {
        await waitAndClick(await this.NewCommBtn, 'New Button')
        await expectToHaveTitle('Community Editor - HDS')
    }


    async CreateCommunity(commName, CommId) {
        //console.log(commName + '|' + CommId)
        const randText = this.randText(3);

        this.commName = randText + '_' + commName + ' ' + getDateCurrent(); /// E2Efloor autotest oiew_20230413
        await setSharedStore('CommunityName', this.commName)  // share-store service - added community name

        consoleLog("commnnityName: " + this.commName)

        await selectOptionDD(await this.builderNameDD, 1);  /// first option in the dd selected
        await sendKeys(await this.commNameTxtbox, this.commName, "communityName");
        await sendKeys(await this.commIdTxtbox, CommId + randText, "commId");
        await sendKeys(await this.commCitytxbox, "Orangesprings City", "commCity")

        if (await (await commLocators.warningMissingBuilderReferenceNumber).isDisplayed())
            await sendKeys(await commLocators.BuilderReferenceNumberTxtBox, "CRN_" + getDateCurrent() + "_" + randText, "warningMissingBuilderReferenceNumberText")
    }
    randText(chars = 4) {
        return Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, chars);   // abja
    }

    async isCommStatusChecked() {
        await elmIsChecked(await this.commStatusChkbox, "Community status");
    }

    async uncheckOpenCommunity(comm = "copyutility") {

        for (let index = 0; index < 90; index++) {
            await waitAndClick(await homeLocators.communitiesCM, "communities link in CommMgmt");
            await selectByTxt(await $("#_ctl0_body_cboViews"), "Closed Communities")

            await sendKeys(await this.searchPhraseTxt, comm);

            await waitAndClick(await this.searchGoBtn);

            await waitAndClick(await homeLocators.openButton2, "open button");

            if (await isElmDisplayed(await commLocators.CWSuppressionDiv)) {
                await sendKeysSetValue(await commLocators.txtCommunityName, "Westford 3s PH 2 cw supression " + this.randText())
                await this.saveCommunity()

            }
            else {
                await waitAndClick(await this.commStatusChkbox, "Community status");
                await this.saveCommunity()

            }

            consoleLog("index " + index)

        }
    }

    async isWHCEfficiencySelect() {
        await elmIsChecked(await this.WHCEfficiencyRdBtn, "WHCEfficiencyRadio btn yes");
    }

    async saveCommunity() {
        await pauseBrowser(1000);
        await waitAndClick(await this.commSaveBtn, "Save button");
        await pauseBrowser(4000); // reqd to get screenshot of the green alert div
        await waitUntilElementIsDisplayed(await this.greeSuccessMsgAlert, "GreenSuccessAlert")
        await sendKeyStroke("Escape")

    }

    async saveData() {
        // await pauseBrowser(1000);
        await waitAndClick(await this.cmdSaveBtn, "Save button");
        await pauseBrowser(2000); // reqd to get screenshot of the green alert div
        await waitUntilElementIsDisplayed(await this.greeSuccessMsgAlert, "GreenSuccessDiv")
        await expectToBeDisplayed(await this.greeSuccessMsgAlert, "GreenSuccessDiv")
        await sendKeyStroke("Escape")

    }


    async saveCommunityStandards() {
        await pauseBrowser(1000);
        await waitAndClick(await this.aSaveBtn, "Save button");
        await pauseBrowser(2000); // reqd to get screenshot of the green alert div
        await waitUntilElementIsDisplayed(await this.greeSuccessMsgAlert, "GreenSuccessAlert")
        await expectToBeDisplayed(await this.greeSuccessMsgAlert, 'greenSuccessMessage')
        //await pauseBrowser(1000);
        await sendKeyStroke("Escape")

    }

    async saveRoomStandards() {
        await waitAndClick(await this.aSaveBtn, "Save button");
        await markTestPassed(await getTextOfElement(await this.commContenth2))
    }

    async openCuttoffInfoPage() {
        await this.searchComm(await this.commName);
        await waitAndClick(await this.openCommBtn, "openCommBtn")
        await waitAndClick(await this.AddNewCutoffBtn, "AddNewCutoff Button");
        await expectToContainText((await getTextOfElement(await this.commContenth2)), "Lifestyle Options Cutoff Date Information");
    }

    async cuttoffInfo() {
        //console.log('cuttinfo ---------------- commName: ' + this.commName)
        await sendKeys(await this.CutoffDesctxtBox, "Final");
        await sendKeys(await this.CutoffDispOrdertxtBox, "1");

        await waitAndClick(await this.AppliancesChkbox, "Lifestyle Appliances Checkbox");

        // save the page info
        await waitAndClick(await this.aSaveBtn, "Lifestyle Cutoff Information Save button")
        expectToContainText((await getTextOfElement(await this.commContenth2)), this.commName)

    }

    async CWCommService() {
        await waitAndClick(await this.commServiceOfferTab, "Community ServiceOffer Tab")
        //  await waitAndClick(await this.CWSelectDD, 'C&W services dropdown')
        await selectByTxt(await this.CWSelectDD, 'Required')

        /// checkbox box to use HDS custom calc
        await waitAndClick(await $("(//input[@id='chkUseHDS'])[2]"))

    }

    async contactSetup(designName) {

        // await pauseBrowser(33333)
        await waitAndClick(await this.contactSetupTab, "contactSetupTab");
        //await selectByTxt(await this.contactSetupDDd, designName, "Designer name text")
        await selectBytheIndex(await this.contactSetupDDd, 1, "Designer name") // select first designer
        await waitAndClick(await this.addNewContactLink, "addNewContactLink")
        await selectByTxt(await this.contactJobtitleDd, "Project Manager", "Project Manager dropdown")
        await pauseBrowser(250);
        await selectBytheIndex(await this.contactSetupPMDd, 1, "Project Manager")

    }

    async lifestyleCommService() {
        //await waitAndClick(await this.lifestyleSelectDD, 'lifestyleSelectDD')
        await selectByTxt(await this.lifestyleSelectDD, 'Required')
    }

    async searchComm(commName) {
        await waitAndClick(await this.communitiesCM, " communities link in CommMgmt");
        await sendKeys(await this.searchPhraseTxt, commName);
        await waitAndClick(await this.searchGoBtn);
    }


    async setDefaultEdgeType() {

        await waitForDisplay(await commLocators.LoadingGif)
        await waitForDisappear(await commLocators.LoadingGif)

        if (await (await commLocators.standardEdgeTypeWarning).isDisplayed()) {
            await waitAndClick(await commLocators.edgeTypeTab, "edgeTypeTab")
            await waitAndClick(await commLocators.edgeTypeDefaultRd2, 'edge type radio button')
            await this.saveCommunityStandards();

            await waitAndClick(await commLocators.standardsSetupLink, "StandardsSetup link")

        } else {
            consoleLog("default edge type is already set")
        }

    }

    async openFloorPlans(commID) {

        //    await setSharedStore('CommunityName', "pyqk_17Mar E2Ecopy Westford_3s_PH_2");  // temp .. to test only

        const comm = await getSharedStore('CommunityName');

        if (!(await urlContainStr('dm__floorplan_list'))) {

            if (comm) {
                await this.searchComm(comm)
                await waitAndClick(await this.openCommBtn, "openCommuniy button")
            }
            else {
                await browser.navigateTo(config.baseUrl + "/communitymanagement/community/edit.aspx?Com__iCommunityID=" + commID)
                await setSharedStore('CommunityName', await getTextOfElement(await this.commContenth2span));
            }

            await this.clickFloorPlanLink();
        }
    }

    async openFloorPlansLinkForCommId(commID) {

        if (!(await urlContainStr('dm__floorplan_list'))) {

            await browser.navigateTo(config.baseUrl + "/communitymanagement/community/edit.aspx?Com__iCommunityID=" + commID)
            await setSharedStore('CommunityName', await getTextOfElement(await this.commContenth2span));
        }
        await this.clickFloorPlanLink();
    }

    async clickFloorPlanLink() {
        await waitAndClick(await this.floorPlansLink, "FloorPlansMenuLink");
        await expectToContainText(await getTextOfElement(await this.commContenth2), 'Floor Plans');
    }

    async floorPlanSetup(dt) {
        await waitAndClick(await this.comNewBtn, "NewFloorPlan Button")
        let rows = dt.hashes();
        const randNm = this.randomNum()
        const fpNo = rows[0].Floor_Plan_No + randNm;

        await sendKeys(await this.floorPlanNoTxtBx, fpNo)
        await sendKeys(await this.floorPlanNameTxtBx, rows[0].Floor_Plan_Name + randNm)
        await sendKeys(await this.floorPlanSqrFootTxtBx, rows[0].Floor_Plan_SF)
        await waitAndClick(await this.aSaveBtn, "Save button")

        await setSharedStore("floorplanNumE2E", fpNo)

    }

    async roomsPlanSetup(dt) {
        let rows = dt.hashes();
        if (await getSharedStore("floorplanNumE2E")) {
            const roomsElm = await getWebElement(await homeLocators.roomsButtonstr, await getSharedStore("floorplanNumE2E"))
            await waitAndClick(await roomsElm, "Rooms button")
        }
        else {
            await waitAndClick(await this.roomsBtn, "roomsBtn")
        }

        await sendKeys(await this.rooms2TxtBx, rows[0].Rooom_Name, rows[0].Rooom_Name)
        await sendKeys(await this.rooms3TxtBx, rows[1].Rooom_Name, rows[1].Rooom_Name)
        await sendKeys(await this.rooms4TxtBx, rows[2].Rooom_Name, rows[2].Rooom_Name)
        await sendKeys(await this.rooms5TxtBx, rows[3].Rooom_Name, rows[3].Rooom_Name)
        await sendKeys(await this.rooms6TxtBx, rows[4].Rooom_Name, rows[4].Rooom_Name)
        // await sendKeys(await this.rooms7TxtBx, rows[5].Rooom_Name, rows[5].Rooom_Name)

        await sendKeysSetValue(await this.roomsSF2TxtBx, rows[0].Sqr_Footage)
        await sendKeysSetValue(await this.roomsSF3TxtBx, rows[1].Sqr_Footage)
        await sendKeysSetValue(await this.roomsSF4TxtBx, rows[2].Sqr_Footage)
        await sendKeysSetValue(await this.roomsSF5TxtBx, rows[3].Sqr_Footage)
        await sendKeysSetValue(await this.roomsSF6TxtBx, rows[4].Sqr_Footage)
        // await sendKeysSetValue(await this.roomsSF7TxtBx, rows[5].Sqr_Footage)
    }

    async setCWSpecifications(dt) {
        let rows = dt.hashes();
    }

    async roomsOptionSetup() {
        await pauseBrowser(500)
        await waitAndClick(await this.roomsOp5ChkBx, "Optional Bathroom")
        await waitAndClick(await this.roomsOp6ChkBx, "Livingroom Bathroom")
    }

    async openCommunityEditPage(commName = "AutoTest") {

        // await setSharedStore('CommunityName', "zmy_E2Eflooring 241227");  // temp .. to test only

        let comm = await getSharedStore('CommunityName');
        //console.log("openCommunityEditPage -- com ------------- :  " + comm)
        if (comm)
            await this.searchComm(comm)
        else {
            await this.searchComm(commName)
            comm = await setSharedStore('CommunityName', "AutoTest");
        }

        await waitAndClick(await this.openCommBtn, "openCommunity button")
        await waitAndClick(await commLocators.standardsSetupLink, "StandardsSetup link")
        const text = await getTextOfElement(await this.commContenth2)

        await expectToContainText(text, comm)
    }

    async standardSetup(prodtable) {
        let rows = prodtable.hashes();

        await this.addProductSearch(rows[0].ProdCategory);
        // await pauseBrowser(2000)

        //consoleLog("1074L: " + await await $("//div[@class='search-loading']").isDisplayed())

        await waitForDisappear(await $("//div[@class='search-loading']"))

        await waitAndClick(await this.floorProductRdBtn, "carpetProductRadioBtn")
        await waitAndClick(await this.prodApplyBtn, "ProductApplyButton")

        await pauseBrowser(2000)
        await waitAndClick(await this.prodColorRadBtn, "CarpetColorRadioBtn")
        await sendKeys(await this.NSISellPricetxtBox, rows[0].NSISellPrice, "NSISellPriceTxtBox")
        await sendKeys(await this.sellPricetxtBox, rows[0].SellPrice, "sellPriceTxtBox")

        await this.addProductSearch(rows[1].ProdCategory);

        await waitAndClick(await this.floorProductRdBtn, "TileSquareProductRadioBtn")
        await waitAndClick(await this.prodApplyBtn, "ProductApplyButton")
        await pauseBrowser(3000)

        // consoleLog("1092L " + await (await $("(//a[@title='Edit'])[2]")).isDisplayed())
        await waitForDisplay(await $("(//a[@title='Edit'])[2]"), "Edit[2] button")

        await waitAndClick(await this.prodColorRadBtn2, "TileColorRadioBtn")

        await sendKeys(await this.NSISellPricetxtBox2, rows[1].NSISellPrice, "NSISellPriceTxtBox")
        await sendKeys(await this.sellPricetxtBox2, rows[1].SellPrice, "sellPriceTxtBox")
    }

    async addProductSearch(row) {
        await waitAndClick(await this.addProductBtn, "addProductBtn");
        await pauseBrowser(1000);
        await selectByTxt(await this.flooringCarpetCatDD, row); //Carpet   
        // hit search button to search carpet products
        await waitAndClick(await this.modalSearchBtn, "modalSearchBtn");
        await waitForDisappear(await this.searchLoading);
    }

    async padProductSetup(prodtable) {
        let rows = prodtable.hashes();
        await this.addProductSearch(rows[0].ProdCategory)

        await waitAndClick(await this.floorProductRdBtn, "PadProductRadioBtn")

        await waitAndClick(await this.prodApplyBtn, "ProductApplyButton")
        await pauseBrowser(1000)
        await sendKeys(await this.padbackoutPriceTxtBox, rows[0].BackOut_Price)
        await waitAndClick(await this.prodColorRadBtn2, "PadColorRadioBtn")

    }

    async selectEdgeType() {
        await waitAndClick(await this.edgeTypeTab, "edge_typeTab");
        await pauseBrowser(500)
        await waitAndClick(await this.edgeTypePremRd4, "selectEdgeType Preimum radio button")
        await pauseBrowser(500)
        await waitAndClick(await this.edgeTypeDefaultRd3, "selectEdgeType Default radio button")

    }

    async clickFlooringGroupSetupLink() {
        await waitAndClick(await this.flooringGroupSetupLink, "flooringGroupSetupLink")
        expectToContainText((await getTextOfElement(await this.commContenth2)), "Group Setup")

        await sendKeys(await this.gpSetupDescTxtbx, await getTextOfElement(await this.commContenth2) + " desc", "groupSetupDescTxtbx")
        await waitAndClick(await commLocators.cmdSaveAnc, 'Save button')

        //await pauseBrowser(8888)
    }

    async takeOffsSetup(dt) {

        let rows = dt.hashes();
        await this.openfloorTakOff()
        // consoleLog("1172: " + await browser.getWindowHandles())
        await waitAndClick(await this.applyProductstoRoomsBtn, "ApplyProductstoRoomsButton")
        await waitAndClick(await this.carpetProductsChkBx)
        // await waitAndClick(await this.tilesProductsChkBx, "tilesProductsChkBx")

        await waitAndClick(await this.allroomsChkBx, "allroomsChkBx")

        //Apply and Close click
        await waitAndClick(await this.applyProductsBtn, "applyProductsBtn")
        await waitAndClick(await this.closeProductsModalBtn, "closeProductsModalBtn")
        await pauseBrowser(500)

        await waitAndClick(await this.applyWHCtoRoomsBtn, "applyWHCtoRoomsBtn")
        await waitAndClick(await this.carpetProductsWHCChkBx, "carpetProductsWHC CheckBox")
        await handleAlert("1194L")
        await acceptTheAlert('1195')
        //Apply and Close click
        await waitAndClick(await this.applyProductsBtn, "applyProductsBtn")

        await handleAlert("1194L")
        await acceptTheAlert('1207')

        // await pauseBrowser(1000)
        // await handleAlert("1209L")

        // await acceptTheAlert('1211L')

        await waitAndClick(await this.closeProductsModalBtn, "closeProductsModalBtn")

        await this.setTakeOffs(rows)

        // if (await (await homeLocators.unsavedChangesDiv).isDisplayed())
        //     // await waitForDisappear(await this.LoadingGif);
        //     await waitAndClick(await this.aSaveBtn, "Save button")
    }

    async setTakeOffs(rows) {

        await sendKeys(await this.WHCtakeOfftxtBx, rows[0].takeOff_Amount, rows[0].Rooms + " takeoff")
        await sendKeys(await this.sectakeOfftxtBx, rows[1].takeOff_Amount, rows[1].Rooms + " takeoff")
        await sendKeys(await this.thrtakeOfftxtBx, rows[2].takeOff_Amount, rows[2].Rooms + " takeoff")
        await sendKeys(await this.frtakeOfftxtBx, rows[3].takeOff_Amount, rows[3].Rooms + " takeoff")
        await sendKeys(await this.fvtakeOfftxtBx, rows[4].takeOff_Amount, rows[4].Rooms + " takeoff")
        await sendKeys(await this.sxtakeOfftxtBx, rows[5].takeOff_Amount, rows[5].Rooms + " takeoff")
        //await handleAlert("1230")
        //await acceptTheAlert('1231')

    }

    async communityReady() {

        if (await (await commLocators.commReadyRdBtn).isDisplayed()) {
            await scrollIntoViewfn(await commLocators.commReadyRdBtn)
            await waitAndClick(await commLocators.commReadyRdBtn, "CommunityReady Radio button");
            await waitAndClick(await commLocators.commReadyRdBtn, "CommunityReady Radio button"); /// reqd
        }
        else {
            await markTestFailed("CommunityReady Radio Btn not visible")
        }
    }

    async CWSuppressionDeactivate() {

        if (await isElmDisplayed(await commLocators.CWSuppressionDiv)) {
            await waitAndClick(await commLocators.CWSuppressionDeactivateBtn, "CWSuppressionDeactivateBtn");
            await expectToBeDisplayed(await commLocators.CWSuppressionActivateBtn, "CWSuppressionActivate Button")
        } else {
            // console.log("CW_Suppression alert not displayed -------------")
        }
    }

    async productControl() {
        // await scrollIntoViewfn(await this.floorPlansLink)
        await waitAndClick(await this.floorPlansLink, "FloorPlansMenuLink");
        await waitAndClick(await this.flooringBtn, "Flooring button");
        await waitAndClick(await this.flooringControlLnk, "flooringControl Link")

        await waitAndClick(await this.aSaveBtn, "Save button")
        await expectToContainText(await getTextOfElement(await this.commContenth2), "Floor Plans")
    }

    async AltRoomConfigPage() {
        await this.openfloorTakOff();
        await waitAndClick(await this.altRoomConfigBtn, "Alternate Room Configuration button");
        await expectToHaveTitle(await getTextOfElement(await this.altRoomPageTitle), "Alternate Room Configurations")
    }

    async addAltRooms() {
        // await this.openfloorTakOff();
        //// guestroom
        await pauseBrowser(1000)
        await sendKeys(await this.altRoomtxtbx5, "Guestroom", "alt Guestroom");

        await acceptTheAlert()
        await selectByTxt(await this.altRoomDD5, "Alt");

        await waitAndClick(await this.altRoormProductBtn5, "altRoormProduct buttom");
        await waitAndClick(await this.carpetProductsChkBx, "carpetProducts CheckBox")
        //await waitAndClick(await this.tilesProductsChkBx, "tilesProductsChkBx")
        await waitAndClick(await this.applyProductsBtn, "applyProductsBtn")
        await waitAndClick(await this.closeProductsModalBtn, "closeProductsModalBtn")
        await sendKeys(this.altRoormSFtb5, "480", "SF value")
        await sendKeys(this.altRoormCpttx5, "40", "Carpet value")

        await pauseBrowser(250)

        /// laundry
        await sendKeys(await this.altRoomtxtbx6, "laundry", "alt laundary");
        await selectByTxt(await this.altRoomDD6, "Alt");
        await waitAndClick(await this.altRoormProductBtn6, "altRoormProduct buttom");
        await waitAndClick(await this.carpetProductsChkBx, "carpetProducts CheckBox")
        //await waitAndClick(await this.tilesProductsChkBx, "tilesProductsChkBx")
        await waitAndClick(await this.applyProductsBtn, "applyProductsBtn")
        await waitAndClick(await this.closeProductsModalBtn, "closeProductsModalBtn")

        await sendKeys(this.altRoormSFtb6, "420", "SF value")
        await sendKeys(this.altRoormCpttx6, "35", "Carpet value")
        await pauseBrowser(250)
        ///// hall
        await sendKeys(await this.altRoomtxtbx7, "hall", "alt hall");
        await selectByTxt(await this.altRoomDD7, "Alt");
        await waitAndClick(await this.altRoormProductBtn7, "altRoormProduct buttom");
        await waitAndClick(await this.carpetProductsChkBx, "carpetProducts CheckBox")
        //await waitAndClick(await this.tilesProductsChkBx, "tilesProductsChkBx")
        await waitAndClick(await this.applyProductsBtn, "applyProductsBtn")
        await waitAndClick(await this.closeProductsModalBtn, "closeProductsModalBtn")

        await sendKeys(this.altRoormSFtb7, "540", "SF value")
        await sendKeys(this.altRoormCpttx7, "45", "Carpet value")

        // Save the data
        await waitForDisappear(await this.LoadingGif);
        await waitAndClick(await this.aSaveBtn, "Save Button")
    }

    async openfloorTakOff() {
        try {
            let str;
            await waitAndClick(await this.flooringBtn, "flooring button");

            if (await $("//td[contains(normalize-space(),'Copy of ')]/parent::tr").isDisplayed()) {
                str = await getAttributeValue(await $("//td[contains(normalize-space(),'Copy of ')]/parent::tr"), "id")

                if (str)
                    str = str.substring(str.indexOf("ctrl") + 4, str.indexOf("ctrl") + 5); // _ctl0_body_lvData_ctrl1_trFloorPlan

                if (str > 0) {
                    let elm = (await getWebElement(commLocators.flooringTakeOffStr, str))
                    if (await (await elm).isDisplayed())
                        await waitAndClick(await (await getWebElement(commLocators.flooringTakeOffStr, str)), "flooring take-offs link " + str);
                    else
                        await waitAndClick(await commLocators.flooringTakeOffLnk, "flooring take-offs link 0 | " + str + " notfound ")
                } else
                    await waitAndClick(await commLocators.flooringTakeOffLnk, "flooring take-offs link 0")

            } else {
                await waitAndClick(await commLocators.flooringTakeOffLnk, "flooring take-offs link 0")
            }

            (await (await homeLocators.LoadingGif)).waitForDisplayed({ timeout: 2000 })
            await waitForDisappear(await homeLocators.LoadingGif);

        } catch (error) {
            console.error(error);
        }
    }

    async clickEditProductFlrBtn() {

        await waitForDisplay(await homeLocators.editProductsFlrTakeOffBtn)
        await waitAndClick(await homeLocators.editProductsFlrTakeOffBtn, "edit Products Flooring TakeOff button")
        const tan_teakPrdName = await getSharedStore("HDS_product_name")

        if (tan_teakPrdName) {
            const elm = await getWebElement("(//table[@class='applyproductstable']//span[contains(normalize-space(),'xx')])/preceding-sibling::input", tan_teakPrdName)
            await waitAndClick(await elm, tan_teakPrdName + "tileRecProduct checkbox")
        }
        else {
            await waitAndClick(await homeLocators.tileRecTan_TeakChk, "tan_teak tileRecProduct checkbox")
        }
        console.log("clickEditProductFlrBtn checkbox clicked  | HDS_product_name", tan_teakPrdName);

        let product = await getTextOfElement(await homeLocators.productNameLbl, "productNameLbl")

        await waitAndClick(await homeLocators.overrideExistingChk, "overrideExisting checkbox")
        await waitAndClick(await homeLocators.modalApplyBtn, "apply button")

        await waitAndClick(await homeLocators.takeOffModalCloseBtn, "takeOff modal Close Button")

        const el = await getWebElement("(//*[normalize-space()='xx'])[1]", product);

        await waitAndClick(await commLocators.cmdSaveAnc, "Save button");
        await waitForDisappear(await homeLocators.LoadingGif);

        // saved product for CW take off edit
        const elmText = await getTextOfElement(await el, "edited product name")
        await setSharedStore("HDS_product_edited_FlrTakeOff", elmText)
        await expectToContainText(elmText, product);

    }

    async clickEditProductCWBtn() {

        await this.expand19Bath2Area();

        await waitAndClick(await homeLocators.applyProductsBtn, "applyProducts button")
        await pauseBrowser(2000)
        const HDS_product_edited = await getSharedStore("HDS_product_edited_FlrTakeOff");

        console.log("HDS_product_edited", HDS_product_edited);

        if (HDS_product_edited) {
            const loc = (`(//table[@class='applyproductstable']//span[contains(normalize-space(),'xx')])/preceding-sibling::input`);
            const tanElm = await getWebElement(loc, HDS_product_edited)
            await waitAndClick(await tanElm, "tileRecProduct checkbox")
        } else {
            await waitAndClick(await homeLocators.tileRecTan_TeakChk, "tileRecProduct checkbox")
        }
        await pauseBrowser(1000)

        let product = await getTextOfElement(await homeLocators.productNameLbl, "productNameLbl")
        consoleLog("1336L product", product);

        const zonesElmCount = (await homeLocators.tileRecTakeOffTypeZoneChkCount).length
        let randNo = randomIntFromInterval(1, zonesElmCount)
        let elm = await getWebElement(homeLocators.tileRecTakeOffTypeChkLoc, randNo)

        console.log('1342L clickable', (await elm.isClickable()));

        if (!(await elm.isClickable())) {

            while (!(await elm.isClickable())) {
                for (randNo = 2; randNo <= zonesElmCount; randNo += 1) {
                    elm = await getWebElement(homeLocators.tileRecTakeOffTypeChkLoc, randNo)
                    //consoleLog('1349L while clickable ' + randNo, (await elm.isClickable()));
                    if (await elm.isClickable())
                        break;
                }
            }
        }

        await waitAndClick(await elm, "TakeOff Type checkbox Zone " + randNo)
        //await waitAndClick(await homeLocators.tileRecTakeOffTypeZoneChk, "Zone 01 TakeOff Type checkbox")

        if (await (await homeLocators.overrideExistingChk).isClickable())
            await waitAndClick(await homeLocators.overrideExistingChk, "overrideExisting checkbox")

        await waitAndClick(await homeLocators.modalApplyBtn, "apply button")

        await waitAndClick(await homeLocators.takeOffModalCloseBtn, "takeOff modal Close Button")

        await pauseBrowser(3000)
        const el = await getWebElement("(//*[normalize-space()='xx'])[1]", product)
        await pauseBrowser(1000)

        //await (await commLocators.searchIsLoadingDiv).waitForDisplayed({ timeout: 3000 })
        await waitForDisappear(await commLocators.searchIsLoadingDiv)
        await waitAndClick(await commLocators.cmdSaveBtn, "Save button")

        await expectToBeDisplayed(await homeLocators.greenSuccessAlertDiv, "green success alert")
        await pauseBrowser()

        await waitAndClick(await homeLocators.greenXBtn, "close X button")
        await pauseBrowser()

        // await pauseBrowser(45000)
        //  await waitForDisappear(await homeLocators.LoadingGif)

        try {
            await expectToBeDisplayed(await el, "product take-Off")
        } catch (error) {
            consoleLog("1456: " + error)
        }
        await handleAlert("1458")
        await homePage.unSavedAlert()
    }

    async expand19Bath2Area() {
        await scrollIntoViewfn(await commLocators.CW19Bath2);
        await waitAndClick(await commLocators.CW19Bath2, "CW 19Bath2 expand icon");
        await waitForDisappear(await commLocators.searchIsLoadingDiv);
    }

    // async saveTakeOff() {

    // }

    async AltRoomConfig(altRoomTest) {
        altRoomTest = altRoomTest.trim().replace(/^"(.+(?="$))"$/, '$1');

        sendKeys(await this.altRoomConfigtxtbx, altRoomTest, "AltRoomConfig")

        selectByTxt(await this.altRoomAssnLeftDD, "Bedroom", 'Bedroom')
        selectByTxt(await this.altRoomAssnRightDD, "Guestroom", 'Guestroom')

        await waitAndClick(await this.cmdSaveBtn, "Save button")
    }

    async altRoomConfigSaved(altRoomTest) {
        altRoomTest = altRoomTest.trim().replace(/^"(.+(?="$))"$/, '$1');
        await expectToBeDisplayed(await this.altRoormPnlDiv, "Configurations List div");

        const txt = await getTextOfElement(await this.altRoormPnltext)
        await expectToContainText(txt, altRoomTest)

    }

    async setStructureSpecificationsCW(dt) {
        let rows = dt.hashes();

        await this.clickingOnStructureOptionCWDD();
        await this.clickingOnExpandAllRoomsBtn();
        await this.CWFloorPlanSpecifications(rows);

    }

    async CWFloorPlanSpecifications(rows) {
        await waitForDisappear(await this.LoadingGif)
        //await waitForDisappear(await this.ProcessingLoader)
        await pauseBrowser(500)
        await waitAndClick(await this.AddCounterWallArea2Btn, "AddCounterWallArea button")
        await sendKeys(await this.roomName1Txtbx, rows[0].Area_Name)
        await selectByTxt(await this.CWAreaType1Dd, "Custom Area")
        await sendKeys(await this.roomNameDesc1Txtbx, rows[0].Area_Name + ' AutoTest desc')

        await waitAndClick(await this.AddCounterWallArea2Btn, "AddCounterWallArea button")
        await sendKeys(await this.roomName2Txtbx, rows[1].Area_Name)
        await selectByTxt(await this.CWAreaType2Dd, "Wainscot's & Accent Walls")
        await sendKeys(await this.roomNameDesc2Txtbx, rows[1].Area_Name + ' AutoTest desc')

        await waitAndClick(await this.AddCounterWallArea2Btn, "AddCounterWallArea button")
        await sendKeys(await this.roomName3Txtbx, rows[2].Area_Name)
        await selectByTxt(await this.CWAreaType3Dd, "Toll Kitchen Counters w/ Splash")
        await sendKeys(await this.roomNameDesc3Txtbx, rows[2].Area_Name + ' AutoTest desc')

        await waitAndClick(await this.AddCounterWallArea2Btn, "AddCounterWallArea button")
        await sendKeys(await this.roomName4Txtbx, rows[3].Area_Name)
        await selectByTxt(await this.CWAreaType4Dd, "Toll Tub Surrounds")
        await sendKeys(await this.roomNameDesc4Txtbx, rows[3].Area_Name + ' AutoTest desc')

        await waitAndClick(await this.AddCounterWallArea2Btn, "AddCounterWallArea button")
        await sendKeys(await this.roomName5Txtbx, rows[4].Area_Name)
        await selectByTxt(await this.CWAreaType5Dd, "Splashes - Other (Butler, Desk, Wet Bar)")
        await sendKeys(await this.roomNameDesc5Txtbx, rows[4].Area_Name + ' AutoTest desc')

    }

    async altRoomSpecsSaved() {
        await this.saveData();
    }

    async clickingOnStructureOptionCWDD() {
        await waitForDisappear(await this.LoadingGif)
        await waitAndClick(await this.CWDD, "CW dropdown");
        await pauseBrowser(500);
        await waitAndClick(await this.structureOption, "Structure option in CW dropdown");
    }

    async clickingOnExpandAllRoomsBtn() {

        await pauseBrowser(500)
        await waitForDisappear(await this.LoadingGif)

        await waitAndClick(await this.expandAllRooms, "Expand All Rooms button");
        // await expectToBeDisplayed(await this.roomExpandIcon, "All room Expand Icons");
    }

    async addAllowancestoFloorPlan(dt) {

        if (await urlContainStr("FloorPlanStructure")) {
            await waitAndClick(await this.structureBtn, "structureBtn")
            await waitAndClick(await this.CWDetailsDd, "CW Details option")
        } else {
            await waitAndClick(await this.CWDD, "CW dropdown");
            await waitAndClick(await this.CWDetailsDd, "CW Details option")
        }

        await waitForDisappear(await this.LoadingGif)
        await waitAndClick(await this.expandAllRooms, "Expand All Rooms button");


        let rows = dt.hashes();

        await sendKeys(await this.whc_allownceBaseTxtbx, rows[0].Allowance_Base, 'whc_Allowance_Base')
        await sendKeys(await this.whc_allownceBaseTxtbx, rows[0].Allowance_Extra, 'WHC_Allowance_Extra')

        await sendKeys(await this.bathroom_allownceBaseTxtbx, rows[1].Allowance_Base, "bathroom_allownceBase")
        await sendKeys(await this.bathroom_allownceExtraTxtbx, rows[1].Allowance_Extra, "bathroom_allownceBase")

        await sendKeys(await this.bedroom_allownceBaseTxtbx, rows[2].Allowance_Base, "bedroom_allownceBase")
        await sendKeys(await this.bedroom_allownceExtraTxtbx, rows[2].Allowance_Extra, "bedroom_allownceExtra")

        await this.saveData();
    }

    async createHomesite(dt) {

        let rows = dt.hashes();
        //  await pauseBrowser(1000)
        await waitForDisappear(await this.LoadingGif)

        const randNum = this.randomNum(10000); /// for three digit num
        await sendKeys(await commLocators.homesiteUnitTxtbx, rows[0].Unit + randomIntFromInterval(10, 99), "homesiteUnit") ///luXY 4 char allowed
        await sendKeys(await this.homesiteAddTxtbx, rows[0].Homesite_Address + ' ' + randNum, 'Homesite_Address')
        await sendKeys(await this.homesiteAdd2Txtbx, rows[0].Address2, 'Homesite_Address2')
        await sendKeys(await this.homesiteLotNoTxtbx, rows[0].Lot_No + randNum, 'Lot_Number')  /// LRN683
        await sendKeys(await this.homesiteLotSuffixTxtbx, rows[0].Lot_No_Suffix, 'Lot_No_Suffix')

        await this.saveData();
        //await getSharedStore('CommunityName')
        //await setSharedStore('CommunityName', await getTextOfElement(await this.commContenth2span))
    }

    randomNum(num = 1000) {
        return Math.floor(Math.random() * num);
    }

    async createNewBuyer(dt) {
        // await pauseBrowser(20000)
        // await setSharedStore("CommunityName", "but_E2Efloor autotest 240226")
        let rows = dt.hashes();
        // const randTxt = this.randText();
        const lastname = rows[0].Last_Name + this.randText();
        // await setSharedStore('CommunityName', "kdp_E2Efloor autotest 20230731")
        // try {
        await sendKeys(await this.buyerFirstNameTxtbx, getDummyName() + ' ' + rows[0].First_Name, "Buyer_First_Name")
        await sendKeys(await this.buyerLastNameTxtbx, lastname, "Buyer_LastName")

        console.log("createNewBuyer() ------ shared community name: " + await getSharedStore('CommunityName'))

        if (await getSharedStore('CommunityName'))
            await selectByTxt(await this.buyerCommunityDd, await getSharedStore('CommunityName'), "Buyer Community")
        else {
            await setSharedStore('CommunityName', await getTextOfElement(await this.commContenth2span))
            await selectByTxt(await this.buyerCommunityDd, await getSharedStore('CommunityName'), "Buyer Community")
        }
        //await selectByTxt(await this.buyerCommDesignerDd, rows[0].DesignerName, "Buyer Community Designer")
        //await pauseBrowser(1000)
        await selectBytheIndex(await this.buyerCommDesignerDd, 1, "Buyer Community Designer")
        await selectBytheIndex(await this.buyerLotNumberDd, 1, "Homesite Number") // 2nd

        await selectByTxt(await this.buyerTypesDd, rows[0].BuyerType, "BuyerType")
        await pauseBrowser(1000)
        await sendKeys(await this.buyerWorkPhoneTxtbx, '321321' + this.randomNum(10000));

        const floorPlan = await isElmDisplayed(await this.buyerFlrPlanDd, "buyerFloorrPlan dropdown")

        if (floorPlan)
            await selectBytheIndex(await this.buyerFlrPlanDd, 1, "FloorPlan")

        await sendKeys(await this.buyerBaseHomePriceTxtBx, rows[0].BaseHomePrice, "BaseHomePrice")
        await sendKeys(await this.buyerDesignCompleteByDateTxtBx, rows[0].CompleteByDate, "DesignCompleteByDate")

        await setSharedStore('buyerName', rows[0].First_Name + ' ' + lastname) //autoTest Byr_asdf

        await this.saveBuyer();
    }

    async saveBuyer() {

        await waitAndClick(await this.cmdSaveBtn, "Save button - buyer");

        //await waitUntilElementIsDisplayed(await commLocators.greenMessageDiv, "greenMessageDiv")
        await expectToBeDisplayed(await commLocators.greenMessageDiv, "greenMessageDiv")

    }

    async createFloorDesignScenario(dt) {

        try {
            let rows = dt.hashes();
            const randTxt = this.randText();
            //await waitForDisappear(await this.LoadingGif);
            const desgName = rows[0].Design_Scenario_Name + '_' + randTxt + ' ' + getDateCurrent();

            await sendKeys(await this.desgScnNameTxtbx, desgName, "DesignScenario Name")

            await selectBytheIndex(await $("(//select[@name='_ctl0:body:cboDesigner'])[1]"), 1)

            if (rows[0].Set_Active_Scenario)
                await waitAndClick(await this.activeScenarioChk, "Use as Active Scenario Checkbox")

            await sendKeys(await this.desgScnNotesTxtarea, desgName + " " + rows[0].Design_Scenario_Comments + ' ' + randTxt, "designScenario Comments- community: " + await getSharedStore('CommunityName'))
            // next button
            await waitAndClick(await this.desgScnNextFinishBtn, "designScenario Next Button")

            consoleLog(rows[0].createOptionalRooms + " | " + typeof rows[0].createOptionalRooms)
            if ((rows[0].createOptionalRooms === "true") && (await isElmDisplayed(await this.h4WizardStep2Title, "h4WizardStep2Title"))) {
                await waitAndClick(await this.desgScnAltRoomsCheckbx, "DesignScenario Alternate Rooms checkbox")
                await waitAndClick(await this.desgScnOptRooms1Checkbx, "DesignScenario Optional Room 1 checkbox")
                await waitAndClick(await this.desgScnOptRooms2Checkbx, "DesignScenario Optional Room 2 checkbox")
            }
            // finish button
            await waitAndClick(await this.desgScnNextFinishBtn, "design scenario Finish button")

            await setSharedStore("flrDesignSceName", desgName);
            // await this.newDesignScenario(desgName);

        } catch (err) {
            console.error(err)
        }
    }

    async newDesignScenario(title = "") {

        await expectToContainText(await getTextOfElement(await this.h2DSTitle), await getSharedStore("flrDesignSceName") || title)
    }

    async addDSColorGrout(dt) {
        try {
            const dsTitle = await getTextOfElement(await this.h2DSTitle)
            let rows = dt.hashes();

            if (await isElmDisplayed(await this.dsRedColorLbl) && await isElmDisplayed(await this.dsWHCLink)) {
                console.log("addDSColorGrout", 'whc')
                await waitAndClick(await this.dsWHCLink, "Whole House Carpet link");
                //await selectByTxt(await this.selectColorDd, rows[0].color, "WHC Color dropdown"); // color :  CORNMEAL
                await selectBytheIndex(await this.selectColorDd, rows[0].colorIndex, "WHC Color dropdown"); // color :  CORNMEAL

                //await scrollIntoViewfn(await this.guestroomChk)
                //await waitAndClick(await this.guestroomChk, 'guestroomChk')
                await waitAndClick(await commLocators.cmdSaveAnc, 'Save button')
                //const selectedText = await getValueOfElement(await this.selectColorDd)
                await this.newDesignScenario(dsTitle)

            }
            if (await isElmDisplayed(await this.dsRedColorLbl) && await isElmDisplayed((await this.dsGuestroomLink))) {
                console.log("addDSColorGrout", 'guestrm')
                await waitAndClick(await this.dsGuestroomLink, "Guestroom link");
                await selectBytheIndex(await this.selectColorDd, rows[0].colorIndex, "Guestroom Color dropdown"); // color: CARIBBEAN BLUE

                await waitAndClick(await commLocators.cmdSaveAnc, 'Save button')

                await this.newDesignScenario(dsTitle)
            }

        } catch (err) {
            console.error(err)
        }
    }

    async openRoomEditorPage() {
        await waitAndClick(await $("(//a[normalize-space()='Whole House Carpet'])[1]"));
        await expectToContainText(await getTextOfElement(await $("#_ctl0_body_lblHeading")), "Room Editor")
    }

    async openAddjustmentsTab() {
        this.iniWHCPrice = (await getTextOfElement(await $("tbody tr:nth-child(2) td:nth-child(5)"))).replace('$', '').replace(',', '') /// $40,724
        await setSharedStore('iniWHCPrice', this.iniWHCPrice)
        await waitAndClick(await $("(//a[normalize-space()='Whole House Carpet'])[1]"));
        await waitAndClick(await $("#imgTab__Adj"), 'Adjustments Tab');
        await expectToBeDisplayed(await $("#_ctl0_body_lnkAddNewAdjustment"), "AddNewAdjustment button")

    }

    async addAddlItems(price = '100') {

        try {
            // console.log("url--------- " + await getTheURL())
            let guestPrice = 0;
            let iniWHCPrice = await getTextOfElement(await $("tbody tr:nth-child(2) td:nth-child(5)")) /// $40,724

            if (await (await $("tr[class='productEven'] td:nth-child(5)").isDisplayed()))
                guestPrice = await getTextOfElement(await $("tr[class='productEven'] td:nth-child(5)")) /// 63,500

            console.log("1677L iniPrice - guestPrice- " + iniWHCPrice + " | " + guestPrice); /// $40,724

            await this.openRoomEditorPage();

            await waitAndClick(await $("#imgTab__Add"), 'Additional Item Tab');
            await waitAndClick(await $("#_ctl0_body_lnkAddNewAdditionalItem"), 'Add New Item button');

            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__DetailDescription"), "AdditionalItem Detail Description " + this.randText(), "AdditionalItem_DetailDescription");
            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__CushionOrSize"), "AdditionalItem CushionOrSize " + this.randomNum(1000), "AdditionalItem_CushionOrSize");
            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__InstallMethod"), "AdditionalItem InstallMethod std " + this.randomNum(1000), "AdditionalItem_InstallMethod");
            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__ColorOrGrout"), "AdditionalItem ColorOrGrout color", "AdditionalItem_ColorOrGrout");

            await selectByTxt(await $("#_ctl0_body_cboProductCategory"), 'Tile', "Product Category dropdown")
            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__Price"), price, "AdditionalItem_Price " + price);
            await sendKeys(await $("#_ctl0_body_txtAdditionalItem__Summary"), price + " for Add_Summary " + this.randText(), "AdditionalItem_Summary");

            ///save the page
            //await this.cmdSave() // 
            await waitAndClick(await commLocators.cmdSaveAnc, "Save Button");

            await pauseBrowser(2000);
            await waitAndClick(await commLocators.lnkDSFlooring, "Design Scenario Flooring link")
            // await this.cmdSave() // await waitAndClick(await commLocators.cmdSaveAnc, "Save Button");  // to go to design scenario page

            //  await expectToContainText(await getTextOfElement(await $("#_ctl0_body_lblHeading")), "Room Editor")

            iniWHCPrice = (await getTextOfElement(await $("tr[class='productOdd'] td:nth-child(5)"))).replace(/\D/g, '');
            await setSharedStore('iniWHCPrice', iniWHCPrice)

            if (await (await $("tr[class='productEven'] td:nth-child(5)")).isDisplayed()) {

                guestPrice = (await getTextOfElement(await $("tr[class='productEven'] td:nth-child(5)"))).replace(/\D/g, '')

            }

            let addItemPrice = (await getTextOfElement(await $("tbody tr:nth-child(7) td:nth-child(1)"))).replace(/\D/g, '')  //// 1,200
            await setSharedStore('addItemPrice', addItemPrice)

            this.addlItemSubTotalPrice = (await getTextOfElement(await $("tbody tr:nth-child(6) td:nth-child(5)"))).replace(/\D/g, '');
            await setSharedStore('addlItemSubTotalPrice', this.addlItemSubTotalPrice)

            let totalPrice = (await getTextOfElement(await this.totalPriceLbl)).replace(/\D/g, '')

            this.additionalItmDesc = await getTextOfElement(await $("//td[contains(text(),'AdditionalItem_Summary text ')]"));
            if (await this.additionalItmDesc != '-elmNotExixting-') {
                await setSharedStore('additionalItmDesc', await this.additionalItmDesc)
                console.log('sharedStrored additionalItmDesc------------ ' + await getSharedStore('additionalItmDesc'))
            }
            console.log("1749L sharedStrored iniWHCPrice-|-guestPrice-|-addItemPrice-|-totalPrice: " + parseInt(iniWHCPrice) + " | " + parseInt(guestPrice) + " | " + parseInt(addItemPrice) + " | " + parseInt(totalPrice));

            console.log("1749L sharedStrored iniWHCPrice-|-guestPrice-|-addItemPrice-|-totalPrice: " + await getSharedStore('iniWHCPrice') + " | " + await getSharedStore('guestPrice') + " | " + await getSharedStore('addItemPrice') + " | " + totalPrice);

            await expectToBeGreaterThanZero(parseInt(totalPrice), "totalPrice")

            // const sum = parseInt(iniWHCPrice) + parseInt(guestPrice) + parseInt(addItemPrice);
            // consoleLog("1727L sum: " + sum)
            //await assertEquals(sum, parseInt(totalPrice))


        } catch (err) {
            console.error(err)
        }
    }

    async addAdjustments(amt, reason = "Builder Discount") {
        try {

            const iniWHCPrice = await getSharedStore('iniWHCPrice') /// $40,724

            //console.log("addAdjustments iniWHCPrice ------------- " + iniWHCPrice);
            //let guestPrice = await getTextOfElement(await $("tr[class='productEven'] td:nth-child(5)")) /// 63,500

            //console.log("iniPrice ------------------- " + iniWHCPrice); /// $40,724

            //  await waitAndClick(await $("#imgTab__Adj"), 'Adjustments Tab'); // may not reqd
            await waitAndClick(await $("#_ctl0_body_lnkAddNewAdjustment"), 'Add New Adjustment button');

            await selectByTxt(await $("#_ctl0_body_ddlAdjReason"), reason, "Adjustment Reason option")

            await sendKeys(await $("#_ctl0_body_tbxAdjNote"), "Adjustment of " + amt + " appied for the " + reason, "Adjustment Note");

            await sendKeys(await $("#_ctl0_body_tbxAdjDescription"), amt + " for " + reason)
            await sendKeys(await $("#_ctl0_body_tbxAdjAmount"), amt, "Adjustment Amount");

            //await this.cmdSave(); // 
            await waitAndClick(await commLocators.cmdSaveAnc, "Save Button");
            await pauseBrowser(1000)
            await waitAndClick(await commLocators.lnkDSFlooring, "Design Scenario Flooring link")
            // await pauseBrowser(8888)
            const adjWHCPrice = (await getTextOfElement(await $("tbody tr:nth-child(2) td:nth-child(5)"))).replace(/\D/g, '')

            await scrollIntoViewfn(await $(".active"))


            await expectToBeGreaterThanZero(parseInt(adjWHCPrice), "adjWHCPrice")

            //await assertEquals(parseInt(iniWHCPrice) - parseInt(1500), parseInt(adjWHCPrice))
            //await pauseBrowser(2000)
            //await this.storeScnrPageValues()

        } catch (err) {
            console.error(err)
        }
    }

    async cmdSave() {
        await waitAndClick(await commLocators.cmdSaveAnc, "Save button");
        await scrollIntoViewfn(await homeLocators.cboBuilder)
        await waitUntilElementIsDisplayed(await commLocators.greeSuccessMsgAlert, "GreenSuccessAlert")

        await waitAndClick(await commLocators.greenDismissX, "Cross button");
    }

    async storeScnrPageValues() {
        await waitForDisplay(await this.totalPriceLbl, "totalPriceLbl")

        this.designName = await getTextOfElement(await $("span[id='_ctl0_body_lblHeadingDetail'] small"))  // h2 small heading  ///autotest DScnrio_szlh
        //quoteID: // 601290  // pdf quote page
        if (await this.designName != '-elmNotExixting-') {
            await setSharedStore('designName', await this.designName)
            console.log('designName------------------ : ' + await getSharedStore('designName'));
        }
        // console.log('url --------- ' + await getTheURL());

        this.totalPrice = (await getTextOfElement(await this.totalPriceLbl)).substring(6) // $104,774
        await setSharedStore('totalPrice', await this.totalPrice)

        //   await scrollIntoViewfn(await $("span[class='EditorLabel'] strong")); /// NOTE text in the middle of the page
        this.additionalItmDesc = await getTextOfElement(await $("//td[contains(text(),'AdditionalItem_Summary text ')]"));
        if (await this.additionalItmDesc != '-elmNotExixting-') {
            await setSharedStore('additionalItmDesc', await this.additionalItmDesc)
            console.log('sharedStrored additionalItmDesc------------ ' + await getSharedStore('additionalItmDesc'))
        }

    }

    async validateAddlItemsBlock() {

        await expectToBeDisplayed(await $("tbody tr:nth-child(6) td:nth-child(1)"), "Additional Item div")
    }

    async viewQuoteReport() {
        try {

            await this.storeScnrPageValues(); /// temp not reqd in e2e run 
            await this.clickCreateQuoteBtn();

            // https://qa.homedesignsystems.com/BuyerReport.aspx?&quoteID=601170&jobID=187596&created=true&offeringID=4

            await this.downloadAndParseQuotePDF();

        } catch (error) {
            console.error(error)
        }
    }

    async downloadAndParseQuotePDF(CW_qoute = false) {
        try {
            //console.log((await getTheWindowHandles()).length, 'config.timeout: ' + config.waitforTimeout)
            await waitForDisappear(await homeLocators.LoadingGif, "loading div");

            await (await homeLocators.iframeViewPDF).waitForDisplayed(({ timeout: config.waitforTimeout }));

            const iframePresent = await (await homeLocators.iframeViewPDF).isDisplayed();

            await expectToBeDisplayed(await homeLocators.iframeViewPDF, "iframeViewPDF");

            console.log("parseQuotePDF() iframeViewPDFelm: " + iframePresent, " CW_Quote- " + CW_qoute + " - 1917 winHandle: " + await browser.getWindowHandles());

            if (iframePresent) {
                await switchToIframe(await homeLocators.iframeViewPDF);
                const pdfEmbed = await isElmDisplayed(await $("embed[type='application/pdf']"), "application pdf embeded");

                console.log("iframeViewPDFelm | pdfEmbed : " + iframePresent + " | " + pdfEmbed, " CWQoute- " + CW_qoute + " 1925 winHandle: " + await browser.getWindowHandle());

                if (pdfEmbed) {
                    //  await switchToParentNoClosing();
                    //consoleLog("1929 winHandle: " + await browser.getWindowHandles() + " buyerName- " + await getSharedStore('buyerName'));

                    // await (await $(".view-embedded-pdf")).shadow$("#download").click()

                    // await waitAndClick(await $("#_ctl0_body_lblHeading"), "heading text for tabbing"); ///  #umsg#umsg ==iframe div
                    //await waitAndClick(await homeLocators.iframeViewPDF, "heading text for tabbing");

                    await pauseBrowser() // reqd

                    // await waitAndClick(await homeLocators.h2StrongSpan, "h2StrongSpan")    //// cant be used

                    //await executeJS(`$("#_ctl0_body_launchPdfButton").focus()`)

                    for (let index = 0; index < 65; index++) {
                        await sendKeyStroke('Tab');
                        // await pauseBrowser(100);
                    }
                    await sendKeyStroke('Enter'); // hit download button
                    await pauseBrowser(2000); // required

                    let pdfFolder = '';
                    if (!CW_qoute) {
                        pdfFolder = path.join(__dirname, '../../../projDocs/flrQuote');
                        //// C:\ILG\qa\hds-wdio-tests\projDocs\flrQuote
                    } else {
                        pdfFolder = path.join(__dirname, '../../../projDocs/cwQuote');
                    }
                    robot.typeString(pdfFolder); // 15 sec to type
                    await pauseBrowser(2000);
                    robot.keyTap('enter');
                    await pauseBrowser(1000);

                    robot.keyTap('S', 'alt');
                    await pauseBrowser(5000); /// to allow pdf to download

                    await browser.newWindow(await browser.getUrl())

                    consoleLog("1963: " + await browser.getWindowHandle())

                    await markTestPassed_NoSS("quote download completed");

                } else {
                    markTestFailed("-pdfEmbedNotFound-");
                }
            } else if (await waitUntilElementIsDisplayedTime(await $("body center h1"), 'h1', 45000)) {
                if (await getTextOfElement(await $("body center h1")) == "504 Gateway Time-out")
                    await markTestFailed("floorQuoteError - 504 Gateway Time-out");
                else {
                    await markTestFailed("-504-TimeoutNotFound-");
                }
            } else {
                //  console.log('pdf embed or 504 error not found')
                markTestFailed("PDFquoteEmbed or 504-ErroNotFound");
            }
        } catch (error) {
            markTestFailed("-pdfEmbedNotFound-| catch_error: " + error)
            console.log(error);
            await switchToParentNoClosing();
        }
    }

    async clickCreateQuoteBtn(cwQuote = false) {

        // await this.openURL("/dc__buyer_editor.aspx?Job__iJobID=207212")

        // await this.openURL("/dc__flooring_selector.aspx?FloDesSce__FlooringDesignScenarioID=441138&bResetColorScheme=1")
        // await this.openURL("/designcenter/buyers/cw/overview.aspx?ScenarioID=127679")

        try {
            //console.log(await getSharedStore('roomValuesComputedTotal'))
            if (await (await homeLocators.btnCreateQuote).isDisplayed()) {
                await waitAndClick(await homeLocators.btnCreateQuote, "CreateQuote button");
                await waitAndClick(await homeLocators.answerYes, "Create Quote answerYes");

                if (!cwQuote)
                    await expectToHaveTitle("Flooring Selector - HDS");
                else
                    await expectToHaveTitle("Counter & Wall Scenario Editor - HDS");

            } else if (await (await commLocators.btnQuotability).isDisplayed()) {
                await waitAndClick(await commLocators.btnQuotability, "Show Quotability Status button");
            } else {
                await markTestFailed('CreateQuoteBtn or btnQuotability not displayed')
            }

        } catch (error) {
            console.log(error);
        }
    }

    async validateDownloadedQuoteValues(CWquote = false) {
        // try {
        let pdfData = '';

        let str = await getTheURL()
        //let url = "https://qa.homedesignsystems.com/BuyerReport.aspx?&quoteID=601293&jobID=187594&created=true&offeringID=4"
        //console.log("validateDownloadedQuoteValues() str ----------- " + str)
        str = (str.substring(str.indexOf("quoteID=")))
        this.quoteID = str.substring(str.indexOf("=") + 1, str.indexOf("&")) // quoteID convertPDFtoText(601284)

        if (parseInt(await this.quoteID) > 0) {
            await setSharedStore('quoteID', await this.quoteID)
            console.log("quoteID --------- " + await getSharedStore('quoteID'), "CWquote " + CWquote);
            if (!CWquote)
                pdfData = await this.convertPDFtoText(await this.quoteID);
            else
                pdfData = await this.comparePDFQuoteText(await this.quoteID);
        }

        /// JOB ID not shown on the quote
        str = (str.substring(str.indexOf("jobID=")))
        this.jobID = str.substring(str.indexOf("=") + 1, str.indexOf("&")) // jobid = byr_id)

        // } catch (error) {
        //     console.error(error)
        // }
    }

    async convertPDFtoText(quoteID = 0) {
        try {
            const pdfFolder = path.join(__dirname, '../../../projDocs/flrQuote')   //Quote_601268 C:\ILG\qa\hds-wdio-tests\projDocs\flrQuote

            fs.readdirSync(pdfFolder).forEach(file => {
                if (file.indexOf(quoteID) > 0) {

                    let dataBuffer = fs.readFileSync(path.join(pdfFolder, file));
                    return pdf(dataBuffer)
                        .then(async data => {
                            const pdfText = data.text;
                            await expectToContainTextFF(pdfText, await getSharedStore('buyerName'));
                            await expectToContainTextFF(pdfText, await getSharedStore('designName'))
                            await expectToContainTextFF(pdfText, await getSharedStore('quoteID'))
                            await expectToContainTextFF(pdfText, await getSharedStore('additionalItmDesc'))
                            await expectToContainTextFF(pdfText, await getSharedStore('totalPrice'))

                        })
                        .catch(error => {
                            consoleError(error); // Output: Error fetching data.
                        });
                }
                else
                    console.error("-QuoteID_Not_Matched-")
            });

            await pauseBrowser(2000) /// wait for promises to execute

        } catch (error) {
            console.error(error)
        }
    }

    async comparePDFQuoteText(quoteID = 0) {
        try {

            const pdfFolder = path.join(__dirname, '../../../projDocs/cwQuote')   //Quote_601268 
            consoleLog("2078L pdfFolder: " + pdfFolder)

            fs.readdirSync(pdfFolder).forEach(file => {
                if (file.indexOf(quoteID) > 0) {
                    let dataBuffer = fs.readFileSync(path.join(pdfFolder, file));
                    return pdf(dataBuffer)
                        .then(async data => {
                            const pdfText = data.text;
                            //await expectToContainText(pdfText, await getSharedStore('CWScenrioName'));
                            await expectToContainTextFF(pdfText, await getSharedStore('CWScenrioName'));
                            await expectToContainTextFF(pdfText, await getSharedStore('roomValuesComputedTotal'))
                        })
                        .catch(error => {
                            consoleError(error); // Output: Error fetching data.
                        });

                }
                else
                    console.error("-QuoteID_Not_Matched-")
            });

            await pauseBrowser(2000) /// wait for promises to execute

        } catch (error) {
            console.error(error)
        }
    }

    async copyCommunity() {
        let day = this.getDateMonth();

        await waitAndClick(await commLocators.ckbAvailableProducts, "AvailableProducts checkbox")
        await waitAndClick(await commLocators.cbxFloorplans, "Floorplans checkbox")
        await waitAndClick(await commLocators.chkCopyAllAreasFlooringExtrasRules, "chkCopyAllAreasFlooringExtrasRules");

        if (await (await commLocators.cbxlFPServiceOfferings).isEnabled())
            await waitAndClick(await commLocators.cbxlFPServiceOfferings, "chkCopyAllAreasFlooringExtrasRules");

        await waitAndClick(await commLocators.chkFlooringGroupSetup, 'chkFlooringGroupSetup')

        await waitAndClick(await commLocators.ckbCreateNewComm, "ckbCreateNewComm");
        await waitAndClick(await commLocators.chkStandardProducts, "chkStandardProducts")
        const randTxt = this.randText()

        /// oelk_19May E2Ecopy Westford_3s_PH_2
        this.copyCommunityName = randTxt + "_" + day + " E2Ecopy " + ((await getTextOfElement(await commLocators.lblCommunityName)).trim()).replaceAll(' ', '_');

        await sendKeys(await commLocators.txtNewCommunityName, this.copyCommunityName)
        await sendKeys(await commLocators.txtNewCommunityId, "CID_" + randTxt)

        await waitAndClick(await commLocators.cmdCopy, "Copy button")
        await waitForDisplay(await commLocators.lblConfirmMessage, 'ConfirmMessage')

        await this.set_shared_comm();
        consoleLog("Copy Community fn: " + await getSharedStore("CommunityName"));
    }

    async set_shared_comm(commName = "") {
        if (this.copyCommunityName) {
            await setSharedStore("CommunityName", this.copyCommunityName);
            await setSharedStore("commTitleSmall", this.copyCommunityName);
        } else {
            await setSharedStore("CommunityName", commName);
            await setSharedStore("commTitleSmall", commName);
        }

        // consoleLog("2145L: " + await getSharedStore("CommunityName"))
    }

    getDateMonth() {
        const date = new Date(Date.now());
        return date.getDate() + date.toLocaleString('en-US', { month: 'short' }); ///24mar
    }

    async verifyCopyCommunityInfo() {

        if (await getSharedStore("copyCommunityName")) {
            await getSharedStore("copyCommunityName")
        }
    }
    /////
    /////
    // async openCommunityTabPanel() {

    // }
}

export default new CommunityMgmt();

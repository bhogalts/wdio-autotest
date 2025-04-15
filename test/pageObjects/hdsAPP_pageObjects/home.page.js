import { config } from "../../../wdio.conf.ts";
import {
  isElmDisplayed,
  waitForDisappear,
  clearTextBox,
  switchToParentWindow,
  closePageWindow,
  expectToBeDisabled,
  assertEquals,
  switchToNextWindowArray,
  expectToHaveUrlContaining,
  expectToBeDisplayed,
  expectNotToBeDisplayed,
  expectToBePresent,
  expectToHaveTitle,
  getTextOfElement,
  pauseBrowser,
  sendKeys,
  sendTab,
  waitAndClick,
  waitForDisplay,
  waitUntilElementIsDisplayed,
  waitUntilElementIsEnabled,
  selectByTxt,
  scrollIntoViewfn,
  assertTextPresentOnElement,
  acceptTheAlert,
  sendKeyStroke,
  isAlertPresent,
  closePageWindowUrl,
  waitExtraAndClick,
  expectToContainText,
  getTheURL,
  setSharedStore,
  expectToBeEqual,
  elmIsChecked,
  isElmExisting,
  getValueOfElement,
  expectToBeTrue,
  expectToContainTextFF,
  isElmSelected,
  waitExtraForDisplay,
  markTestFailed,
  randomText,
  markTestPassed,
  urlContainStr,
  dismissTheAlert,
  getWebElement,
  randomIntFromInterval,
  switchToNewWindow,
  selectBytheIndex,
  randomNum,
  expectToBeEmpty,
  sendKeysSetValue,
  getSharedStore,
  consoleLog,
  markAPITestFailed,
  getDateMonth,
  getDateCurrent,
  expectToBeFalse,
  expectToBeNotEmpty,
  getIdsfromQueryParams,
  expectToHaveNonZero,
  expectToNotBeEqual,
  markAPITestPassed,
  skiptheStep,
  getTheWindowHandles,
  closeBrowser,
  doubleClickOnElement,
  consoleError,
  handleAlert,
  expectToBeGreaterThanZero

} from "../../helpers/customCommands.js";

import commLocator from "../../locators/community.locators.js";
import homeLocators from "../../locators/home.locators.js";
import BasePage from "./base.page.js";
import allureReporter from "@wdio/allure-reporter";
import assert from "assert";
import data from "../../utility/appData.js";

const CATALOG_DATA_FILE_NAME = "catalog";
const EXTRA_WAIT_FOR_TIMEOUT = config.waitforTimeout;

class HomePage extends BasePage {

  get productList() {
    return $("=Products List");
  }
  get signOutOfHDS() {
    return $("=Sign Out");
  }
  get detailsTab() {
    return $("#tabdetails");
  }
  get productTypeDD() {
    return $$(
      '//div/strong[contains(text(),"Flooring Product Type:")]/../following-sibling::div[1]/select'
    );
  }
  get productTypeDD1() {
    return $(
      "#TempID_1 > div.row.product-tab-details-upper > div:nth-child(1) > div:nth-child(1) > div.col-md-6 > select"
    );
  }
  get makeUnsitedbtn() {
    return $("=Make Unsuited");
  }
  get floorGroupDD1() {
    return $(
      "#TempID_1 > div.row.product-tab-details-upper > div:nth-child(1) > div:nth-child(11) > div.col-md-9 > select"
    );
  }
  get floorGroupDD() {
    return $$(
      '//div/strong[contains(text(),"Floor Group:")]/../following-sibling::div[1]/select'
    );
  }
  get floorGroupDDval() {
    return $("//tbody/tr[1]/td[7]/select/option[10]");
  }
  get miscMaterialtxt() {
    return $('//*[@id="TempID_1"]/div[3]/div[1]/div[5]/div[2]/div[1]/input[1]');
  }
  get miscMaterialtxt2() {
    return $('//*[@id="TempID_1"]/div[3]/div[1]/div[5]/div[2]/div[1]/input[2]');
  }
  get redAlert() {
    return $('//strong[text()="YOU HAVE UNSAVED CHANGES!"]');
  }
  get saveChanges() {
    return $("#koSave");
  }
  get saveConfirmation() {
    return $('//span[text()="Products Have Been Saved."]');
  }
  get groupChangedMessage() {
    return $(
      '//*[@id="top-nav"]/div[2]/span[text()="The changes that you made caused the total cost to not align with the current Group selected, please confirm the assigned Group."]'
    );
  }
  get productGroupPriceAlert() {
    return $(
      '//div[text()="Total Cost does not align with the currently selected Group."]'
    );
  }
  get homeDashboardText() {
    return $('//span[text()="Dashboard"]');
  }
  get buyersListPage() {
    return $('//a[text()="Buyers"]');
  }
  get managerUsers() {
    return $("//a[text()='Manage Users']");
  }
  get areaTypes() {
    return $("//a[text()='Area Types']");
  }
  get edgeTypes() {
    return $("//a[text()='Edge Types']");
  }
  get logoManagement() {
    return $("//a[text()='Logo Management']");
  }
  get optionFilterRule() {
    return $("//a[text()='Option Filter Rules']");
  }
  get newEdgeTypeButton() {
    return $('//*[@class="btn btn-success btn-xs"]');
  }
  get EdgeTypesEditButton() {
    return $('//*[@class="btn btn-info btn-xs"]');
  }
  get SubscriberSearchGoButton() {
    return $('//*[@id="editSubscribersModal"]/div/div/div[2]/div[2]/div[3]/div[2]/span/a');
  }
  get EdgeTypeSubscribersButton() {
    return $("(//a[@title='Subscribers List'])[1]");
  } //{return $("//*[@title='Subscribers List']")}
  get SubscribersSearchBox() {
    return $("//*[@id='SearchSubscriberText']");
  }
  get SubscribersBuilderSearchBox() {
    return $("//input[@id='SearchBuilderText']");
  }
  get SubscribersBuilderGoButton() {
    return $("//body[1]/form[1]/div[3]/div[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[2]/div[2]/div[2]/span[1]/a[1]");
  }
  get newButton() {
    return $("//a[@title='New']");
  }
  get newBuilderListButton() {
    return $("//a[@class='btn btn-success btn-xs']");
  }
  get costTab() {
    return $("//*[@id='tabcost']");
  }
  get summaryTab() {
    return $("//*[@id='tabsummary']");
  }
  get productDetailsTab() {
    return $("//*[@id='tabdetails']");
  }
  get newLogoButton() {
    return $("//*[@title='New Logo']");
  }
  get editLogoButton() {
    return $("//*[@title='Edit']");
  }
  get editBuildersButton() {
    return $("//*[@title='Edit Builders']");
  }
  get deleteLogoButton() {
    return $("(//a[@title='Delete'][normalize-space()='Delete'])[1]");
  }

  get addDefaultArea() {
    return $("//h4[@class='modal-title']");
  }
  get newLogoModaldiv() {
    return $("//div[@id='newLogoModal']//div");
  }
  get editLogoModaldiv() {
    return $("//div[@data-bind='foreach: logoarray']");
  }
  get isProcessingdiv() {
    return $('//div[@data-bind="visible: IsProcessing()"]');
  }
  get isProcessing9div() {
    return $('(//div[@data-bind="visible: IsProcessing()"])[9]');
  }
  get isProcessingSpanxx() {
    return ("(//span[@data-bind='visible: IsProcessing()'])[xx]");
  }

  get isProcessingSpanCnt() {
    return $$("(//span[@data-bind='visible: IsProcessing()'])");
  }

  get loadingTakeOffs() {
    return $("(//span[contains(text(),'Loading Take offs...')])[1]");
  }

  get editAssignedBuildersModaldiv() {
    return $("//div[@id='editBuildersModal']//div[@class='modal-content']");
  }

  get searchedSubscriber() {
    return $("//span[contains(text(),'Taylor Morrison - CA - Sacramento')]");
  }
  get addNewLogo() {
    return $("//h4[contains(text(),'New Logo')]");
  }
  get newEdgeModal() {
    return $("//button[normalize-space()='New Edge Type']");
  }
  get EdgeTypesEditModal() {
    return $("(//a[@title='Edit'][normalize-space()='Edit'])[2]");
  } //   //*[text='Edit Edge Type']
  get EdgeTypeSubscribersModal() {
    return $("//div[@id='editSubscribersModal']//div");
  }
  get EdgeTypeSubscribersTbl() {
    return $("tbody[data-bind='foreach: subscriberlist']");
  }
  get subscribersSearchResult() {
    return $(
      '//*[@id="editSubscribersModal"]/div/div/div[2]/div[3]/table/tbody/tr[8]/td[2]'
    );
  }

  get editButton() {
    return $('(//a[@title="Edit"])[1]');
  }
  get editDefaultArea() {
    return $("//h4[text()='Edit Default Area']");
  }
  get disableButton() {
    return $('//a[@title="Disable"]');
  }
  get disableButton2() {
    return $("//button[text()=' Disable']");
  }
  get patternImg() {
    return $("//img[@id='originalPatternImage']");
  }

  get disableDefaultArea() {
    return $("//h4[text()='Disable Default Area']");
  }
  get deleteButton() {
    return $('//a[@title="Delete"]');
  }
  get deleteDefaultArea() {
    return $("//h4[text()='Delete Area Type']");
  }
  get assignTakeOffs() {
    return $("//a[text()='Assign Take Offs']");
  }
  get deleteModalAT() {
    return $("//h4[text()= 'Delete Take Off']");
  }
  get missingQuantitiesReport() {
    return $("//a[text()='Missing Quantities Report']");
  }
  get editTakeOff() {
    return $("//h4[text()='Edit Take Off']");
  }
  get greyFadeinDiv() {
    return $("div[role='dialog']");  /// grey div
  }
  get LoadingGif() {
    return $("div[class='modal-header'] h3");
  }
  get fieldLoading() {
    return $("(//span[contains(@data-bind,'visible: ProductFlooringTypeListLoading()')])[3]")
  }
  get loadingPopup() {
    return $("//h3[normalize-space()='Loading']");   /// 
  }
  get redLoading() {
    return $("#loading");
  }
  get disableTakeOff() {
    return $("//h4[text()='Disable Take Off']");
  }
  get addTakeOffButton() {
    return $('//a[text()=" Add Take Off"]');
  }
  get addNewTakeOffButton() {
    return $('//a[text()=" Add New Take Off"]');
  }
  get addTakeOffPopUp() {
    return $('//h4[text()="Add Take Off"]');
  }
  get patterns() {
    return $("//a[text()='Patterns']");
  }
  get newPattern() {
    return $("//button[text()=' New Pattern']");
  }
  get hideShowEditPattern() {
    return $("//div[@id='editPatternModal']//a[1]");
  }
  get hideShowCopyPattern() {
    return $("//div[@id='copyPatternModal']//a[1]");
  }
  get hideShowDisableaPattern() {
    return $("//div[@id='disablePatternModal']//a[1]");
  }

  get hideCopyImagediv() {
    return $("//div[@id='copyPatternModal']//img[@title='Fireplace Face Frame']");
  }

  get hideCopyImage() {
    return $("//div[@class='modal in']//img")
    //return $("(//div[@class='well well-sm no-bottom-margin'])[10]/img");
  }
  get hideEditImage() {
    return $("//img[@id='originalPatternImage']");
  }
  get hideDisableImage() {
    return $("//div[@id='disablePatternModal']//img");
  }
  get hideEditImagediv() {
    return $("//div[@id='editPatternModal']//div[@class='modal-body']/div[1]");
  }
  get hideDisableImagediv() {
    return $(
      "//div[@id='disablePatternModal']//div[@class='modal-body']//div[2]"
    );
  }
  get closeEditPatModalBtn() {
    return $("div[id='editPatternModal'] a[class='btn']");
  }
  get closeDisableModalBtn() {
    return $("div[id='disablePatternModal'] a[class='btn']");
  }
  get closeBuyersUpdateCostsModalBtn() {
    return $("(//button[@class='btn btn-default pull-left'])[1]");
  }

  get closeProModalBtn() {
    return $("(//*[@class='btn btn-default pull-left'])[1]");
  }
  get closeLayoutModalBtn() {
    return $("(//button[normalize-space()='Close'])[2]");
  }

  get floorImage() {
    return $("//img[@class='output-image']");
  }

  get cancelCopyModalBtn() {
    return $("div[id='copyPatternModal'] a[class='btn']");
    //return $("div[class='modal-dialog modal-lg'] a[class='btn']");
  }
  get editPatternModaldiv() {
    return $("#editPatternModal");
  }
  get copyPatternModal() {
    return $("#copyPatternModal");
  }
  get disablePatternModal() {
    return $("#disablePatternModal");
  }

  get nextPageButton() {
    return $("(//a[contains(text(),'Next Page')])[1]");
  }
  get prevPageButton() {
    return $("(//a[contains(text(),'Prev Page')])[1]");
  }
  get pageCountLabel() {
    return $("//tbody/tr[1]/td[2]/a[1]");
  }

  get patternUpdateImg() {
    return $("//img[@id='originalPatternImage']");
  }
  get fileUploadTxtBox() {
    return $("//input[@id='fileEditUpload']");
  }
  get disablePatternModal() {
    return $("//h4[text()= 'Disable Pattern']");
  }
  get addPatternPopUp() {
    return $("//h4[text()='Add Pattern']");
  }
  get taggingProductCategories() {
    return $("//a[text()='Tagging Product Categories']");
  }
  get buyerTypes() {
    return $("//a[text()='Buyer Types']");
  }
  get openButton() {
    return $("(//button[@title='Open'][normalize-space()='Open'])[1]");
  }

  get openButtonBCW() {
    return $("//a[@class='btn btn-info btn-xs']");
  }

  get openButton_DS() {
    return $("(//a[@class='btn btn-info btn-xs'][normalize-space()='Open'])[1]");
  }

  get openProdBtn() {
    return $("(//a[normalize-space()='Open'])[1]");
  }

  get openButton3() {
    /// returns loc string not web element
    return "(//td[text()='Westford 3s PH 2'])[1]/preceding-sibling::td/a";
  }
  // (//td[text()='Westford 3s PH 2'])[1]/preceding-sibling::td/a
  get newFlooringButton() {
    return $('//a[@class="btn btn-success btn-xs"]');
  }
  get openViewButton() {
    return $("//a[@id='popoverFlooringLaborRate']");
  }
  get newButton() {
    return $('//a[@class="btn btn-success btn-xs"]');
  }
  get newButton2() {
    return $("(//a[normalize-space()='New'])[1]");
  }

  get categoryServiceOffering() {
    return $("//a[text()='Category Service Offering']");
  }
  get subscriberSettings() {
    return $("//a[text()='Subscriber Settings']");
  }
  get companySetupPage() {
    return $("//th[text()='Company Information:']");
  }
  get globalSettingsPage() {
    return $("//*[text()='Global Settings']");
  }
  get globalSettingsPage2() {
    return $("//*[text()='Global Settings']");
  }
  get erpSettingsPage() {
    return $("//*[text()='ERP']");
  }
  get erpEditNew() {
    return $("//*[@id='lnkHDSBranchEdit']");
  }
  get erpModalSearchbttn() {
    return $("//*[@class='glyphicon glyphicon-search']");
  }
  get erpModalSearchtable() {
    return $("(//tbody)[21]");
  }
  get erpModalCloselink() {
    return $("a[class='btn']");
  }
  get validateERPModalSearch() {
    return $(
      "//*['/html[1]/body[1]/form[1]/div[3]/div[1]/div[2]/div[4]/div[1]/div[1]/div[2]/table[1]/tbody']"
    );
  }
  get ErpImportMessageModal() {
    return $("//*[text()='Available Branches']");
  }
  get flrgInstallWasteFactor() {
    return $("//span[@id='toggleFLInstallMethodWaste']");
  }
  get cwInstallWasteFactor() {
    return $("//span[@id='toggleCWInstallMethodWaste']");
  }
  get globalSettingsPage3() {
    return $("//*[@id='toggleFLInstallMethodWaste']");
  }
  get reportSetUpPage() {
    return $("//th[text()='Report Setup - Default Disclosure Statements:']");
  }
  get featuresPage() {
    return $("//th[text()='Extras']");
  }
  get erpPage() {
    return $("//th[text()='Integration']");
  }
  get patternAvailability() {
    return $("//a[text()='Pattern Availability']");
  }
  get flooringGroups() {
    return $("//a[text()='Flooring Groups']");
  }
  get viewButton() {
    //return $("(//a[@title='Click to view this quote'][normalize-space()='View'])[1]");
    return $("(//a[normalize-space()='View'])[1]")
  }
  get diagramColors() {
    return $("//a[text()='Diagram Colors']");
  }
  get aboutLink() {
    return $("//a[text()='About']");
  }
  get DECounterWall() {
    return $("//a[@href='/Administration/SubscriberDesignExtras.aspx']");
  }
  get DEFlooring() {
    return $("//a[@href='/Administration/FlooringDesignExtras.aspx']");
  }
  get openButton2() {
    return $("//a[text()='Open']");
  }
  get DEeditorPanel() {
    return $("#PageLabel");
  }
  get DEeditorPanel2() {
    return $("//span[text()='Edit Counter & Wall Design Extra']");
  }
  get NewDesignExtra() {
    return $("//a[@id='NewDesignExtra']");
  }
  get cancelButton() {
    return $("//button[contains(text(), 'Cancel')]");
  }
  get taggingInstallMethods() {
    return $("//a[text()='Tagging Install Methods']");
  }
  get auditReports() {
    return $("//a[text()='Audit Reports']");
  }
  get completeQuotesBuyers() {
    return $("//a[text()='Complete Quotes/Buyers']");
  }
  get GobuttonOnCompleteQuotePage() {
    return $("//button[@id='search-button']");
  }
  get CompleteQuoteDisplayed() {
    return $("//*[@id='searchResults']/div[2]/table[1]/tbody/tr[2]");
  }
  get setCutoffDate() {
    return $("//a[text()='Set Cut-off Date']");
  }
  get commissionForms() {
    return $("//a[text()='Commission Forms']");
  }
  get catalogs() {
    return $("//a[text()='Catalogs']");
  }
  get editButton2() {
    return $('//a[text()=" Edit"]');
  }
  get editBtn3() {
    return $('//button[text()=" Edit"]');
  }
  get editBtn4() {
    return $('//a[text()="Edit"]');
  }
  get editpatternModal() {
    return $("//h4[text()= 'Edit Pattern']");
  }
  get excludedOffering() {
    return $("#filtersLabel");
  }
  get showProducts() {
    return $("//a[text()=' Show Products']");
  }
  get catalogDD() {
    return $("//select[@id='_ctl0_body_ddlCatalogNames']");
  }
  get productsList() {
    return $("//a[text()='Products List']");
  }
  get importButton() {
    return $("//a[text()=' Import']");
  }
  get catalogImportPage() {
    return $("#_ctl0_body_lblHeading");
  }
  get summaryDataTable() {
    return $("//*[@id='summarytable']/tbody");
  }
  get costDataTable() {
    return $("//*[@id='costtable']/tbody");
  }

  get detailsDataTable() {
    return $("//*[@id='TempID_1']");
  }
  // get detailsTabInProductInfo() {
  //   return $("//a[text()='Details']");
  // }
  // get openCommunitiesInDetailsTab() {
  //   //return $("//a[text()='Open Communities']");
  //   return $("//div[@id='TempID_1']//a[@title='Open Communities'][normalize-space()='Open Communities']");
  // }
  // get anyOpenBuyerScenariosInDetailsTab() {
  //   return $("//div[@id='TempID_1']//a[@title='Any Open Buyer Scenarios'][normalize-space()='Any Open Buyer Scenarios']")
  //   //return $("//a[text()='Any Open Buyer Scenarios']");
  // }
  // get openBuyerActiveScenariosInDetailsTab() {
  //   //return $("//a[text()='Open Buyer Active Scenarios']");
  //   return $("//div[@id='TempID_1']//a[@title='Open Buyer Active Scenarios'][normalize-space()='Open Buyer Active Scenarios']");
  // }

  get globalHDSCatalogSearch() {
    return $("//a[text()='Global HDS Catalog Search']");
  }
  get styleNumberTextBox() {
    return $("//input[@id='txtStyleNumber']");
  }
  get globalSearchButton() {
    return $("//a[@id='globalSearchButton']");
  }
  get styleNumberColumnInTable() {
    return $("//tbody/tr[1]/td[2]/span[1]");
  }
  get styleTypeTextBox() {
    return $("//input[@id='txtStyleType']");
  }
  get commercialLevelCutLoop() {
    return $("//span[text()='COMMERCIAL LEVEL CUT LOOP']");
  }
  get styleNameTextBox() {
    return $("//input[@id='txtStyleName']");
  }
  get styleNameCoumnInTable() {
    return $("//tbody/tr[2]/td[1]/span[1]");
  }
  get vendorTextBox() {
    return $("//input[@id='txtVendor']");
  }
  get arizonaTileLLC() {
    return $("//span[text()='ARIZONA TILE LLC (11067)']");
  }
  get ILGNumber() {
    return $("//input[@id='txtILGNumber']");
  }
  get ILGNumberColumnInTable() {
    return $("//tbody/tr[1]/td[8]/span");
  }
  get productCategory() {
    return $("//input[@id='txtProductCategory']");
  }
  get hardwood() {
    return $("//span[text()='Hardwood']");
  }
  get colorNameTextBox() {
    return $("//input[@id='txtColorName']");
  }
  get colorColumnInTable() {
    return $("//tbody/tr[1]/td[6]");
  }
  get productTypes() {
    return $("//a[text()='Product Types']");
  }
  get productReports() {
    return $("//a[text()='Product Reports']");
  }
  get installMethods() {
    return $("//a[text()='Install Methods']");
  }
  get importExportButton() {
    return $("//li[@id='grpIE']");
  }
  get importFromXLS() {
    return $("//a[contains(text(),'Import from xls')]");
  }
  get exportToXLS() {
    return $("//li[@id='liIEexport']");
  }
  get IMCounterAndWall() {
    return $("//a[@href='/ProductManagement/CWInstallMethodGroups.aspx']");
  }
  get IMFlooring() {
    return $(
      "//a[@href='/ProductManagement/FlooringInstallMethodGroups.aspx']"
    );
  }
  get editButton2() {
    return $('//a[text()=" Edit"]');
  }
  get updateButton() {
    return $("//a[text()=' Update']");
  }
  get verifyViewHistoryButton() {
    return $("//h3");
  }
  get verifyImportExportModal() {
    return $("//h4[contains(text(),'Import Install Methods')]");
  }
  get deleteButton2() {
    return $('//a[text()=" Delete"]');
  }
  get DCCommunities() {
    return $("//a[@href='/dc__community_list.aspx']");
  }
  get commissionFormDC() {
    return $('//a[@href="/dc__commission_form.aspx"]');
  }
  get homesiteSetupDC() {
    return $("//a[text()='Homesite Setup']");
  }
  get unsavedChangesDiv() {
    return $("//strong[text()='YOU HAVE UNSAVED CHANGES!']");
  }
  get buyersDC() {
    return $('//a[@href="/dc__buyer_list.aspx"]');
  }
  get searchBox() {
    return $("#txtSearchPhrase");
  }
  get buyerStatusDD() {
    return $("#_ctl0_body_cboJobStatus");
  }
  ///////////////////

  get flooringScenarioListLink() {
    return $('#hypFloorinhScenarioList');
  }
  get DesignScNewbtn() {
    return $('#_ctl0_body_hypNew');
  }



  ///////////////

  get startDateBox() {
    return $("//input[@name='_ctl0:body:txtStartDate']");
  }
  get searchGo() {
    return $("//a[@id='cmdSearch']");
  }
  get downloadReportButton() {
    return $('//a[@class="btn btn-success btn-sm audit-report-button"]');
  }
  get monthlyPaymentButton() {
    return $("//a[@id='_ctl0_MS_hypLoanParameters']");
  }
  get monthlyPaymentWindow() {
    return $("//span[@id='lblHeading']");
  }
  get addAdditionalBuyerButton() {
    return $("//a[@id='_ctl0_body_cmdAddContact']");
  }
  get updateCostsButton() {
    return $(
      "//input[@id='_ctl0_body_ctlCounterWallQuoteInfo_btnViewCostUpdates']"
    );
  }
  get updateCostsPopUp() {
    return $("//h4[text()='Update Costs']");
  }
  get viewQuoteButtonCW() {
    return $("//input[@id='_ctl0_body_ctlCounterWallQuoteInfo_btnViewQuote']");
  }
  get viewQuoteButtonFlooring() {
    return $("//input[@id='_ctl0_body_ctlFlooringQuoteInfo_btnViewQuote']");
  }
  get viewQuoteButtonLo() {
    return $("//input[@id='_ctl0_body_ctlLifeOptsQuoteInfo_btnViewQuote']");
  }
  get firstTracerDiagram() {
    return $("(//a[normalize-space()='First Floor'])[1]");
    //return $("//a[@id='_ctl0_body_repTracerDiagrams__ctl0_lnkEditTracing']");
  }

  get firstTracerDiagram1() {
    return $("(//a[normalize-space()='1st Floor'])[1]");
  }
  get CWQuoteLink() {
    return $("//a[@id='_ctl0_MS_hypCounterWallQuote']");
  }
  get flooringQuoteLink() {
    return $("//a[@id='_ctl0_MS_hypFlooringQuote']");
  }
  get LOQuotedLink() {
    return $("//a[@id='_ctl0_MS_hypLifestyleOptionsQuote']");
  }
  get scenarioListCW() {
    return $("//a[@id='hypCWScenarioList']");
  }
  get scenarioListFl() {
    return $("//a[@id='hypFloorinhScenarioList']");
  }
  get scenarioListLo() {
    return $("//a[@id='hypOptionList']");
  }
  get FlSelectorPageHeading() {
    return $("//span[@id='_ctl0_body_lblHeadingDetail']");
  }
  get selectionsFl() {
    return $("//a[@id='hypFlooringSelections']");
  }
  get printPriliminaryQuoteBtn() {
    return $('//input[@value="Print Preliminary Quote"]');
  }
  get printPriliminaryQuoteBtnCW() {
    return $("//button[text()='Print Preliminary Quote']");
  }
  get calculatorBreakdownReportButton() {
    return $("//a[text()=' Calculator Breakdown Report']");
  }
  get wholeHouseCarpet() {
    return $("//a[text()='Whole House Carpet']");
  }
  get diningroomLink() {
    return $("//a[text()='33 Dining ']");
  }
  get addNewItemBtn() {
    return $("//a[text()=' Add New Item']");
  }
  get addlItemsEditorField() {
    return $(
      "//h4[text()='Additional Item Editor:']/following-sibling::div[1]"
    );
  }
  get cancelButton2() {
    return $("//a[text()='Cancel']");
  }

  get copyButton2() {
    return $("//button[text()=' Copy']");
  }
  get copyPatternModal() {
    return $("//h4[text()= 'Copy Pattern']");
  }
  get tracerBtn() {
    return $("//button[text()=' Tracer ']");
  }
  get modifyFlooringSelectionTab() {
    return $("//img[@id='imgTab__Mod']");
  }
  get addlItemsTab() {
    return $("//img[@id='imgTab__Add']");
  }
  get roomStandardsTab() {
    return $("//img[@id='imgTab__Std']");
  }
  get flooringExtrsaTab() {
    return $("//img[@id='imgTab__Extras']");
  }
  get adjustmentsTab() {
    return $("//img[@id='imgTab__Adj']");
  }
  get addNewAdjustmentBtn() {
    return $("//a[text()=' Add New Adjustment']");
  }

  get adjustmentEditorField() {
    return $("//h4[text()='Adjustment Editor:']/following-sibling::table");
  }
  get modifyFlooringSelectionPanel() {
    return $("#pnlModifyFlooringSelections");
  }
  get flooringExtrasPanel() {
    return $("#pnlFlooringExtras");
  }
  get roomStandardsPanel() {
    return $("#pnlRoomStandards");
  }
  get adjustmentListPanel() {
    return $("#pnlAdjustmentsList");
  }
  get addlItemsPanel() {
    return $("#pnlAdditionalItemsList");
  }
  get selectFromProductListButton() {
    return $("//button[@id='product-list-button']");
  }
  get productSearchModal() {
    return $('//div[@class="modal-body"]');
  }
  get goButton() {
    return $("//a[@id='quick-search-button']");
  }
  get productInProductSearchModal() {
    return $('//span[@class="select-product-link"]');
  }
  get applyBtn() {
    return $("#buttonApplySearch");
  }
  get selectedProductLabel() {
    return $("#lblProduct");
  }
  get copyButton() {
    return $("#cmdCopyCwDesign");
  }
  get copyDesignScenario() {
    return $("//h4[text()='Copy Counter & Wall Scenario']");
  }
  get NewBtn3() {
    return $("//button[contains(text(),'New')]");
  }
  get createNewScenario() {
    return $("//h4[text()= 'Create New Scenario']");
  }
  get viewLatestQuoteBtn() {
    return $("//input[@id='_ctl0_body_viewLatestQuote']");
  }
  get viewLatestQuoteBtnInLO() {
    return $("//input[@id='_ctl0__ctl0_body_body_viewLatestQuote']");
  }
  get viewQuoteHistoryCW() {
    return $("#_ctl0_body_ctlCounterWallQuoteInfo_btnViewQuoteHistory");
  }
  get viewQuoteHistoryFl() {
    return $("#_ctl0_body_ctlFlooringQuoteInfo_btnViewQuoteHistory");
  }
  get viewQuoteHistoryLO() {
    return $("#_ctl0_body_ctlLifeOptsQuoteInfo_btnViewQuoteHistory");
  }
  get CWQuoteHistory() {
    return $("//span[text()='Counter & Wall Quote History']");
  }
  get flooringQuoteHistory() {
    return $("//span[text()='Flooring Quote History']");
  }
  get LOQuoteHistory() {
    return $("//span[text()='Lifestyle Options Quote History']");
  }
  get areaTypeDD() {
    return $("//select[@id='areaTypeFilter']");
  }
  get standardArea() {
    return $("//span[text()= 'Gourmet Kitchen Backsplash']");
  }
  get changeLayoutBtn() {
    return $("//button[text()='Change Layout']");
  }
  get changeLayoutModal() {
    return $("//h4[text()='Change Layout']");
  }
  get selectGroutBtn() {
    return $("//button[text()='Select Grout']");
  }
  get selectGroutModal() {
    return $("//h4[text()='Select Grout']");
  }
  get optionalDesignFeatureBtn() {
    return $("//button[@id='buttonOptionalTakeoffs']");
  }
  get optionalDesignFeaturesModal() {
    return $("//h4[text()='Features']");
  }
  get specialityItemsBtn() {
    return $("//button[@id='buttonAdditionalItems']");
  }
  get specialityItemsModal() {
    return $("//h4[text()='Specialty Items']");
  }
  get extrasBtn() {
    return $("//button[@id='buttonOptionalExtras']");
  }
  get extrasModal() {
    return $("//h4[text()='Extras']");
  }
  get adjustmentsBtn() {
    return $("//button[@id='buttonAdjustments']");
  }
  get adjustmentsModal() {
    return $("//h4[text()='Adjustments']");
  }
  get requiredDesignFeaturesSearch() {
    return $("//button[@class='btn btn-info btn-sm cw_detail_search']");
  }
  get searchProductsModal() {
    return $("//h4[text()='Search Products']");
  }
  get communitiesCM() {
    return $("//a[@href='/communitymanagement/community/list.aspx']");
  }
  get communitySetupPanel() {
    return $("//h4[text()='Community Information:']");
  }
  get addNewContact() {
    return $("//a[text()='Add New Contact']");
  }
  get newContactRow() {
    return $("//select[@id='_ctl0_body_grdContacts__ctl5_cboContact']");
  }
  get newContact3rdRow() {
    return $("//select[@id='_ctl0_body_grdContacts__ctl4_cboContact']");
  }
  get buildersCM() {
    return $("//a[@href='/communitymanagement/builder/list.aspx']");
  }
  get addNewCutOff() {
    return $("//a[text()=' Add New Cutoff']");
  }
  get LSOCutOffPageHeading() {
    return $("//span[text()='Lifestyle Options Cutoff Date Information - ']");
  }
  get LSOOpenBtn() {
    return $("//a[@id='_ctl0_body_grdCutoffDates__ctl2_hypOpen']");
  }
  get productSetup() {
    return $("//a[text()='Product Setup']");
  }
  get standardSetUp() {
    return $("//a[text()='Standards Setup']");
  }
  get addProductBtn() {
    return $("//button[text()='Add Product']");
  }
  get FlooringProdCatgry() {
    return $("#flooring_products");
  }
  get CWProdCatgry() {
    return $("#cw_products");
  }
  get standardEdgeTypesCategory() {
    return $("#edge_types");
  }
  get floorPlansCM() {
    return $('//a[@href="/dm__floorplan_list.aspx"]');
  }
  get flooringGroupLinkCM() {
    return $('//a[@href="/dm__group_editor.aspx?Is_Proposal=0"]');
  }
  get lifestyleOptionsCM() {
    return $('//a[@href="/dm__option_list.aspx"]');
  }
  get viewOptionsBtn() {
    return $('//input[@value="View Options"]');
  }
  get homesiteSetup() {
    return $('//a[@href="/dm__lot_list.aspx"]');
  }
  get copyUtilityCM() {
    return $('//a[@href="/CommunityManagement/Community/Copy.aspx"]');
  }
  get flooringExtraRules() {
    return $('//a[@href="/FlooringExtrasRulesList.aspx"]');
  }
  get changeplansTakeoffsModal() {
    return $("//h4[text()='Change Plans and Takeoffs']");
  }
  get changeplansTakeoffsBtn() {
    return $("//input[@id='btnChangeAreaButton']");
  }
  get uploadNewLink() {
    return $("//a[text()='Upload New']");
  }
  get uploadNewFPText() {
    return $("//strong[text()=' Upload New Floor Plan Image']");
  }
  get updateDiagramLink() {
    return $("//a[@id='_ctl0_body_repTracerDiagrams__ctl1_lnkUpdateDiagram']");
  }
  get importDiagrams() {
    return $("//a[text()='Import Diagrams']");
  }
  get createDiagramLink() {
    return $("//a[text()='Create Diagram']");
  }
  get copyBtn3() {
    return $("//a[text()=' Copy']");
  }
  get roomsLink() {
    return $("//a[contains(text(), 'Rooms')]");
  }
  get addNewRoomBtn() {
    return $("//a[text()=' Add New Room']");
  }
  get roomsTr() {
    return $$('//table[@class="table"]//tr');
  }
  get flooringDDCM() {
    return $("//a[@class='btn btn-orange btn-default btn-xs dropdown-toggle']");
  }
  get takeOffOption() {
    return $("//a[text()='Take-Off']");
  }
  get allowanceComaparisonBtn() {
    return $("//button[text()='Allowance Comparison']");
  }
  get editRuleBtn() {
    return $('//button[@title="Edit Rules"]');
  }
  get editRulesMoadl() {
    return $("//h4[text()='Edit Takeoff Extras Rules']");
  }
  get addTakeOffBtn2() {
    return $('//a[text()=" Add Takeoff"]');
  }
  get takeOffTable() {
    return $$('//tr[@class="takeoffRow"]');
  }
  get alterntRmconfigBtn() {
    return $("//a[text()='Alternate Room Configurations']");
  }
  get controlOption() {
    return $("//a[text()='Control']");
  }
  get windowTreatementsDD() {
    return $("//button[text()='Window Treatments ']");
  }
  get importTemplateOption() {
    return $("//a[text()='Import Template']");
  }
  get importWindowTreatementTemplateModal() {
    return $("//h4[text()='Import Window Treatment Template']");
  }
  get CWDD() {
    return $("//button[text()='Counter & Wall ']");
  }
  get structureOption() {
    return $("//a[text()='Structure']");
  }
  get expandAllRooms() {
    return $("//span[@id='showHideRooms']");
  }
  get copyCWArea() {
    return $('//button[@class="btn btn-xs btn-default"]');
  }
  get copyAreaModal() {
    return $("//h4[text()='Select A Room To Copy To']");
  }
  get roomExpandIcon() {
    return $("//span[@class='glyphicon glyphicon-chevron-down']");
  }
  get roomCollapseIcon() {
    return $('//span[@class="glyphicon glyphicon-chevron-right"]');
  }
  get collapseRoomBtn() {
    return $("//span[text()='Collapse All Rooms']");
  }
  get addNewRoomModal() {
    return $("//h4[text()='Select A Room Name']");
  }
  get addNewRoomBtnCW() {
    return $("//a[contains(text(),  'Add New Room')]");
  }
  get detailsOption() {
    return $("//a[contains(text(),'Details')]");
  }
  get applyProducts() {
    return $("//button[text()='Apply Products']");
  }
  get roomCollapseIcon2() {
    return $(
      "//div[@class='col-md-6 pull-left']//div[2]//div[1]//div[1]//span[1]//span[1]"
    );
  }
  get lsoEXportTable() {
    return $('//td[@style="vertical-align:top;"]');
  }
  get closeXBtn() {
    return $("//span[text()='×']");
  }
  get historyBtn() {
    return $("//a[text()=' History']");
  }
  get goBackbutton() {
    return $("(//a[normalize-space()='Back'])[1]");
  }
  get historyModal() {
    return $('//table[@class="table dataTable no-footer"]');
  }
  get validateFWasteFactorTable() {
    return $("//*[@id='collapse_fl_install_waste']/div/table/tbody");
  }
  get validateCWWasteFactorTable() {
    return $("//*[@id='collapse_cw_install_waste']/div/table/tbody");
  }
  get gladesViewbtn() {
    return $("//*[@id='searchResults']/div[2]/table[1]/tbody/tr[2]/td[2]/a");
  }
  get closeModalBtn() {
    return $("//button[@id='btnCloseHistoryDlg']");
  }

  get closeNewModalBtn() {
    return $("//div[@id='newEdgeModal']//a[normalize-space()='Close']");
  }
  get closeBtn() {
    return $("//button[normalize-space()='Close']");
  }
  get closeSecBtn() {
    return $("(//button[normalize-space()='Close'])[2]");
  }
  get ancBtn() {
    return $("//a[@type='button']");
  }
  get cCloseBtn() {
    return $("//button[@class='btn btn-default']");
  }

  get allowCloseBtn() {
    return $("//button[@data-bind='click: $root.closeDialog']");
  }

  get extrasModalCloseBtn() {
    return $("//div[@id='modalOptionalExtras']//a[normalize-space()='Close']");
  }
  get adjModalCloseBtn() {
    return $("//a[@class='btn btn-default pull-left cw_modal_adjustment_close']");
  }
  get prodSearchModalCloseBtn() {
    return $("(//a[@class='btn btn-default pull-left'][normalize-space()='Close'])[1]");
  }

  get closeEditModalBtn() {
    return $("//div[@id='editEdgeModal']//a[normalize-space()='Close']")
  }
  get closeEditSubsModalBtn() {
    return $("//div[@id='editSubscribersModal']//a[normalize-space()='Close']");
  }
  get closeNewLogoBtn() {
    return $("//div[@id='newLogoModal']//a[normalize-space()='Close']");
  }
  get closeEditLogoBtn() {
    return $(
      "//div[@data-bind='foreach: logoarray']//a[normalize-space()='Close']"
    );
  }
  get closeEditBuildersBtn() {
    return $("//div[@id='editBuildersModal']//a[normalize-space()='Close']");
  }
  get disableEdgeTypeBtn() {
    return $("(//a[@title='Disable'][normalize-space()='Disable'])[1]");
  }
  get disableEdgeTypeBtn2() {
    return $("(//a[@title='Disable'][normalize-space()='Disable'])[2]");
  }
  get confirmAlert() {
    return $("//div[@class='jconfirm-buttons']");
  }
  get disableEdgeTypeNoBtn() {
    return $("//button[normalize-space()='No']");
  }
  get closeNewAreaModalLink() {
    return $("a[class='btn']")
    // return $("//div/a[normalize-space()='Close'][1]");
  }
  get closeEditAreaModalLink() {
    return $("//div[@id='editModal']//a[normalize-space()='Close']");
  }
  get closeDisableAreaModalLink() {
    return $("//*[@id='disableModal']//div[3]/a[1]");
  }
  get cancelModalBtn() {
    return $("(//a[normalize-space()='Cancel'])[1]");
  }
  get closeNewPattrenModalBtn() {
    return $("//div[@id='newPatternModal']//a[normalize-space()='Close']");
  }

  get closeNewTakeOffModalBtn() {
    return $("//div[@id='newTakeOffModal']//a[@class='btn'][normalize-space()='Close']");
  }

  get closeAddNewTakeOffModalBtn() {
    return $("//div[@id='newTakeOffModal']//a[normalize-space()='Close']");
  }
  get closeEditPattrenModalBtn() {
    return $(
      "//div[@data-bind='foreach: patternarray']//a[normalize-space()='Close']"
    );
  }

  get closefeaturesModalBtn() {
    return $("//div[@id='modalOptionalTakeoffs']//a[@data-dismiss='modal'][normalize-space()='Close']");
  }

  get closeCommonModalBtn() {
    return $("//a[normalize-space()='Close']");
  }
  get closePlansTakeOffsModalBtn() {
    return $("//button[@id='btnCloseAreaButton']");
  }

  get closeCopyPattrenModalBtn() {
    return $("//*[@id='copyPatternModal']/div/div/div[3]/a[1]");
  }
  get closeEditTakeoffExtraRuleModalBtn() {
    return $("//button[@data-bind='click: $root.closeRulesDialog']");
  }
  get expandAllPattrenAvailBtn() {
    return $("//a[@id='expandAll']");
  }
  get expandAllPattrenImages() {
    return $("//tr[contains(@id, 'expanded')]//img[@class='img-responsive']");
  }
  get collapseAllPattrenAvailBtn() {
    return $("//a[@id='collapseAll']");
  }

  get embedPlayerLocator() {
    return $("embed[type='application/pdf']");
  }
  get PDFiFrame() {
    return $('#iframeViewPDF')
  }
  get PDFiFrameHeading() {
    return $('//h1')
  }

  //////////////////////////  
  getReportType(Report_Type) {
    return $("//a[@id='_ctl0__ctl0_body_body_" + Report_Type + "']");
  }
  getFloorGroupVal(groupVal) {
    return $(
      '//div/strong[contains(text(),"Floor Group:")]/../following-sibling::div[1]/select//option[@value=' +
      groupVal +
      "]"
    );
  }
  getSubscriberSettingsPageTab(SubscriberSettingsPageTab) {
    return $('//a[text()="' + SubscriberSettingsPageTab + '"]');
  }
  getSubscriberSettingsPageTab2(Service_Offering) {
    return $("//*[@id='toggleFLInstallMethodWaste']");
  }
  getCommunityTab(CommunityTab) {
    return $('//a[text()="' + CommunityTab + '"]');
  }
  getCommunityPanel(CommunityPanel) {
    return $('//h4[text()="' + CommunityPanel + '"]');
  }
  getCommunityPanel2(CommunityPanel) {
    return $('//strong[text()="' + CommunityPanel + '"]');
  }
  getCommunityPanel3(CommunityPanel) {
    return $('//a[text()="' + CommunityPanel + '"]');
  }
  getStandardSetupTabname(tabname) {
    return $('//a[@id="' + tabname + '"]');
  }
  getStndrdProdCtgry(Categories) {
    return $('//div[@id="' + Categories + '"]');
  }
  getLSOOptions(link) {
    return $('//a[@href="/dm__option_' + link + '.aspx"]');
  }


  //# getters-Setters

  get() {
    return this.commID;
  }
  set(commID) {
    return this.commID = commID;
  }

  get() {
    return this.commName;
  }
  set(commName) {
    return this.commName = commName;
  }
  get() {
    return this.txtDateOpened;
  }
  set(txtDateOpened) {
    return this.txtDateOpened = txtDateOpened;
  }
  get() {
    return this.txtFlooringMargin;
  }
  set(txtFlooringMargin) {
    return this.txtFlooringMargin = txtFlooringMargin;
  }

  get() {
    return this.optCWCalculationType__GrossProfit;
  }
  set(optCWCalculationType__GrossProfit) {
    return this.optCWCalculationType__GrossProfit = optCWCalculationType__GrossProfit;
  }

  get() {
    return this.txtCWMargin;
  }
  set(txtCWMargin) {
    return this.txtCWMargin = txtCWMargin;
  }
  get() {
    return this.txtFlooringBP;
  }
  set(txtFlooringBP) {
    return this.txtFlooringBP = txtFlooringBP;
  }
  get() {
    return this.ddlServiceOfferingIsRequired_CW;
  }
  set(ddlServiceOfferingIsRequired_CW) {
    return this.ddlServiceOfferingIsRequired_CW = ddlServiceOfferingIsRequired_CW;
  }
  get() {
    return this.ddlServiceOfferingIsRequired_Fl;
  }
  set(ddlServiceOfferingIsRequired_Fl) {
    return this.ddlServiceOfferingIsRequired_Fl = ddlServiceOfferingIsRequired_Fl;
  }

  get() {
    return this.ddlServiceOfferingIsRequired_LO;
  }
  set(ddlServiceOfferingIsRequired_LO) {
    return this.ddlServiceOfferingIsRequired_LO = ddlServiceOfferingIsRequired_LO;
  }
  get() {
    return this.chkUseHDS_CW;
  }
  set(chkUseHDS_CW) {
    return this.chkUseHDS_CW = chkUseHDS_CW;
  }
  get() {
    return this.chkUseHDS_Fl;
  }
  set(chkUseHDS_Fl) {
    return this.chkUseHDS_Fl = chkUseHDS_Fl;
  }

  get() {
    return this.txtCommunityName;
  }
  set(txtCommunityName) {
    return this.txtCommunityName = txtCommunityName;
  }



  //#endregion

  //////////////////////////

  async navigateToProductListPage() {
    await waitAndClick(await this.productList, "Product List");
    await waitAndClick(await homeLocators.openActiveAnc, "Open button");
  }

  async validateHDSHomePageIsDisplayed() {
    await expectToBeDisplayed(await this.homeDashboardText, "Home Dashboard");
  }

  async getManageUsers() {
    await waitAndClick(await this.managerUsers, "Manage Users Link");
  }

  async validateProductDetails(subsciber) {
    await waitAndClick(await this.detailsTab, "Details");

    if (subsciber.includes("Meritage")) {
      await waitUntilElementIsEnabled(await this.productTypeDD1, "Product Type Drop Down");
      //expectToBeEnabled(await this.productTypeDD1,'Product Type Drop Down');
      await expectToBePresent(await this.makeUnsitedbtn, "make unsuite button");
      await expectToBeDisabled(await this.floorGroupDD1, "Floor Group Drop Down");
      await pauseBrowser(500);
      const gvalOld = await getTextOfElement(
        await this.getFloorGroupVal(await this.floorGroupDD1.getValue())
      );
      allureReporter.addStep("Floor group value is " + gvalOld, "passed");

      await this.setMiscMaterialTxt("10", "Misc Material");
      await pauseBrowser(2000);

      const gvalNew = await getTextOfElement(
        await this.getFloorGroupVal(await this.floorGroupDD1.getValue())
      );
      allureReporter.addStep(
        "Floor group value after setting misc material text is " + gvalNew,
        "passed"
      );

      await expectToBePresent(await this.redAlert, "YOU HAVE UNSAVED CHANGES! - ALERT");
      await this.saveChangeAndConfirm();
      await waitAndClick(await this.signOutOfHDS);
    } else {
      await expectToBeDisabled(await this.floorGroupDD1); // this should be enabled
      await pauseBrowser(500);
      const groupval = await getTextOfElement(
        await this.getFloorGroupVal(await this.floorGroupDD1.getValue())
      );
      allureReporter.addStep("Floor group value is " + groupval, "passed");

      await this.setMiscMaterialTxt("10", "Misc Material");

      const groupval1 = await getTextOfElement(
        await this.getFloorGroupVal(await this.floorGroupDD1.getValue())
      );
      allureReporter.addStep(
        "Floor group after entering Misc Material is " + groupval,
        "passed"
      );
      assert.strictEqual(
        groupval,
        groupval1,
        "Floor group value did not change"
      );

      await expectToBePresent(await this.redAlert, "ALERT - YOU HAVE UNSAVED CHANGES!");
      await expectToBePresent(
        await this.groupChangedMessage,
        "ALERT - The changes that you made caused the total cost to not align with the current Group selected, please confirm the assigned Group."
      );
      await expectToBePresent(
        await this.productGroupPriceAlert,
        "ALERT - Total Cost does not align with the currently selected Group."
      );

      await this.saveChangeAndConfirm();

      await waitAndClick(await this.signOutOfHDS);
    }
    //await waitAndClick(await this.signOutOfHDS);
  }

  async setMiscMaterialTxt(value, txtLabel) {
    await clearTextBox(await this.miscMaterialtxt);
    await sendKeys(await this.miscMaterialtxt, value, txtLabel);
    await sendTab(await this.miscMaterialtxt2);
  }

  async saveChangeAndConfirm() {
    //expectToBeEnabled(await this.saveConfirmation,"");
    await waitAndClick(await homeLocators.koSaveBtn, "Save Changes Button");
    await waitUntilElementIsDisplayed(await this.saveConfirmation);
  }

  async navigateToBuyerList() {
    try {
      await waitAndClick(await this.buyersListPage, "Buyers");
    } catch (error) {
      consoleError(error)
    }
  }

  async clcikingOnAreaTypesInSiteAdmin() {
    if (!(await urlContainStr('SiteAdministration/AreaTypes.aspx'))) {
      await waitAndClick(await this.areaTypes, "Area Types");
      await waitForDisappear(await homeLocators.LoadingGif);
    }
  }

  async clcikingOnEdgeTypesInSiteAdmin() {
    if (!(await urlContainStr('SiteAdministration/EdgeTypes.aspx')))
      await waitAndClick(await this.edgeTypes, "Area Types");
  }

  async clcikingOnLogoManagementInSiteAdmin() {
    // click if "SiteAdministration/LogoManagement.aspx" page already opened
    if (!(await urlContainStr('SiteAdministration/LogoManagement.aspx')))
      await waitAndClick(await this.logoManagement, "Logo Management");
  }

  async clcikingOnOptionFilterRulesInSiteAdmin() {
    await waitAndClick(await this.optionFilterRule, "Option Filter Rule");
  }

  async clcikingOnNewEdgeTypesButton() {
    await waitAndClick(await this.newEdgeTypeButton, "New Edge Types");
    //await pauseBrowser(500);
  }

  async clcikingOnEdgeTypesEditButton() {
    await waitAndClick(await this.EdgeTypesEditButton, "Edge Types Edit Button");
  }

  async clickOnEdgeTypeSubscribersButton() {
    await waitAndClick(
      await this.EdgeTypeSubscribersButton,
      "Edge Type Subscribers Button"
    );
    //await pauseBrowser(500);
  }

  async clickingOnSubscribersSearchBox() {
    await waitUntilElementIsDisplayed(
      await this.EdgeTypeSubscribersTbl,
      "Edge Type Subscribers table"
    );
    await sendKeys(await this.SubscribersSearchBox, "Taylor Morrison - NC - Raleigh");
    await waitAndClick(
      await this.SubscriberSearchGoButton,
      "click on Subscriber Search Button"
    );
    //await pauseBrowser(500);
  }

  async validateNewEdgeTypesModal() {
    await expectToBeDisplayed(await this.newEdgeModal, "New Edge Modal pop up");
  }

  async validateEdgeTypeSubscribersModal() {
    await expectToBeDisplayed(await this.EdgeTypeSubscribersModal, "Edge Type Subscribers Modal");

    await waitUntilElementIsDisplayed(
      await this.EdgeTypeSubscribersTbl, "Edge Type Subscribers table");
  }

  async validateSubscribersSearchResult() {
    await waitUntilElementIsDisplayed(await this.EdgeTypeSubscribersTbl, "Edge Type Subscribers table");
    //await expectNotToBeDisplayed(await this.subscribersSearchResult, "Edge Type Subscribers Modal");
  }

  async validateEdgeTypesEditModal() {
    await expectToBeDisplayed(await this.EdgeTypesEditModal, "Edit Edge Modal pop up");
  }

  async CloseTheModal(modal) {

    modal = modal.trim().replace(/^"(.+(?="$))"$/, '$1');  // leading and ending double quotes removed
    //console.log('modal quotes removed ----------- ' + modal)
    switch (modal) {

      case 'CopyingArea':
        await scrollIntoViewfn(await this.closeSecBtn);
        await waitAndClick(await this.closeSecBtn, "RoomCopy modal Close button");
        await this.unSavedAlert();
        break;

      case 'ImportWindowTreatementTemplate':
        await scrollIntoViewfn(await this.closeBtn);
        await waitAndClick(await this.closeBtn, "ImportWindowTreatementTemplate modal Close button");
        break;

      case 'DesignsFeatures':
        await scrollIntoViewfn(await this.closefeaturesModalBtn);
        await waitAndClick(await this.closefeaturesModalBtn, "OptionalDesignsFeatures modal Close button");
        break;

      case 'AllowanceComparison':
        await scrollIntoViewfn(await this.allowCloseBtn);
        await waitAndClick(await this.allowCloseBtn, "AllowanceComparison modal Close button");
        break;

      case 'ChangePlansTakeoffs':
        await scrollIntoViewfn(await this.closePlansTakeOffsModalBtn);
        await waitAndClick(await this.closePlansTakeOffsModalBtn, "ChangePlansTakeoffs modal Close button");
        break;

      case 'ProductSearch':
        await scrollIntoViewfn(await this.prodSearchModalCloseBtn);
        await waitAndClick(await this.prodSearchModalCloseBtn, "ProductSearch modal Close button");
        break;

      case 'SearchProducts':
        await scrollIntoViewfn(await this.closeCommonModalBtn);
        await waitAndClick(await this.closeCommonModalBtn, "SearchProducts modal Close button");
        break;

      case 'Adjustments':
        await scrollIntoViewfn(await this.adjModalCloseBtn);
        await waitAndClick(await this.adjModalCloseBtn, "Adjustments modal Close button");
        break;

      case 'CWExtras':
        await scrollIntoViewfn(await this.extrasModalCloseBtn);
        await waitAndClick(await this.extrasModalCloseBtn, "CWExtras modal Close button");
        break;

      case 'SpecialityItems':
        await scrollIntoViewfn(await this.ancBtn);
        await waitAndClick(await this.ancBtn, "SpecialityItems modal Close button");
        break;

      case 'NewEdgeType':
        await scrollIntoViewfn(await this.closeNewModalBtn);
        await waitAndClick(await this.closeNewModalBtn, "NewEdgeType Close Button");
        break;

      case 'EditEdgeType':
        await scrollIntoViewfn(await this.closeEditModalBtn);
        await waitAndClick(await this.closeEditModalBtn, "EditEdgeType Close Button");
        break;

      case 'SubsEdgeType':
        await scrollIntoViewfn(await this.closeEditSubsModalBtn);
        await waitAndClick(await this.closeEditSubsModalBtn, "SubsEdgeType Close Button");
        break;

      case 'NewLogoMngt':
        await scrollIntoViewfn(await this.closeNewLogoBtn);
        await waitAndClick(await this.closeNewLogoBtn, "closeNewLogo Button");
        break;

      case 'EditLogoMngt':
        await scrollIntoViewfn(await this.closeEditLogoBtn);
        await waitAndClick(await this.closeEditLogoBtn, "closeEditLogo Button");
        break;

      case 'EditBuilders':
        await scrollIntoViewfn(await this.closeEditBuildersBtn);
        await waitExtraAndClick(await this.closeEditBuildersBtn, "closeEditBuilders Button");
        break;

      case 'NewArea':
        //await scrollIntoViewfn(await this.closeNewAreaModalLink);
        await waitAndClick(await this.closeNewAreaModalLink, "NewAreaTypeModal Link");
        break;

      case 'EditArea':
        await scrollIntoViewfn(await this.closeEditAreaModalLink);
        await waitAndClick(await this.closeEditAreaModalLink, "EditAreaTypeModal Link");
        break;

      case 'DisableArea':
        await scrollIntoViewfn(await this.closeDisableAreaModalLink);
        await waitAndClick(await this.closeDisableAreaModalLink, "DisableAreaTypeModal Link");
        break;

      case 'EditAssignTakeOff':
        await scrollIntoViewfn(await this.closeEditAreaModalLink);
        await waitAndClick(await this.closeEditAreaModalLink, "EditAreaTypeModal Link");
        break;

      case 'DisableAssignTakeOff':
        await scrollIntoViewfn(await this.cancelModalBtn);
        await waitAndClick(await this.cancelModalBtn, "EditAreaTypeModal Link");
        break;

      case 'AddTakeOff':
        await scrollIntoViewfn(await this.closeNewAreaModalLink);
        await waitAndClick(await this.closeNewAreaModalLink, "NewAreaTypeModal Link");
        break;

      case 'NewPattern':
        await scrollIntoViewfn(await this.closeNewPattrenModalBtn);
        await waitAndClick(await this.closeNewPattrenModalBtn, "close NewPatternModal Button");
        break;

      case 'AddNewTakeOff':
        await scrollIntoViewfn(await this.closeNewTakeOffModalBtn);
        await waitAndClick(await this.closeNewTakeOffModalBtn, "AddNewTakeOff Button");
        break;

      case 'EditPattern':
        await scrollIntoViewfn(await this.closeEditPattrenModalBtn);
        await waitAndClick(await this.closeEditPattrenModalBtn, "EditPatternModal Button");
        break;

      case 'EditTakeoffExtraRule':
        await scrollIntoViewfn(await this.closeEditTakeoffExtraRuleModalBtn);
        await waitAndClick(await this.closeEditTakeoffExtraRuleModalBtn, "EditTakeoffExtraRule Close button");
        break;

      case 'BuyersUpdateCosts':
        await scrollIntoViewfn(await this.closeBuyersUpdateCostsModalBtn);
        await waitAndClick(await this.closeBuyersUpdateCostsModalBtn, "BuyersUpdateCosts Close button");
        break;

      case 'ProductSearch':
        await scrollIntoViewfn(await this.closeProModalBtn);
        await waitAndClick(await this.closeProModalBtn, "ProductSearch Modal Close button");
        break;

      case 'SelectGrout':
        await scrollIntoViewfn(await this.cCloseBtn);
        await waitAndClick(await this.cCloseBtn, "SelectGrout Modal Close button");
        break;

      case 'ChangeLayout':
        await scrollIntoViewfn(await this.closeLayoutModalBtn);
        await waitAndClick(await this.closeLayoutModalBtn, "Change Layout Modal Close button");
        break;

      case 'ScenarioName':
        await scrollIntoViewfn(await this.closeCommonModalBtn);
        await waitAndClick(await this.closeCommonModalBtn, "ScenarioName Modal Close button");
        break;

      case 'ImportInstall':
        await scrollIntoViewfn(await this.closeBtn);
        await waitAndClick(await this.closeBtn, "ImportInstall Methods button");
        break;


      default:
        console.log("no case matched-default case--modal--------------- " + modal);
        break;
    }
  }

  async CloseModalWindow(modal) {
    modal = modal.replace(/^"(.+(?="$))"$/, '$1');  // leading and ending double quotes removed
    //console.log('modal quotes removed ----------- ' + modal)
    switch (modal) {
      case 'CW_Copy':
        await scrollIntoViewfn(await this.closeCommonModalBtn)
        await waitAndClick(await this.closeCommonModalBtn, modal + "Copy CW Close Button");
        break;

      case 'DisablePattern':
        await scrollIntoViewfn(await this.cancelModalBtn);
        await waitAndClick(await this.cancelModalBtn, "DisablePattern modal cancel button");
        break;

      default:
        await scrollIntoViewfn(await this.closeModalBtn)
        await waitAndClick(await this.closeModalBtn, modal + "Close Button");
        break;
    }

  }

  async goBackToPreviousPage() {
    await handleAlert("1841")
    await waitAndClick(await homeLocators.goBackbutton, "Back button")
    await handleAlert("1843")
    await acceptTheAlert("1844")
  }

  async clickBackButton() {
    await waitAndClick(await homeLocators.goBackbutton, "Back button")
  }

  async clickDisableEdgeTypesButton() {
    if (await (await this.disableEdgeTypeBtn).isDisplayed())
      await waitExtraAndClick(await this.disableEdgeTypeBtn, "disable EdgeType button");
    else
      await waitExtraAndClick(await this.disableEdgeTypeBtn2, "disable EdgeType button 2");
  }

  async validateConfirmAlert() {
    await waitUntilElementIsDisplayed(await this.confirmAlert, "disable EdgeType alert");
  }

  async dismissDisableEdgeTypesAlert() {
    await waitAndClick(await this.disableEdgeTypeNoBtn, "dismiss alert");
  }

  async clickingONNewButtonInAreaType() {
    await waitAndClick(await this.newButton, "new Button in AreaTypes");
  }

  async clickingONNewButtonInLogoManagement() {
    await waitAndClick(await this.newLogoButton, "new Button in Logo Management");
  }

  async clickingONEditButtonInLogoManagement() {
    await waitAndClick(await this.editLogoButton, "Edit Logo Button in Logo Management");
  }

  async clickingONEditBuildersButtonInLogoManagement() {
    await waitExtraAndClick(
      await this.editBuildersButton,
      "Edit Builders Button in Logo Management"
    );
  }

  async clickDeleteLogoButtonInLogoManagement() {
    await waitAndClick(await this.deleteLogoButton, "Delete Logo Button");
  }

  async clickingONEditButtonInLogoManagement() {
    await waitAndClick(await this.editLogoButton, "Edit Button in Logo Management");
  }

  async validateAddDefaultAreaPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.addDefaultArea, "Add Default Area");
  }

  async validateNewLogoModalIsDisplayed() {
    await expectToBeDisplayed(await this.newLogoModaldiv, "newLogoModal");
  }

  async validateEditLogoModalIsDisplayed() {
    await expectToBeDisplayed(await this.editLogoModaldiv, "editLogoModal");
  }

  async validateOnlySearchedSubscriberDisplayed() {
    await isElmDisplayed(await this.searchedSubscriber, "searched subscribers");
  }

  async validateEditBuildersModalIsDisplayed() {
    await expectToBeDisplayed(await this.editAssignedBuildersModaldiv, "Edit Assigned Builders Modal");
  }

  async searchforSubscriberNameonEditBuilderModal() {
    await sendKeys(await this.SubscribersBuilderSearchBox, "Taylor Morrison Bay Area");
    await waitAndClick(await this.SubscribersBuilderGoButton, "click on Subscriber Search Button");
  }

  async validateaddNewLogoPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.addNewLogo, "Add New Logo Modal");
  }

  async clckingOnEditButtonINAreaType() {
    await waitAndClick(await this.editButton, "Edit Button in Area Types");
  }

  async valiadteEditDefaultAreaPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.editDefaultArea, "Edit Default Area pop up");
  }

  async clickingOnDisableButtonInAreaTypes() {
    await waitAndClick(await this.disableButton, "Disable button Area Types");
  }

  async validateDisableDefaultAreaPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.disableDefaultArea, "Disable Default Area pop-up");
  }

  async clickingOnDeleteButtonAreaTypes() {
    let isDisplayed = await this.deleteButton.isDisplayed();
    if (isDisplayed == true) {
      await waitAndClick(await this.deleteButton, "Delete button Area Types");
    }
  }

  async validateDeleteDefaultArea() {
    await expectToBeDisplayed(await this.deleteDefaultArea, "Delete Default Area pop-up");
  }

  async clickingOnAssignTakeOffs() {

    if (!(await urlContainStr('SiteAdministration/AssignTakeOffs.aspx'))) {
      await waitForDisappear(await homeLocators.LoadingGif);
      await waitAndClick(await this.assignTakeOffs, "Assign Take Offs");
      await waitForDisappear(await homeLocators.LoadingGif);
    }
  }

  async clickingOnMissingQuantitiesReport() {

    const href = await $("//a[normalize-space()='Missing Quantities Report']").getAttribute('href');

    await browser.navigateTo(config.baseUrl + href);

    //await waitAndClick(await this.missingQuantitiesReport, "Missing Quantities Report");

  }

  async clickingOnEditButtonInAssignTakeOffs() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.editButton, "Edit button");
  }

  async validateTakeOffEditorModalIsDisplayed() {
    await expectToBeDisplayed(await this.editTakeOff, "Edit take off pop up");
  }

  async clickingOnDisableButtonAssignTakeOffs() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.disableButton, "Disable button");
  }

  async validateDisableTakeOffPopUpIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToBeDisplayed(await this.disableTakeOff, "Disable take off pop up");
  }

  async clickingOnAddTakeOffButtonInareaType() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.addTakeOffButton, "Add take off button");
  }

  async validateAddTakeOffPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.addTakeOffPopUp, "Add take off pop up");
  }

  async clickingOnPatterns() {
    if (!(await urlContainStr('SiteAdministration/Patterns.aspx'))) {
      // await waitForDisappear(await homeLocators.LoadingGif);
      await waitAndClick(await this.patterns, "Patterns");
      await waitForDisplay(await homeLocators.LoadingGif, "clickingOnPatterns LoadingGif")
      await waitForDisappear(await homeLocators.LoadingGif);
    }
  }

  async clickingOnNewPatternButtonInPatterns() {
    await waitAndClick(await this.newPattern, "New pattern button");
  }

  async validateEditPatternModalIsDisplayed() {
    await expectToBeDisplayed(await this.editpatternModal, "Edit pattern modal");
  }

  async validateAddPatternPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.addPatternPopUp, "Add pattern pop up");
  }

  async selectingAreaTypeInPatterns() {
    await waitForDisappear(await homeLocators.LoadingGif);
    // const areaType = await this.getData()["areaType"]
    await selectByTxt(await this.areaTypeDD, (await this.getData())["areaType"], "areaTypeDD");
    await waitForDisappear(await homeLocators.LoadingGif);
    /// click on Go button
    await waitAndClick(await homeLocators.searchGoBtn, "search Go Button")
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async clckingOnEditBtnInSelectedPattern() {
    await waitAndClick(await this.editBtn3, "Edit button in selected pattern");
  }

  async clickingOnDisableBtnInPatterns() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await this.disableButton2, "Disable button in Patterns");
  }

  async clckingOnCopyButtonInPatterns() {
    await waitAndClick(await this.copyButton2, "Copy button in selected pattern");
  }

  async validateCopyPatternModalIsDisplayed() {
    await expectToBeDisplayed(await this.copyPatternModal, "Copy pattern modal");
  }

  async clickingOnHideLinkInPatternModal(pattern) {

    await waitForDisplay(await homeLocators.areasModal, 'modal');

    if (pattern == "Edit_Pattern") {
      await waitAndClick(await this.hideShowEditPattern, "hide link in Edit pattern");
      await expectNotToBeDisplayed(await homeLocators.patternImg, "edit image div");

    } else if (pattern == "Copy_Pattern") {
      await waitAndClick(await this.hideShowCopyPattern, "hide link in copy pattern");
      await expectNotToBeDisplayed(await homeLocators.copyPatternImg, "copy image div");

    } else if (pattern == "Disable_Pattern") {
      await waitAndClick(await this.hideShowDisableaPattern, "hide link in disable pattern");
      await expectNotToBeDisplayed(await homeLocators.disablePatternImg, "Disable image div");

    }
  }

  async clickingOnShowLinkInPatternModal(pattern) {
    await pauseBrowser(1000)

    if (pattern == "Edit_Pattern") {
      await waitAndClick(await this.hideShowEditPattern, "show link");
      await expectToBeDisplayed(await this.hideEditImagediv, "Edit_Pattern image");
    } else if (pattern == "Copy_Pattern") {
      await waitAndClick(await this.hideShowCopyPattern, "show link");
      //await pauseBrowser(200);
      await expectToBeDisplayed(await this.hideCopyImagediv, "Copy_Pattern image");
    } else if (pattern == "Disable_Pattern") {
      await waitAndClick(await this.hideShowDisableaPattern, "show link");
      await expectToBeDisplayed(await this.hideDisableImagediv, "Disable_Pattern image");
    }
  }

  async clickingOnButtonsInPatterns(button) {

    if (button == "Copy") {
      await waitAndClick(await this.copyButton2, "Copy button");

    } else if (button == "Edit") {
      await waitAndClick(await this.editBtn3, "Edit button");
    } else if (button == "Disable") {
      await waitAndClick(await this.disableButton2, "Disable button");
    }
  }

  async closeModal(modalBtn) {
    // console.log('modal button -------------' + modalBtn)
    if (modalBtn == "Copy") {
      await scrollIntoViewfn(await this.cancelCopyModalBtn);
      await waitAndClick(await this.cancelCopyModalBtn, "Cancel Copy Modal");
      await expectNotToBeDisplayed(await this.copyPatternModal, "Copy pattern modal");

    } else if (modalBtn == "Edit") {
      await scrollIntoViewfn(await this.closeEditPatModalBtn);
      await waitAndClick(await this.closeEditPatModalBtn, "Edit pattern modal");
      await expectNotToBeDisplayed(await this.editpatternModal, "edit pattern modal");

    } else if (modalBtn == "Disable") {
      await scrollIntoViewfn(await this.closeDisableModalBtn);
      await waitAndClick(await this.closeDisableModalBtn, "Disable pattern modal");
      await expectNotToBeDisplayed(await this.disablePatternModal, "edit pattern modal");
    }
  }

  async validatePatternImgIsNotDisplayed(pattern) {
    await pauseBrowser(1000)
    if (pattern == "Edit_Pattern") {
      await expectNotToBeDisplayed(await homeLocators.patternImg, "edit pattern image");
    } else if (pattern == "Copy_Pattern") {
      await expectNotToBeDisplayed(await homeLocators.copyPatternImg, "copy pattern image");
    } else if (pattern == "Disable_Pattern") {
      await expectNotToBeDisplayed(await homeLocators.disablePatternImg, "disabled pattern image");
    }
  }

  async validatePatternImgIsDisplayed(pattern) {
    if (pattern == "Edit_Pattern") {
      await expectToBeDisplayed(await this.hideEditImage, "Edit_Pattern image");
    } else if (pattern == "Copy_Pattern") {
      await pauseBrowser(2000)
      await expectToBeDisplayed(await this.hideCopyImage, "Copy_Pattern image");
    } else if (pattern == "Disable_Pattern") {
      await expectToBeDisplayed(await homeLocators.hideDisableImage, "Disable_Pattern image");
    }
  }

  async clickNextPageButton() {
    let i;
    for (i = 1; i <= 10; i++) {
      while (await isElmDisplayed(await this.nextPageButton)) {
        await waitAndClick(await this.nextPageButton, "Next Page");
        assertEquals(await getTextOfElement(await this.pageCountLabel), i + 1);
        break;
      }
    }
  }

  async clickPreviousPageButton() {
    while (await isElmDisplayed(await this.prevPageButton)) {
      let pageCount = await getTextOfElement(await this.pageCountLabel);
      await pauseBrowser(100);
      await waitAndClick(await this.prevPageButton, "Prev Page");
      assertEquals(await getTextOfElement(await this.pageCountLabel), pageCount - 1);
    }
  }

  async validateUploadFieldIsDisplayedInThePatternEditorModal() {
    await expectToBeDisplayed(await this.fileUploadTxtBox, "upload field in the edit pattern");
    if ((await this.fileUploadTxtBox).isClickable()) {
      allureReporter.addStep("upload field in the edit pattern is clickable");
      return true;
    } else {
      allureReporter.addStep("upload field in the edit pattern is NOT clickable");
    }
  }

  async clickingOnTaggingProductCategories() {
    await waitAndClick(await this.taggingProductCategories, "tagging Product categories");
  }

  async clickingOnBuyerTypes() {
    if (!(await urlContainStr('dm__buyertype_list.aspx')))
      await waitAndClick(await this.buyerTypes, "Buyer types");
  }

  async clickingOnNewButtonInBuyerTypes() {
    await waitAndClick(await this.newButton2, "New button in buyer types");
  }

  async clickingOnOpenButtonInBuyerTypes() {
    //await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await homeLocators.openProdBtn, "open button");
  }

  async clickingOnCategoryServiceOffering() {
    if (!(await urlContainStr('SiteAdministration/CategoryServiceOffering.aspx')))
      await waitAndClick(await this.categoryServiceOffering, "Category service offering");
  }

  async clickOnNewBtnCatServOffering() {
    await waitAndClick(await homeLocators.CatSrvOfferingAddNewBtn, "Category service offering New button");
  }

  async clickingOnNewButtonInCategoryServiceOffering() {
    await waitAndClick(await this.newButton2, "New button in category service offering");
  }

  async clickingOnOpenButtonInCategoryServiceOffering() {
    await waitForDisappear(await homeLocators.LoadingGif)

    await waitAndClick(await homeLocators.openProdBtn, "open button");
  }

  async clickingOnDeleteBtnInAssignTakeOff() {
    await waitAndClick(await this.deleteButton2, "Delete button");
  }

  async clickingOnTracerBtnInPatterns() {
    await waitAndClick(await this.tracerBtn, "Tracer button");
  }

  async validateDeleteModalAT() {
    await expectToBeDisplayed(await this.deleteModalAT, "Delete Modal AT");
  }

  async clickingOnPatternUpdateImg() {
    await waitAndClick(await this.patternUpdateImg, "Update pattern image");
  }

  async validateDisablePatternModalIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToBeDisplayed(await this.disablePatternModal, "Disable pattern modal");
  }

  async clickingOnAddNewTakeOffButton() {

    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await homeLocators.expandIcon, "expand Pattern icon");

    await pauseBrowser(2000)
    await waitAndClick(await homeLocators.addNewTakeOffBtn, "Add new take off button");

    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async validateNewWindowForEditingCWPatternTracerIsOpened() {

    await switchToNextWindowArray();
    await expectToHaveUrlContaining("/dm__cw_tracer");
    await switchToParentWindow();
  }

  async clicikingSubscriberSettings() {
    await waitAndClick(await this.subscriberSettings, "subscriber settings");
  }

  async clickingOnSubscriberSettingsPageTab(SubscriberSettingsPageTab) {
    await waitAndClick(
      await this.getSubscriberSettingsPageTab(SubscriberSettingsPageTab),
      "subscriber settings page tab"
    );
  }

  async clicikingSubscriberSettingsGlobal() {
    await waitAndClick(await this.globalSettingsPage2, "subscriber settings");
    // await pauseBrowser(1000)
  }

  async clicikingSubscriberSettingsERP() {
    await pauseBrowser(2000) /// required - tan
    await waitAndClick(await this.erpSettingsPage, "ERPSettingsTab settings");
  }

  async clicikingERPNewButton() {
    await waitAndClick(await this.erpEditNew, "erpEditNew settings");
    ;
    // switchToNewWindow();
  }

  async clicikingERPModalSearchButton() {
    //await waitUntilElementIsDisabled(await this.erpModalSearchbttn);

    await pauseBrowser(500);
    await waitAndClick(await this.erpModalSearchbttn, "Erp Search button");
    await expectToBeDisplayed(await this.erpModalSearchtable, "Erp Search result");
  }

  async closeERPSearchModal() {
    await scrollIntoViewfn(await this.erpModalCloselink);
    await waitAndClick(await this.erpModalCloselink, "Erp Search Close");
  }

  async valiadteErpImportMessageDialogModalOpen() {
    await expectToBeDisplayed(
      await this.ErpImportMessageModal,
      "Erp Available Branches Modal Panel"
    );
  }

  async valiadteAvailableBranches() {
    await expectToBeDisplayed(
      await this.validateERPModalSearch,
      "Erp Available Branches Modal Panel"
    );
  }

  async clickOnFlrgInstallWasteFactor() {
    await (await this.flrgInstallWasteFactor).scrollIntoView();
    await waitAndClick(await this.flrgInstallWasteFactor, "subscriber settings page tab");
    await pauseBrowser(1000);
  }

  async clickOnFlrgInstallWasteFactor2(Service_Offering) {
    //await this.flrgInstallWasteFactor).scrollIntoView();
    if (Service_Offering == "Counter & Wall") {
      await (await this.cwInstallWasteFactor).scrollIntoView();
      await waitAndClick(await this.cwInstallWasteFactor, "subscriber settings page tab");
    } else if (Service_Offering == "Flooring") {
      await (await this.flrgInstallWasteFactor).scrollIntoView();
      await waitAndClick(await this.flrgInstallWasteFactor, "subscriber settings page tab");
    }
  }

  async validatePanelForSubscriberSettingsPageTabIsDisplayed(SubscriberSettingsPageTab) {
    await waitForDisappear(await homeLocators.LoadingGif);
    if (SubscriberSettingsPageTab == "Company Setup") {
      await expectToBeDisplayed(await this.companySetupPage, "company setup page");
    } else if (SubscriberSettingsPageTab == "Global Settings") {
      await expectToBeDisplayed(await this.globalSettingsPage, "global settings page");
    } else if (SubscriberSettingsPageTab == "Report Setup") {
      await expectToBeDisplayed(await this.reportSetUpPage, "report set up page");
    } else if (SubscriberSettingsPageTab == "Features") {
      await expectToBeDisplayed(await this.featuresPage, "featuresPage");
    } else if (SubscriberSettingsPageTab == "ERP") {
      await expectToBeDisplayed(await this.erpPage, "ERP Page");
    }
  }

  async clickingOnPatternAvailability() {
    //await waitForDisplay(await homeLocators.LoadingGif, "LoadingGif")

    //await waitForDisappear(await homeLocators.LoadingGif, "LoadingGif");
    await waitAndClick(await this.patternAvailability, "pattern availability");
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async clickPattrenAvailabilityExpandAllBtn() {
    //await waitUntilElementIsDisplayed(await this.expandAllPattrenAvailBtn, "expandAllPattrenAvailability button");
    await waitAndClick(await this.expandAllPattrenAvailBtn, "expandAllPatternAvailability button"); /// take screenshot false
    await pauseBrowser(25000);
    await waitUntilElementIsDisplayed(await this.expandAllPattrenImages, "Pattern block expanded", false); /// take screenshot: false | (Page.captureScreenshot): Unable to capture screenshot
  }

  async clickPattrenAvailabilityCollapseAllBtn() {
    await waitAndClick(
      await this.collapseAllPattrenAvailBtn,
      "collapseAllPatternAvailBtn "
    );
    //await pauseBrowser(2000)
    await expectNotToBeDisplayed(await this.expandAllPattrenImages, "Pattern block collapsed");
  }

  async clickingOnFlooringGroups() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await this.flooringGroups, "flooring groups");
  }

  async clckingOnNewButtonInFlooringGroups() {
    await waitAndClick(await this.newFlooringButton, "new Flooring Group Button");
  }

  async clickingOnOpenButtonFlooringGroups() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await homeLocators.openProdBtn, "open button");

  }

  async clickingOnViewButtonFlooringGroups() {
    await waitAndClick(await this.viewButton, "View button");
  }

  async clickingOnDiagramColors() {
    await waitAndClick(await this.diagramColors, "Diagram Colors");
  }

  async clickingOnAboutLink() {
    await waitAndClick(await this.aboutLink, "About link");
  }

  async clickingOnDesignExtras(serviceOffering) {

    if (serviceOffering == "Counter & Wall") {
      //await waitForDisappear(await homeLocators.LoadingGif);
      await waitAndClick(await this.DECounterWall, "DesignExtras Counter & Wall");
    } else if (serviceOffering == "Flooring") {
      await waitForDisappear(await homeLocators.LoadingGif);
      await waitAndClick(await this.DEFlooring, "DesignExtras Flooring");
    }
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async clickingOnOpenButtonInCounterWallDesignExtras() {

    await waitForDisappear(await homeLocators.LoadingGif);

    if (await (await homeLocators.openButton2west).isDisplayed())
      await waitAndClick(await homeLocators.openButton2west, "Open button");
    else {
      await (await homeLocators.openButton2).waitForExist()
      const opnbtn = await this.openButtonRandomly();
      await waitAndClick(await opnbtn.webElm, "Open button " + opnbtn.randInt);
    }
    await waitForDisappear(await homeLocators.LoadingGif);

  }

  async openButtonRandomly() {
    const openButtons = (await homeLocators.openButton2Count).length;
    const randInt = randomIntFromInterval(1, openButtons); // 1 to openButtons
    const webElm = await getWebElement(homeLocators.openButton2Loc, randInt);
    return {
      "webElm": webElm,
      "randInt": randInt
    };
  }

  async createNewDesignExtra(serviceOffering, dt) {
    try {
      if (serviceOffering == "Counter & Wall") {
        await this.setCW_DE_EditorPage(dt);
        ///SAve editor page and go back to listing
        await this.saveDEEditor();
        await expectToBeDisplayed(await homeLocators.DEeditorPanel, "Counter & Wall Design Extras")
      }
      if (serviceOffering == "Flooring") {
        await this.setFlooring_DE_EditorPage(dt);
        await this.saveDEEditor();
        await expectToBeDisplayed(await homeLocators.DEeditorPanel, 'Flooring Design Extras')
      }
    } catch (error) {
      console.error(error)
    }

  }

  async saveDEEditor() {
    await waitAndClick(await homeLocators.buttonSaveDesignExtra, "buttonSaveDesignExtra");
    ////  div[role='alert']
    await waitAndClick(await homeLocators.buttonCancelDesignExtra, "buttonCancelDesignExtra");

  }

  async setFlooring_DE_EditorPage(dt) {

    let row = dt.hashes()

    await sendKeys(await homeLocators.subFloorRuleNameTxt, row[1].DesignExtraName + '_' + randomText(), "DesignExtraName");

    //await (await homeLocators.unitPriceDropdown).click();
    await handleAlert("2545L")
    await selectByTxt(await homeLocators.unitPriceDropdown, "SF", "sf")

    await handleAlert("2454");

    await acceptTheAlert("2451");

    await (await homeLocators.edgeTypeddTxt).click();

    await waitAndClick(await homeLocators.concreteSubfloorCarpetChk, "concrete Subfloor Carpet Chekbox");
    await waitAndClick(await homeLocators.concreteSubfloorTileChk, "concrete Subfloor Tile Chekbox");
    await waitAndClick(await homeLocators.concreteSubfloorTileSqrChk, "concrete Subfloor Tile Sqr/Geometric Chekbox");

    await waitAndClick(await homeLocators.woodenSubfloorCarpetChk, "woodenSubfloor Carpet Chekbox");
    await waitAndClick(await homeLocators.woodenSubfloorTileChk, "woodenSubfloor Tile Chkbox");
    await waitAndClick(await homeLocators.woodenSubfloorTileSqrChk, "woodenSubfloor TileSqr/gemetric Chekbox");

    await sendKeyStroke("Tab");
    await sendKeyStroke("Space"); // select first checkbox

    await (await homeLocators.materialCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.materialCostTxt, row[1].materialCost, "materialCost");

    await (await homeLocators.laborCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.laborCostTxt, row[1].laborCost, "laborCostTxt");

    await (await homeLocators.taxCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.taxCostTxt, row[1].taxCost, "taxCost value");

    await (await homeLocators.marginPercentTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.marginPercentTxt, row[1].marginPercent, "marginPercentTxt");

    await (await homeLocators.actualMaterialCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.actualMaterialCostTxt, row[1].actualMaterialCost, "actualMaterialCostTxt");

    await (await homeLocators.actualLaborCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.actualLaborCostTxt, row[1].actualLaborCost, "actualLaborCostTxt");

    await (await homeLocators.actualTaxCost).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.actualTaxCost, row[1].actualTaxCost, "actualMaterialCostTxt");

    await (await homeLocators.allowanceImpactTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.allowanceImpactTxt, row[1].allowanceImpact, "allowanceImpactTxt");

    await (await homeLocators.NSISellPriceTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.NSISellPriceTxt, row[1].NSISellPrice, "NSISellPriceTxt");
    await scrollIntoViewfn(await homeLocators.spacesCollapseDEChk)
    await waitAndClick(await homeLocators.spacesCollapseDEChk, "spaces DE Chekbox")
  }

  async setCW_DE_EditorPage(dt) {

    let row = dt.hashes()

    consoleLog("2504L: " + await browser.getWindowHandles())

    await sendKeys(await homeLocators.subFloorRuleNameTxt, row[0].DesignExtraName + '_' + randomText(), "DesignExtraName");
    await pauseBrowser(2000)

    // await (await homeLocators.unitPriceDropdown).click();
    // await (await homeLocators.edgeTypeddTxt).click();
    await pauseBrowser(1000)
    // // await (await homeLocators.unitPriceDropdown).click();
    await handleAlert("setCW_DE_EditorPage 2514L")

    await selectByTxt(await homeLocators.unitPriceDropdown, "SF", "sf")
    await handleAlert("setCW_DE_EditorPage 2520L")
    await acceptTheAlert("2521L");

    await (await homeLocators.edgeTypeddTxt).click();


    await waitAndClick(await homeLocators.areaTypesChk1, "areaTypes Chekbox 1");
    await waitAndClick(await homeLocators.areaTypesChk2, "areaTypes Chekbox 2");
    consoleLog("2523L: " + await browser.getWindowHandles())

    await waitAndClick(await homeLocators.productCatTileChk, "productCatTileChk");
    await waitAndClick(await homeLocators.productCatTileSqrChk, "productCatTileSquareChk");
    await waitAndClick(await homeLocators.edgeTypeLbl, "edgeTypeLbl");

    await handleAlert("setCW_DE_EditorPage 2538L")
    await sendKeyStroke("Tab");
    await sendKeyStroke("Space"); // select first checkbox

    await (await homeLocators.materialCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.materialCostTxt, row[0].materialCost, "materialCost");

    await (await homeLocators.laborCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.laborCostTxt, row[0].laborCost, "laborCostTxt");

    await (await homeLocators.taxCostTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.taxCostTxt, row[0].taxCost, "taxCost value");

    await (await homeLocators.marginPercentTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.marginPercentTxt, row[0].marginPercent, "marginPercentTxt");

    await (await homeLocators.allowanceImpactTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.allowanceImpactTxt, row[0].allowanceImpact, "allowanceImpactTxt");

    await (await homeLocators.NSISellPriceTxt).click();
    await sendKeyStroke('Delete');
    await sendKeys(await homeLocators.NSISellPriceTxt, row[0].NSISellPrice, "NSISellPriceTxt");

    // await handleAlert("setCW_DE_EditorPage 2564L")

    // await scrollIntoViewfn(await homeLocators.spacesCollapseDEChk)
    await waitAndClick(await homeLocators.spacesCollapseDEChk, "spaces DE Chekbox")

    // await handleAlert("setCW_DE_EditorPage 2564L")

  }

  async valiadteDesignExtrasEditorPanelIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToBeDisplayed(await this.DEeditorPanel, "Design Extras Editor Panel");
  }

  async valiadteInstallWasteFactorTablePanelIsDisplayed(service) {
    await waitForDisappear(await homeLocators.LoadingGif);

    if (service == 'Flooring')
      await expectToBeDisplayed(await this.validateFWasteFactorTable, "Flooring_WasteFactorTable");
    else
      await expectToBeDisplayed(await this.validateCWWasteFactorTable, "CW_WasteFactorTable");
  }

  async clickingOnNewButtonInDECounterWall() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await homeLocators.NewDesignExtra, "New button in Counter & Wall Design Extra");
  }

  async clickDeleteButtonInDECounterWall(srvOffering) {
    if (srvOffering == "Counter & Wall") {
      await waitForDisappear(await homeLocators.LoadingGif);

      await setSharedStore("CWDesignExtraName", await getTextOfElement(await homeLocators.deleteCWDesignExtraName));
      await handleAlert("2591")
      await waitAndClick(await homeLocators.deleteCWDesignExtra, "Delete button in Counter & Wall Design Extra");

    } else if (srvOffering == "Flooring") {
      await waitForDisappear(await homeLocators.LoadingGif);

      if (await (await homeLocators.deleteFlrDesignExtraName).isDisplayed())
        await setSharedStore("FlooringDesignExtraName", await getTextOfElement(await homeLocators.deleteFlrDesignExtraName));
      if (await (await homeLocators.deleteFlrDesignExtra).isDisplayed()) {
        await handleAlert("2600")
        await waitAndClick(await homeLocators.deleteFlrDesignExtra, "Delete button in Flooring Design Extra");
      }
    }

  }

  async expectDENotDisplayed(serviceOffering) {

    await waitForDisappear(await homeLocators.LoadingGif)
    await pauseBrowser(1000)
    if (!(await (await homeLocators.redMessageDiv).isDisplayed())) {
      if (serviceOffering == "Counter & Wall") {
        const delDE = await browser.sharedStore.get("CWDesignExtraName");

        let webElm = await getWebElement(homeLocators.deletedDesignExtraName, delDE)
        //console.log('webelm', webElm );
        await expectNotToBeDisplayed(await webElm, delDE)

      } else if (serviceOffering == "Flooring") {

        const delFlr = await browser.sharedStore.get("FlooringDesignExtraName")
        let webElm = await getWebElement(homeLocators.deletedDesignExtraName, delFlr)

        await expectNotToBeDisplayed(await webElm, delFlr)

      }
    } else {
      await markTestFailed('delete failed')
    }

  }

  async clickExpandSpaceTree(level2Div = true) {
    await scrollIntoViewfn(await homeLocators.spacesExpandDE)
    await waitAndClick(await homeLocators.spacesExpandDE, "spaces tree expand icon")
    await waitForDisappear(await homeLocators.loadingSpaceTree)
    if (level2Div)
      await expectToBeDisplayed(await homeLocators.spaceTreeDiv, "spaceTreeDiv")

  }

  async clickCollapseSpaceTree() {
    await scrollIntoViewfn(await homeLocators.spacesCollapseDE)
    await waitAndClick(await homeLocators.spacesCollapseDE, "spaces tree expand icon")
    await expectNotToBeDisplayed(await homeLocators.spaceTreeDiv, "spaceTreeDiv")
  }

  async alertAction(act) {

    await handleAlert()

    if (act === 'Cancel') {
      await dismissTheAlert();
      await markTestPassed("cancel alert")
    } else if (act === 'Accept') {
      await acceptTheAlert();
      await markTestPassed("accept alert")
    }
  }

  async clickingOnCancelButton() {
    await waitForDisappear(await homeLocators.LoadingGif);

    await waitAndClick(await this.cancelButton, "Cancel button");
  }

  async valiadteDesignExtrasEditorPanelIsNOTDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectNotToBeDisplayed(await this.DEeditorPanel2, "design extras Editor Panel");
  }

  async clickingOnTaggingInstallMethods() {
    await waitAndClick(await this.taggingInstallMethods, "Tagging Install Methods");
  }

  async clickingOnAuditReports() {
    await waitForDisappear(await homeLocators.LoadingGif);

    await waitAndClick(await this.auditReports, "Audit Reports");
  }

  async clickingOnCompleteQuotesBuyers() {
    await waitAndClick(await this.completeQuotesBuyers, "CompleteQuotes");
  }

  async clickOnGoButton() {
    await waitAndClick(await this.GobuttonOnCompleteQuotePage, "Complete Quotes Go Button");
  }

  async clickOnViewButton() {

    await pauseBrowser(3000)
    await scrollIntoViewfn(await commLocator.quotesViewBtn)
    await waitAndClick(await commLocator.quotesViewBtn, "view button"); ////first button for westford 3s community

    await switchToNextWindowArray();
    /// in new tab
    await waitAndClick(await commLocator.backButton, "close window button");
    await switchToParentWindow()
    //await switchCloseWindow("BuyerReportPopup");

  }

  async validateCompleteQuoteIsDisplayed() {
    await waitForDisappear(await this.redLoading);
    await expectToBePresent(await homeLocators.CompleteQuoteDiv, "Complete Quote list viewed");
  }

  async clickingOnSetCutoffDate() {
    await waitAndClick(await this.setCutoffDate, "Set Cutoff Date");
  }

  async clickingOnCommissionForms() {
    await waitAndClick(await this.commissionForms, "Commission Forms");
  }

  async clickingOnOpenButtonInCommissionForms() {
    //await waitForDisappear(await homeLocators.LoadingGif)
    if (await (await homeLocators.openProdBtn).isDisplayed())
      await waitAndClick(await homeLocators.openProdBtn, "open button");
    else
      await markTestFailed("Commision form Open button not found")

  }

  async clickingOnCatalogs() {
    await waitAndClick(await this.catalogs, "Catalogs");
  }

  async clickingOnEditButtonInCatalogList() {
    await waitAndClick(await this.editButton2, "Edit button");
  }

  async validateExcludedOfferingIsDisplayed() {
    await expectToBeDisplayed(await this.excludedOffering, "excluded Offering");
  }

  async clickingOnShowProducts() {
    await waitAndClick(await this.showProducts, "Show  Products");
  }

  async clickingOnNewButtonInCatalogList() {
    await waitAndClick(await this.newButton2, "New button");
  }

  async validateCatalogDDIsDisplayed() {
    await expectToBeDisplayed(await this.catalogDD, "catalog Drop Down");
  }

  async clickingOnProductsList() {
    await waitAndClick(await this.productsList, "Products List");
  }

  async clickSearchGoBtn() {
    await waitAndClick(await homeLocators.searchGo, "search Go button");
  }

  async clickingOnImportButtonInProductList() {
    await waitAndClick(await this.importButton, "Import button");
  }

  async validateCatalogImportPage() {

    if (await (await this.catalogImportPage).isDisplayed())
      await expectToBeDisplayed(await this.catalogImportPage, "Catalog Import Page");
    else
      await expectToBeDisplayed(await this.selectedProductLabel, "Global catalog Import Page");

  }

  async clickingOnOpenButtonInProductList() {

    const openButtons = (await homeLocators.openProdBtnCount).length
    if (openButtons > 0) {
      const randInt = randomIntFromInterval(1, openButtons) // 1 to openButtons
      // console.log(openButtons, randInt);

      const webElm = await getWebElement(homeLocators.openProdBtnLoc, randInt)
      //console.log(openButtons, await webElm.isDisplayed());

      await waitAndClick(await webElm, "Open button " + randInt + '/' + openButtons);
      //await waitAndClick(await homeLocators.openProdBtn, "Open button");
      await waitForDisappear(await homeLocators.LoadingGif);
    } else {
      markAPITestFailed("No_Open_Button_Found")
    }
  }

  async validateDataOnSummaryTable() {
    await expectToBeDisplayed(await this.catalogImportPage, "Summary Table Data");
  }

  async clickingOnCostTab() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await pauseBrowser(500);
    await waitAndClick(await this.costTab, "Cost Tab");
  }

  async clickingOnSummaryTab() {

    await waitForDisappear(await homeLocators.LoadingGif)
    await pauseBrowser(500);
    await waitAndClick(await this.summaryTab, "Summary Tab");
  }

  async clickingOnDetailsTab() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await homeLocators.productDetailsTab, "Details Tab");
  }

  async validateDataOnCostTable() {
    await expectToBeDisplayed(await homeLocators.costDataTable, "Cost Table Data");
  }

  async validateDataOnDetailsTable() {
    await expectToBeDisplayed(await homeLocators.catalogImportPage, "Details Table Data");
  }

  async clickingOnNewButtonInProductList() {
    await waitAndClick(await this.newButton, "new product button");
  }

  async clickingOnOpenCommunitiesInProductInfo() {

    await pauseBrowser(3000)
    await waitForDisappear(await homeLocators.LoadingGif)

    // await waitForDisappear(await this.fieldLoading)

    await waitAndClick(await this.productDetailsTab, "Details tab in product info");
    //await pauseBrowser(3000) // required
    // await waitForDisappear(await this.fieldLoading, "fieldLoading")
    await waitForDisplay(await homeLocators.openCommunitiesInDetailsTab, "openCommunitiesInDetailsTab")
    await waitAndClick(await homeLocators.openCommunitiesInDetailsTab, "Open Communities in details tab");
  }

  async clickingOnAnyOpenBuyerScenariosInDetailsTab() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitForDisappear(await this.fieldLoading)

    await waitAndClick(await this.productDetailsTab, "Details tab in product info");
    await waitForDisappear(await this.fieldLoading)
    await waitAndClick(await homeLocators.anyOpenBuyerScenariosInDetailsTab, "any open scenarios in details tab");
  }

  async clickingOnOpenBuyerActiveScenariosInDetailsTab() {
    //    await waitForDisplay(await homeLocators.LoadingGif, "LoadingGif")
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.productDetailsTab, "Details Tab in product info");
    //await waitForDisappear(await this.fieldLoading)
    //await pauseBrowser(3000) // required
    await waitForDisplay(await homeLocators.openBuyerActiveScenariosInDetailsTab, "openBuyerActiveScenariosInDetailsTab")

    await waitAndClick(await homeLocators.openBuyerActiveScenariosInDetailsTab, "open buyer active scenarios in details tab");


  }

  async clickingOnGlobalHDSCatalogSearch() {
    await waitAndClick(await this.globalHDSCatalogSearch, "global catalog search");
  }

  async setValueToStyleNumberTextBox() {
    await sendKeys(await this.styleNumberTextBox, (await this.getData())["stylenumber"], "style Number TextBox");
    await waitAndClick(await this.globalSearchButton, "global search");
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async validateSearchFilterProductsIsDisplayedForSN() {
    await pauseBrowser(10000)  /// 10 sec wait required
    await expectToContainText(await getTextOfElement(await this.styleNumberColumnInTable), (await this.getData())["stylenumber"])
  }

  async setValueToStyleTypeTextBox() {
    await sendKeys(await this.styleTypeTextBox, (await this.getData())["styletype"], "style type");
    await waitAndClick(await this.globalSearchButton, "global search");
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async validateSearchFilterProductsIsDisplayedForST() {
    await pauseBrowser(1000);
    await waitForDisappear(await homeLocators.LoadingGif)

    await (await this.commercialLevelCutLoop).scrollIntoView();
    await expectToBeDisplayed(
      await this.commercialLevelCutLoop,
      "commercial level cut loop"
    );
  }

  async setValueToStyleNameTextBox() {
    await sendKeys(await this.styleNameTextBox, (await this.getData())["stylename"], "style name");
    await waitAndClick(await this.globalSearchButton, "global search");
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async validateSearchFilterProductsIsDisplayedForStyleName() {

    if (await this.styleNameCoumnInTable)
      await expectToContainText(await getTextOfElement(await this.styleNameCoumnInTable), (await this.getData())["stylename"])
    else {
      await markAPITestFailed("styleNameCoumnInTable - not present")
    }
  }

  async setValueToVendorTextBox() {
    await sendKeys(await this.vendorTextBox, (await this.getData())["vendor"], "vendor");
    await waitAndClick(await this.globalSearchButton, "global search");

  }

  async validateSearchFilterProductsIsDisplayedForVendor(vendor) {
    await waitForDisappear(await homeLocators.LoadingGif)

    if (await (await this.arizonaTileLLC.isDisplayed())) {
      await expectToBeDisplayed(await this.arizonaTileLLC, "ARIZONA TILE LLC (11067)");
    } else {
      const vendorNameElm = await getWebElement(await homeLocators.vendorNameStr, vendor)
      await expectToBeDisplayed(await vendorNameElm, vendor);
    }
  }

  async setValueToILGNumberTextBox() {
    await sendKeys(await this.ILGNumber, (await this.getData())["ilgnumber"], "ILG Number");
    await waitAndClick(await this.globalSearchButton, "global search");
    await waitForDisappear(await homeLocators.LoadingGif);
    ;
  }

  async validateILGNumberColumnInTable() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await expectToContainText(await getTextOfElement(await this.ILGNumberColumnInTable), (await this.getData())["ilgnumber"])

  }

  async setValueToProductCategoryTextBox() {
    await sendKeys(await this.productCategory, (await this.getData())["productcategory"], "product Category");
    await waitAndClick(await this.globalSearchButton, "global search button");
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async validateSearchFilterProductsIsDisplayedForPC(prodCat = 'hardwood') {
    await scrollIntoViewfn(await this.hardwood);
    await expectToBeDisplayed(await this.hardwood, "hardwood product search");
  }

  async setValueToColorNameTextBox(colorName = "Tour") {
    await sendKeys(await this.colorNameTextBox, (await this.getData())["colorname"], "colorName");
    await waitAndClick(await this.globalSearchButton, "global search");
    await waitForDisappear(await homeLocators.LoadingGif);
    //await pauseBrowser(1500);
  }

  async validateSearchFilterProductsIsDisplayedForCN() {
    // (await this.colorColumnInTable).scrollIntoView();
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToContainText(await getTextOfElement(await this.colorColumnInTable), (await this.getData())["colorname"])
  }

  async clickingOnproductTypes() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.productTypes, "product Types");
  }

  async clickingOnproductReports() {
    await waitAndClick(await this.productReports, "product Reports");
  }

  async enterStartDate() {
    await sendKeys(await this.startDateBox, "1/1/2022");
    await waitAndClick(await this.downloadReportButton, "download report");
    await pauseBrowser(7000);
  }

  async clickingOnOpenButtonInProductTypes() {
    //await waitForDisappear(await homeLocators.LoadingGif) no loadinggiff reqd
    await waitAndClick(await homeLocators.openProdBtn, "open button");

  }

  async clickingOnViewButtonInProductTypes() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.openViewButton, "View History button");
  }

  async clickingOnNewButtonInProductTypes() {
    await waitAndClick(await this.newButton2, "new button");
  }

  async clickingOnInstallMethods() {
    await waitAndClick(await this.installMethods, "install methods");
  }

  async clickingOnImportExportXLS() {
    await waitAndClick(await this.importExportButton, "Import/Export Button");
    await waitAndClick(await this.importFromXLS, "Import/Export From XLS");
    await pauseBrowser(500);
  }

  async clickingOnExportXLS() {
    await waitAndClick(await this.importExportButton, "Import/Export Button");
    await waitAndClick(await this.exportToXLS, "Export To XLS");
    await pauseBrowser(500);
  }

  async clickingOnOpenButtonInInstallmethods() {
    // await waitForDisappear(await homeLocators.LoadingGif)

    // let loc = homeLocators.openButton3
    await waitAndClick(await homeLocators.openProdBtn, "open button");
  }

  async createNewInstallMethod(productCategory, dt) {

    const rows = dt.hashes();
    // select carpet 
    await selectByTxt(await $("select[name='_ctl0:body:cboProductCategory']"), rows[0].productCategory);
    /// select the first group
    await selectBytheIndex(await $("select[name='_ctl0:body:cboInstallMethodGroup']"), 1)  /// select the first group

    const txtInstallMethodName = rows[0].productCategory + "-" + rows[0].installMethodName + ":" + getDateCurrent() + " " + randomNum()
    await sendKeys(await $("input[name='_ctl0:body:txtInstallMethodName']"), txtInstallMethodName, txtInstallMethodName)

    await sendKeys(await $("input[name='_ctl0:body:txtLaborRate']"), rows[0].laborPremium, "laborPremium")
    await sendKeys(await $("#txtLaborTaxCost"), rows[0].taxCost, "taxCost")

    await scrollIntoViewfn(await $("input[name='_ctl0:body:txtMaterialWasteFactor']"))
    await sendKeys(await $("input[name='_ctl0:body:txtMaterialWasteFactor']"), rows[0].materialWasteFactor, "materialWasteFactor")
    await sendKeys(await $("#tbxLayAngle"), rows[0].layAngle, "layAngle")

    /// click the background image
    if (await (await homeLocators.dmBGPatternBtn).isDisplayed()) {
      await waitAndClick(await homeLocators.dmBGPatternBtn, "background image button")
      await waitAndClick(await homeLocators.btnBG_basketweavemosaic, "btnBG_basketweavemosaic")
    }
    await waitAndClick(await homeLocators.cmdSave, "save button");
    await setSharedStore("txtInstallMethodName", txtInstallMethodName)

    //  consoleLog("2994L " + await getSharedStore("txtInstallMethodName"))
  }

  async deleteInstallMethod(prodCat = 'Carpet', suitability = 'Flooring') {
    // select the product suitability
    await selectByTxt(await homeLocators.cboSuitability, suitability)

    await selectByTxt(await homeLocators.cboViewsdd, prodCat)

    if (await getSharedStore("txtInstallMethodName")) {
      const installMethodDeleteBtn = await getWebElement(await homeLocators.installMethodDeleteBtnStr, await getSharedStore("txtInstallMethodName"))

      await scrollIntoViewfn(await installMethodDeleteBtn)
      await handleAlert("3036L")
      await waitAndClick(await installMethodDeleteBtn, "Install Method Delete Button")

      //  await setSharedStore("installMethodDeleteBtn", await installMethodDeleteBtn)
      await acceptTheAlert()

      await expectNotToBeDisplayed(await installMethodDeleteBtn, "Install Method Delete Button")
    }
  }

  async validateDeletedRecord() {
    if (await getSharedStore("txtInstallMethodName")) {
      const webElm = await getWebElement("//td[normalize-space()='xx']", await getSharedStore("txtInstallMethodName"))
      await expectNotToBeDisplayed(await webElm, await getSharedStore("txtInstallMethodName"))
    } else
      await markAPITestFailed("txtInstallMethodName not found")
  }

  async modifyNewInstallMethodNameOriginal() {

    // consoleLog("3069L " + await getSharedStore("txtInstallMethodName"))

    const installMethodOpenBtn = await getWebElement(await homeLocators.installMethodOpenBtnStr, await getSharedStore("txtInstallMethodName"))

    await pauseBrowser(1000)

    await waitAndClick(await installMethodOpenBtn, "installMethod record Open Button")

    const txtInstallMethodName = (await getSharedStore("txtInstallMethodName")).split(" edt");

    await sendKeysSetValue(await $("input[name='_ctl0:body:txtInstallMethodName']"), txtInstallMethodName[0], "InstallMethodName")
    await setSharedStore("txtInstallMethodName", txtInstallMethodName[0])

    await selectBytheIndex(await $("select[name='_ctl0:body:cboInstallMethodGroup']"), 1)  /// select the first

    if (await (await $("#tbxLayAngle").isDisplayed()))
      await sendKeys(await $("#tbxLayAngle"), 90, "layAngle")

    await waitAndClick(await homeLocators.cmdSave, "save button");

  }

  async modifyNewInstallMethodName(prodCat, suitability, installStr) {
    // select the product suitability
    await selectByTxt(await homeLocators.cboSuitability, suitability)
    // select the product category
    await selectByTxt(await homeLocators.cboViewsdd, prodCat)

    const installMethodOpenBtn = await getWebElement(await homeLocators.installMethodOpenBtnStr, await getSharedStore("txtInstallMethodName"))

    await scrollIntoViewfn(await installMethodOpenBtn)
    await waitAndClick(await installMethodOpenBtn, "Install Method information Open Button")

    //consoleLog("3002L " + installStr)

    if (installStr === "name") {
      const txtInstallMethodName = await getSharedStore("txtInstallMethodName") + " edt" + randomNum()
      await sendKeysSetValue(await $("input[name='_ctl0:body:txtInstallMethodName']"), txtInstallMethodName, "InstallMethodName textbox")
      await setSharedStore("txtInstallMethodName", txtInstallMethodName)

    } else {
      await selectBytheIndex(await $("select[name='_ctl0:body:cboInstallMethodGroup']"), 2)  /// select the second group
      if (await (await $("#tbxLayAngle").isDisplayed()))
        await sendKeys(await $("#tbxLayAngle"), 90, "layAngle")
    }
    /// click the background image
    if (await (await homeLocators.dmBGPatternBtn).isDisplayed()) {
      await waitAndClick(await homeLocators.dmBGPatternBtn, "background image button")
      await waitAndClick(await homeLocators.btnBG_chevron, "btnBG_chevron")
    }

    await waitAndClick(await homeLocators.cmdSave, "save button");
  }

  async storeInstallMethodGridId(str = "") {
    // if (await urlContainStr("/ProductManagement/InstallMethods.aspx")) {
    const installMethodGridTxtElm = await getWebElement(await homeLocators.installMethodGridTxtStr, await getSharedStore("txtInstallMethodName"))

    const installMethodGridTxt = await getTextOfElement(await installMethodGridTxtElm)
    await expectToBeNotEmpty(await installMethodGridTxt, "installMethodGrid")

    if (str === "a") {
      await setSharedStore("installMethodGridId_org", await installMethodGridTxt)
      await setSharedStore("installMethodGridId", await installMethodGridTxt)
    } else
      await setSharedStore("installMethodGridIdNew", await installMethodGridTxt)

    // consoleLog("3051L installMethodGridId: " + installMethodGridTxt)

  }

  async validateNewInstallMethodGrid() {
    await expectToNotBeEqual(await getSharedStore("installMethodGridIdNew"), await getSharedStore("installMethodGridId"))
  }

  async validateOrgInstallMethodGrid() {
    await expectToBeEqual(await getSharedStore("installMethodGridIdNew"), await getSharedStore("installMethodGridId_org"))
  }

  async clickingOnNewButtonInInstallMethods() {
    await waitAndClick(await this.newButton2, "new button");
  }

  async clickingOnViewButtonInInstallmethodsEDitorPage() {
    await waitAndClick(await this.viewButton, "view button");
    await pauseBrowser(500);
  }

  async clickOnServiceOfferingInInstallMethods(ServiceOffering) {
    if (ServiceOffering == "Counter & Wall") {
      await waitAndClick(await this.IMCounterAndWall, "IM Counter And Wall");
    } else if (ServiceOffering == "Flooring") {
      await waitAndClick(await this.IMFlooring, "IM Flooring ");
    }
  }

  async clickingOnEditButtonInInstallMethodsForFlooring() {
    await waitAndClick(await this.editButton2, "edit button");
  }

  async validateInstallMethodPageDisplayedInEditMode() {
    await expectToBeDisplayed(await this.updateButton, "Install Method Page  In Edit Mode");
  }

  async validateFlooringLaborRateHistoryDisplayed() {
    await expectToBeDisplayed(await this.verifyViewHistoryButton, "Flooring Labor Rate History");
  }

  async validateImportExportModalDisplayed() {
    await expectToBeDisplayed(
      await this.verifyImportExportModal,
      "Flooring Labor Rate History pop"
    );
  }

  async clickingOnEditButtonInInstallMethodsForCW() {
    await waitAndClick(await this.editButton2, "edit button");
  }

  async clickingOnDeleteButtonInInstallMethodsForCW() {
    await handleAlert("3167");
    await waitAndClick(await this.deleteButton2, "delete button");
  }

  async validateConfirmationDialogIsDisplayed() {
    await handleAlert("3172")
    await acceptTheAlert();
    allureReporter.addStep("alert/confirmation dialog is displayed");
  }

  async clickingOnDeleteButtonInInstallMethodsForFlooring() {
    await waitAndClick(await this.deleteButton2, "delete button");
    await pauseBrowser(500);
  }

  async clickingOnDCCommunities() {
    await waitAndClick(await this.DCCommunities, "DC Communities");
  }

  async clickingOnOpenButtonInDCCommunities() {
    await waitForDisappear(await homeLocators.LoadingGif);
    //this.searchCommunity("Westford 3s PH 2")
    await waitAndClick(await this.openButton2, "open button");
  }

  async clickingOnCommissionFormDC() {
    await waitAndClick(await this.commissionFormDC, "commission Form DC");
  }

  async clickingOnHomesiteSetupDC() {
    await waitAndClick(await this.homesiteSetupDC, "homesite Setup DC");
  }

  async clickingOnNewButtonInHomesites() {
    await waitAndClick(await this.newButton2, "new button");
  }

  async valiadateUnsavedChangesIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif)

    if (await (await this.unsavedChangesDiv).isDisplayed())
      await expectToBeDisplayed(await this.unsavedChangesDiv, "unsaved changes message");
  }

  async clickingOnEditButtonInHomesites() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.editButton2, "edit button");
  }

  async clickingOnBuyersDC() {

    if (await (await this.buyersDC).isDisplayed()) {
      await (await this.buyersDC).scrollIntoView();
      await waitAndClick(await this.buyersDC, "DC buyers link");
    } else
      await markAPITestFailed("Buyers link not displayed")
  }

  async clickDesignScNewbtn() {
    await waitAndClick(await this.DesignScNewbtn, "New Design Scenario button");
  }

  async clickFlooringDesignScenario() {
    //await pauseBrowser(32000)
    await waitAndClick(await this.flooringScenarioListLink, "flooring DesignScenario Link")
  }

  async clickOpenButtonforActive() {
    await waitAndClick(await homeLocators.openActiveAnc, "open button for active");
  }

  async openActiveModule() {
    await waitAndClick(await homeLocators.openActiveButton, "open button for active");
  }

  async validateErrorMsg(showMsg, service = "CW") {
    if (service === "CW") {
      if (showMsg)
        await expectToBeDisplayed(await homeLocators.uRedmsg, "cannot edit selections red message for CW");
      else
        await expectNotToBeDisplayed(await homeLocators.uRedmsg, "error message");
    } else {
      if (showMsg)
        await expectToBeDisplayed(await homeLocators.redUserMessage, "cannot edit selections red message for Flooring");
      else
        await expectNotToBeDisplayed(await homeLocators.redUserMessage, "error message");
    }
  }

  async getScenarioId() {
    const qryParam = await getIdsfromQueryParams(await getTheURL())
    await setSharedStore("targetScenerioId", qryParam)
    consoleLog("targetScenerioId: " + await getSharedStore("targetScenerioId"))
    await markAPITestPassed("targetScenerioId: " + await getSharedStore("targetScenerioId"))
  }

  async clickingOnNewButtonInBuyerListPage() {
    await waitAndClick(await this.newButton2, "new button");
  }

  async setValueToSerchBoxBuyers(Buyer_Name, Community_Name) {
    await this.searchCommunity(Community_Name);
    await waitForDisappear(await homeLocators.LoadingGif)

    let loc = homeLocators.openButton3.replace('Westford 3s PH 2', Community_Name)
    await waitAndClick(await $(`${loc}`), "open button");
  }

  async searchCommunity(Community_Name = "") {

    await sendKeys(await homeLocators.searchBox, Community_Name, "communities search box");
    await waitAndClick(await this.searchGo, "Search Go button");
  }


  async searchCommunityAndOpen(Community_Name = "") {

    await sendKeys(await homeLocators.searchBox, Community_Name, "communities search box");
    await waitAndClick(await this.searchGo, "Search Go button");

    await this.clickingOnOpenButtonInDCCommunities();
  }
  async setStatusValueToBuyers(communityName, buyerStatus) {

    // if ((process.env.ENV).trim() == "DMH")
    //   communityName = "Westford"

    await this.searchPendingCommunity(buyerStatus, communityName);

    //await waitAndClick(await $`(//td[text()='${communityName}'])[1]/preceding-sibling::td/a`, "open button");  
    // let loc = (await commLocator.CWstructureAreaName).replace('xx', i);
    //~ this.CWstructureAreaName = await getTextOfElement(await $(`${loc}`))

    let loc = homeLocators.openButton3.replace('Westford 3s PH 2', communityName)
    //await (await homeLocators.nextPageButton).waitForDisplayed()

    if (await (await $(`${loc}`)).isDisplayed()) {
      await waitAndClick(await $(`${loc}`), "open button");
    } else if (await (await homeLocators.nextPageButton).isDisplayed()) {// go to next page
      await waitAndClick(await homeLocators.nextPageButton, "nextPageButton")
      if (await (await $(`${loc}`)).isDisplayed()) {
        await waitAndClick(await $(`${loc}`), "open button");
      }
    }
  }

  async searchPendingCommunity(buyerStatus, communityName) {

    await selectByTxt(await this.buyerStatusDD, buyerStatus, "Status dropdown");
    await pauseBrowser(250); // 

    await sendKeys(await this.searchBox, communityName, "search Box Buyers");

    await waitAndClick(await this.searchGo, "Search Go");
  }

  async clickingOnMonthlyPaymentButton() {
    await (await this.monthlyPaymentButton).scrollIntoView();
    await waitAndClick(await this.monthlyPaymentButton, "monthly payment button");

    await switchToNextWindowArray();
    await switchToParentWindow()

    //await switchToNewWindow("/dc__loan_values.aspx");

  }

  async validateMonthlyPaymentWindowIsDisplayed() {
    await closePageWindowUrl("dc__loan_values");
  }

  async clickingOnAddAdditionalBuyerButton() {
    await (await this.addAdditionalBuyerButton).scrollIntoView();
    await waitAndClick(await this.addAdditionalBuyerButton, "additional buyer button");
  }

  async clickingOnUpdateCostsButton() {
    await (await this.updateCostsButton).scrollIntoView();
    await waitAndClick(await this.updateCostsButton, "update costs button");
  }

  async clickingOnUpdateCostsPopUpIsDisplayed() {
    await expectToBeDisplayed(await this.updateCostsPopUp, "update cost popup");
  }

  async clickingOnService_Offering(Service_Offering) {
    if (Service_Offering == "Flooring") {
      await (await this.viewQuoteButtonFlooring).scrollIntoView();
      await waitAndClick(
        await this.viewQuoteButtonFlooring,
        " view quote button for flooring"
      );
    } else if (Service_Offering == "Counter & Wall") {
      await (await this.viewQuoteButtonCW).scrollIntoView();
      await waitAndClick(
        await this.viewQuoteButtonCW,
        " view quote button for counter and wall"
      );
    } else if (Service_Offering == "Lifestyle Options") {
      await (await this.viewQuoteButtonLo).scrollIntoView();
      await waitAndClick(
        await this.viewQuoteButtonLo,
        " view quote button for Lifestyle options"
      );
    }
    await pauseBrowser()
    await waitForDisappear(await homeLocators.LoadingGif, "processing")

  }

  async clickingOnFirstTracerDiagram() {

    if (await (await this.firstTracerDiagram).isDisplayed())
      await waitAndClick(await this.firstTracerDiagram, "first tracer diagram");
    else
      await waitAndClick(await this.firstTracerDiagram1, "!st tracer diagram");

    //switchToNewWindow("/dc__floorplan_viewer.aspx?subscriberID=75&quoteid=502463&roomGraphID=152429");
    // await this.closeTracerDiagrm();
  }

  async closeTracerDiagrm() {
    await pauseBrowser();
    //await expectToHaveTitle('Floor Plan Diagram Tracer');
    await closePageWindow("Floor Plan Diagram Tracer", true); //switch to new window with page title

    await pauseBrowser(500);
    await browser.newWindow(await browser.getUrl())
  }

  async clickingOnCurrentQuoteLinkfor(Service_Offering) {
    if (Service_Offering == "Flooring") {
      await (await this.flooringQuoteLink).scrollIntoView();
      await waitAndClick(await this.flooringQuoteLink, "flooring quote link");
    } else if (Service_Offering == "Counter & Wall") {
      await (await this.CWQuoteLink).scrollIntoView();
      await waitAndClick(await this.CWQuoteLink, "CW quote link");
    } else if (Service_Offering == "Lifestyle Options") {
      await (await this.LOQuotedLink).scrollIntoView();
      await waitAndClick(await this.LOQuotedLink, "LO quote link");
    }
  }

  async clickingOnScenarioList(Service_Offering) {
    if (Service_Offering == "Flooring") {
      await (await this.scenarioListFl).scrollIntoView();
      await waitAndClick(await this.scenarioListFl, "scenario list  flooring");
    } else if (Service_Offering == "Counter & Wall") {
      await (await this.scenarioListCW).scrollIntoView();
      await waitAndClick(await this.scenarioListCW, "scenario list counter & wall");
    } else if (Service_Offering == "Lifestyle Options") {
      await (await this.scenarioListLo).scrollIntoView();
      await waitAndClick(await this.scenarioListLo, "scenario list   lifestyle options");
    }
  }

  async clickingOnNewButtonInFlooringScenarioList() {
    await waitAndClick(await this.newButton2, "new button");
  }

  async validateFlooringSelectorPage() {
    await pauseBrowser(500);
    (await this.FlSelectorPageHeading).scrollIntoView({ block: "start" });
    await expectToBeDisplayed(
      await this.FlSelectorPageHeading,
      " Fl Selector Page Heading"
    );
  }

  async clickingOnOpenButtonInActiveService_OfferingDS() {
    await waitAndClick(await homeLocators.openActiveAnc, "open button");
    await waitForDisappear(await homeLocators.LoadingGif)
  }

  async clickOpenButtonCWService_OfferingDS() {
    await waitAndClick(await this.openButton, "open button");
    await waitForDisappear(await homeLocators.LoadingGif)

  }

  async clickOnOpenButtonInActiveFlooringService() {
    await waitAndClick(await this.openButton_DS, "open Design Scenerio button");
  }

  async clickingOnSelectionsFl_DC() {
    await waitAndClick(await this.selectionsFl, "selections flooring");
  }

  async clickingOnPrintPriliminaryQuoteBtn(Service_Offering) {
    if (Service_Offering == "Counter & Wall") {
      await waitAndClick(
        await this.printPriliminaryQuoteBtnCW,
        " print Priliminary Quote button for CW"
      );
    } else {
      await waitAndClick(
        await this.printPriliminaryQuoteBtn,
        "print  priliminary quote button"
      );
    }
  }

  async clickingOnCalculatorBreakdownReportButtonForFlooring() {
    await waitAndClick(await this.calculatorBreakdownReportButton, "calculator Breakdown Report Button");
  }

  async clickingOnFirstTracerDiagramForBuyers() {
    if (await (await this.firstTracerDiagram).isDisplayed())
      await waitAndClick(await this.firstTracerDiagram, "first tracer diagram link");
    else
      await waitAndClick(await this.firstTracerDiagram1, "1st tracer diagram link");
    //await pauseBrowser(2000);
  }

  async closeTheWindowusingEscape(window) {
    await closeTheWindow();
  }

  async closeTheWindow(window) {
    await closePageWindow(window);
  }

  async validatePageTitle(key) {
    switch (key) {
      case "Floor Plan Diagram Tracer":

        try {
          const handles = await browser.getWindowHandles();
          consoleLog("3496L: " + handles)

          if (handles.length > 1) {
            // await browser.switchWindow(handles[1]);
            await pauseBrowser(3000)  // pause is required - verified
            if (await isAlertPresent()) {
              //  console.log('in alert territory .......')
              // await pauseBrowser(3000)  // pause is required - verified

              await browser.acceptTheAlert();
              await browser.closeWindow();
              allureReporter.addStep("Floor Plan Diagram Image Not Loaded, Alert text: " + await browser.getAlertText(), "failed");
            }
            else {
              consoleLog("3510L " + handles[1])
              await browser.switchWindow(handles[1]);

              await waitForDisplay(await this.floorImage, "floor image")
              await closePageWindow()
              allureReporter.addStep("Floor Plan Diagram Image Loaded", "passed");
            }
            await browser.switchWindow(handles[0]);

          }
          else {
            allureReporter.addStep("Floor Plan Diagram Image Not Loaded, error.message " + error.message, "failed");
          }
        }
        catch (error) {
          allureReporter.addStep("Floor Plan Diagram Image Not Loaded, error.message " + error.message, "failed");

        }

        break;

      default:
        console.log("case key-------------------- " + key)
        break;
    }
  }

  async validateImageLoaded(pageTitle, isImgCount = true) {
    await pauseBrowser(12000)

    if (await (await homeLocators.loadingData).isDisplayed({ timeout: 4000 })) {
      consoleLog("3542L:" + (await homeLocators.loadingDataCnt).length)
      await waitForDisappear(await homeLocators.loadingData, "Loading Data")
    }
    let imgCount = 0;
    // print all image sources
    for await (const img of await homeLocators.fpImgSrcArr) {
      // console.log(await img.getAttribute('src'))
      imgCount = imgCount + 1;
    }
    consoleLog("img-count " + imgCount)

    await expectToBeDisplayed(await homeLocators.fpImgSrc, pageTitle + " image")

    if (isImgCount) {
      const imgcount = (await homeLocators.fpImgSrcArr).length

      await expectToBeGreaterThanZero(await imgcount, "floorplan image-count " + imgCount)
    }

  }

  async clickingOnRoomLink(roomName) {
    if (roomName == "Whole House Carpet") {
      await waitAndClick(await this.wholeHouseCarpet, "whole house carpet");
    } else if (roomName == "diningroom") {
      await waitAndClick(await this.diningroomLink, "dining room Link");
    }
  }

  async clickingOnTabInRoomEditor(Tab) {
    if (Tab == "Additional Items") {
      await waitAndClick(await this.addlItemsTab, "additional items tab");
      await pauseBrowser(500);
    } else if (Tab == "Adjustments") {
      await waitAndClick(await this.adjustmentsTab, "adjustments tab");
      await pauseBrowser(500);
    } else if (Tab == "Modify Flooring Selection") {
      await waitAndClick(
        await this.modifyFlooringSelectionTab,
        " modify flooring selection tab"
      );
      await pauseBrowser(500);
    } else if (Tab == "Room Standards") {
      await waitAndClick(await this.roomStandardsTab, "room standards tab");
      await pauseBrowser(500);
    } else if (Tab == "Flooring Extras") {
      await waitAndClick(await this.flooringExtrsaTab, "flooring Extras tab");
      await pauseBrowser(500);
    }
  }

  async validatePanelForTabIsDisplayed(Tab) {
    if (Tab == "Additional Items") {
      await expectToBeDisplayed(await this.addlItemsPanel, "addl items panel");
    } else if (Tab == "Adjustments") {
      await expectToBeDisplayed(await this.adjustmentListPanel, "adjustment List Panel");
    } else if (Tab == "Modify Flooring Selection") {
      await expectToBeDisplayed(
        await this.modifyFlooringSelectionPanel,
        " modify Flooring Selection Panel"
      );
    } else if (Tab == "Room Standards") {
      await expectToBeDisplayed(await this.roomStandardsPanel, "room Standards Panel");
    } else if (Tab == "Flooring Extras") {
      await expectToBeDisplayed(await this.flooringExtrasPanel, "flooring Extras Panel");
    }
  }

  async clickingOnAddNewItemBtn() {
    await waitAndClick(await this.addNewItemBtn, "add new item button");
  }

  async validateAddlItemsEditorFieldIsDisplayed() {
    await expectToBeDisplayed(await this.addlItemsEditorField, "addl items editor field");
  }

  async clickingOnCancelButtonInAddlItemsTab() {
    await waitAndClick(await this.cancelButton2, "cancel button");
  }

  async validateAddlItemsEditorFieldIsNotDisplayed() {
    await expectNotToBeDisplayed(
      await this.addlItemsEditorField,
      "addl items editor field"
    );
  }

  async clickingOnAddNewAdjustmentBtn() {
    await waitAndClick(await this.addNewAdjustmentBtn, "add new adjustment button");
  }

  async validateAdjustmentEditorFieldIsDisplayed() {
    await expectToBeDisplayed(await this.adjustmentEditorField, "adjustment editor field");
  }

  async clickingOnCancelBtnInAdjustments() {
    await waitAndClick(await this.cancelButton2, "cancel button in adjustments");
  }

  async validateAdjustmentEditorFieldIsNotDisplayed() {
    await expectNotToBeDisplayed(
      await this.adjustmentEditorField,
      "adjustment editor field"
    );
  }

  async clickingOnSelectFromProductListButton() {
    await waitAndClick(await this.selectFromProductListButton, "select from product list");
  }

  async validateProductSearchModalIsDisplayed() {
    await expectToBeDisplayed(await this.productSearchModal, "product search modal");
  }

  async clickingOnGoButtonInRoomEditor() {
    await waitAndClick(await this.goButton, "go button in room editor");
  }

  async clickingOnProductInProductSearchModal() {
    let text = await (await this.productInProductSearchModal).getText();

    await waitAndClick(await this.productInProductSearchModal, "product in product search modal");
    await waitAndClick(await this.applyBtn, "apply button");
    await pauseBrowser(1000);

    await expectToContainText(text, await (await this.selectedProductLabel).getText());

    //  assertEquals(text, await (await this.selectedProductLabel).getText());
  }

  // async validateSelectedProductInTheFlooringRoomEditorPage() {
  //   let text = await (await this.selectedProductLabel).getText();
  //   expect(text).to.beEqual(productName);
  // }

  async clckingOnCopyBtnInCWScenarioPage() {
    await waitAndClick(await this.copyButton, "copy button in CW scenario");
  }

  async validateCopyDesignScenario() {
    await expectToBeDisplayed(await this.copyDesignScenario, "copy design scenario in CW");
  }

  async clickingOnNewBtnInCWScenarioListPage() {
    await waitAndClick(await this.NewBtn3, "New button in CW scenario");
  }

  async valiadteCreateNewScenarioModalIsDisplayed() {
    await expectToBeDisplayed(await this.createNewScenario, "Create new scenario in CW");
  }

  async clickingOnViewLatestQuoteBtnInScenarioListPage(Service_Offering) {
    if (Service_Offering == "Lifestyle Options") {
      await waitAndClick(
        await this.viewLatestQuoteBtnInLO,
        "View latest quote in Lifestyle Options"
      );
    } else {
      await waitAndClick(
        await this.viewLatestQuoteBtn,
        "view latest quote button in   scenario list page"
      );
    }
  }

  async clickingOnViewQuoteHistoryButton(Service_Offering) {
    if (Service_Offering == "Lifestyle Options") {
      await waitAndClick(
        await this.viewQuoteHistoryLO,
        " View quote  history in Lifestyle Options"
      );
    } else if (Service_Offering == "Counter & Wall") {
      await waitAndClick(
        await this.viewQuoteHistoryCW,
        " View quote history in Counter & Wall"
      );
    } else if (Service_Offering == "Flooring") {
      await waitAndClick(await this.viewQuoteHistoryFl, "View quote history in Flooring");
    }
  }

  async validateQuoteHistoryDialogBox(Service_Offering) {

    //console.log('service--------------- ' + Service_Offering)

    if (Service_Offering == "Flooring") {
      await expectToBeDisplayed(await this.flooringQuoteHistory, "flooring Quote History");
    } else if (Service_Offering == "Counter & Wall") {
      await expectToBeDisplayed(await this.CWQuoteHistory, "counter wall Quote History");
    } else if (Service_Offering == "Lifestyle Options") {
      await expectToBeDisplayed(await this.LOQuoteHistory, "LO Quote History");
    }
  }

  async clickingOnReportTypeInReportsPage(Report_Type) {
    await waitAndClick(await this.getReportType(Report_Type), Report_Type);
  }

  async clickingOnQuoteHistoryDialogBox() {
    await waitAndClick(await this.viewButton, "view button");
  }

  async clickingOnStandardAreaCW() {
    await waitAndClick(await this.standardArea, "standard area CW");
    await waitForDisappear(await homeLocators.LoadingGif)
  }

  async clickingOnChangeLayoutBtn() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.changeLayoutBtn, "change layout button");
  }

  async validateChangeLayoutModalIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await expectToBeDisplayed(await this.changeLayoutModal, "change layout modal");
  }

  async clickingOnSelectGroutBtn() {
    await waitAndClick(await this.selectGroutBtn, "select grout button");
  }

  async validateSelectGroutModalIsDisplayed() {
    await expectToBeDisplayed(await this.selectGroutModal, "select grout modal");
  }

  async clickingOnOptionalDesignFeatureBtn() {

    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.optionalDesignFeatureBtn, "optional design feature button");
  }

  async validateOptionalDesignFeaturesModal() {
    await expectToBeDisplayed(await this.optionalDesignFeaturesModal, "optional design feature modal");
  }

  async clickingOnSpecialityItemsBtn() {
    await waitAndClick(await this.specialityItemsBtn, "speciality items button");
  }

  async validateSpecialityItemsModalIsDisplayed() {
    await expectToBeDisplayed(await this.specialityItemsModal, "speciality items modal");
  }

  async clickingOnExtrasBtn() {
    await waitAndClick(await this.extrasBtn, "extras button");
  }

  async validateExtrasModalIsDisplayed() {
    await expectToBeDisplayed(await this.extrasModal, "Extras modal");
  }

  async clickingOnAdjustmentsBtn() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.adjustmentsBtn, "adjustments button");
  }

  async validateAdjustmentsModalIsDisplayed() {
    await expectToBeDisplayed(await this.adjustmentsModal, "adjustments modal");
  }

  async clickingOnRequiredDesignFeaturesSearch() {
    await waitAndClick(
      await this.requiredDesignFeaturesSearch,
      "required design features search"
    );
  }

  async validateSearchProductsModalIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToBeDisplayed(await this.searchProductsModal, "search products modal");
  }

  async validateSuitabilitynCatIsDisabled() {
    await expectToBeDisabled(await homeLocators.cboFlooringCategories, "cboFlooringCategories")
  }

  async clickingOnCommunitiesCMLink() {

    //if (!(await urlContainStr("dm__standard_product_editor"))) {
    //await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await this.communitiesCM, "communities link in Community Management");
    //}
  }

  async searchAndOpenCommunity(communityName) {


    if (!(await urlContainStr("dm__standard_product_editor"))) {

      consoleLog('searchAndOpenCommunity() getSharedStore("commTitleSmall"): ' + await getSharedStore("commTitleSmall"));
      const strComm = await getSharedStore("commTitleSmall");

      if (strComm) {
        await sendKeys(await this.searchBox, strComm, strComm);
      }
      else {
        const dayMonth = getDateMonth()  // get the community created today using copyUtility
        await sendKeys(await this.searchBox, dayMonth, dayMonth);
      }

      await waitAndClick(await this.searchGo, "search go");

      if (await (await homeLocators.openButton2west).isDisplayed())
        await waitAndClick(await homeLocators.openButton2west, "open button");
      else {
        // await sendKeysSetValue(await this.searchBox, getReqdMonthShort());
        // await waitAndClick(await this.searchGo, "search go");
        const elmObj = await this.openButtonRandomly();
        await waitAndClick(elmObj.webElm, "open button " + elmObj.randInt);
      }
      if (!strComm)
        await setSharedStore("commTitleSmall", await getTextOfElement(await homeLocators.commTitleSmall))

      await this.CWSuppressionDeactivate()
    }
  }

  async communitiesSearchBox(communityName = "Westford 3s PH 2") {

    if (!(await urlContainStr("dm__standard_product_editor"))) {

      // if ((process.env.ENV).trim() == "DMH")
      //   communityName = "Westford"

      await sendKeys(await this.searchBox, communityName, "communityName");

    }

    await waitAndClick(await this.searchGo, "search go");
    //await waitForDisappear(await homeLocators.LoadingGif);
    // if (strComm)
    //   await expectToBeDisplayed(await $(`//td[normalize-space()='${strComm}']`), strComm)

    if (communityName != "Westford 3s PH 2") {
      const elmObj = await this.openButtonRandomly();
      await waitAndClick(elmObj.webElm, "open button " + elmObj.randInt);
    } else {
      await waitAndClick(await homeLocators.openButton2, "open button");
    }

    // if (!strComm)
    //   await setSharedStore("commTitleSmall", await getTextOfElement(await homeLocators.commTitleSmall))

    await this.CWSuppressionDeactivate()

  }

  async setValueToCommunitiesSearchBox(communityName = "") {

    /// temp only to validate the test
    //await setSharedStore("commTitleSmall", "dnea_26Feb Westford_3s_PH_2")

    if (!(await urlContainStr("dm__standard_product_editor"))) {
      const strComm = await getSharedStore("commTitleSmall")
      consoleLog('3662L commTitleSmall: ' + strComm);

      if (strComm)
        await sendKeys(await this.searchBox, strComm, "communityName");
      else {
        // if ((process.env.ENV).trim() == "DMH")
        //   communityName = "Westford 3s PH 2"
        await sendKeys(await this.searchBox, communityName, "communityName");
      }

      await waitAndClick(await this.searchGo, "search go");
      //await waitForDisappear(await homeLocators.LoadingGif);
      if (strComm)
        await expectToBeDisplayed(await $(`//td[normalize-space()='${strComm}']`), strComm)

      await this.clicktheOpenButton(communityName);

      if (!strComm)
        await setSharedStore("commTitleSmall", await getTextOfElement(await homeLocators.commTitleSmall))

      await this.CWSuppressionDeactivate()
    }
  }

  async clicktheOpenButton(communityName) {
    if (communityName != "Westford 3s PH 2") {
      const elmObj = await this.openButtonRandomly();
      await waitAndClick(elmObj.webElm, "open button " + elmObj.randInt);
    } else {
      await waitAndClick(await homeLocators.openButton2, "open button");
    }
  }

  async CWSuppressionDeactivate() {
    if (await isElmDisplayed(await commLocator.CWSuppressionDiv)) {
      await waitAndClick(await commLocator.CWSuppressionDeactivateBtn, "CWSuppressionDeactivateBtn");
      await expectToBeDisplayed(await commLocator.CWSuppressionActivateBtn, "CWSuppressionActivate Button")
    } else {
      // console.log("CW_Suppression alert not displayed -------------")
    }
  }

  async getCommID() {
    this.commID = (await getTheURL()).replace(/\D/g, ""); // 3590
    await setSharedStore("commID", this.commID);
  }

  async setValueToCommunitiesSearchBoxCopy(copyComm) {


    const cpComm = await getSharedStore("CommunityName")
    consoleLog("copyComm: " + copyComm + " |  cpComm: " + cpComm)
    if (cpComm) {
      //await this.setValueToCommunitiesSearchBox(cpComm);
      await this.searchCommunity(cpComm);
      await this.clickingOnFirstBuildersCM()
    }
    else
      await this.setValueToCommunitiesSearchBox(copyComm);

  }

  async clickingOnCommunityTab(CommunityTab) {
    await waitAndClick(await this.getCommunityTab(CommunityTab), CommunityTab);
    await pauseBrowser(500);
  }

  async validatePanelForCommunityTabIsDisplayed(CommunityPanel, CommunityTab) {
    if (CommunityTab == "Community Setup") {
      await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);

    } else if (CommunityTab == "Report Setup") {
      await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);

    } else if (CommunityTab == "Email Setup") {
      await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);
    } else if (CommunityTab == "Calculation Setup") {
      await expectToBeDisplayed(await this.getCommunityPanel2(CommunityPanel), CommunityPanel);
    } else if (CommunityTab == "Contact Setup") {
      await expectToBeDisplayed(await this.getCommunityPanel3(CommunityPanel), CommunityPanel);
    } else if (CommunityTab == "Service Offerings") {
      await expectToBeDisplayed(await this.getCommunityPanel2(CommunityPanel), CommunityPanel);
    }
  }

  async storeCommData(CommunityTab) {

    try {
      if (CommunityTab == "Community Setup") {

        this.commName = await getValueOfElement(await commLocator.txtCommunityName)
        await setSharedStore('txtCommunityName', this.commName)
        console.log("txtCommunityName -------- : " + this.commName)

        this.txtDateOpened = await getValueOfElement(await commLocator.txtDateOpened)
        await setSharedStore('txtDateOpened', this.txtDateOpened)

      } else if (CommunityTab == "Report Setup") {
        if (await isElmExisting(await commLocator.txtFlooringSelectorDisclosure))
          await expectToBePresent(await commLocator.txtFlooringSelectorDisclosure, "floor setup txtFlooringSelectorDisclosure")

      } else if (CommunityTab == "Email Setup") {
        //await expectToBePresent(await communityLocators.txtEmailSubjectForBuyerReports, "txtEmailSubjectForBuyerReports")
        //await expectToBePresent(await communityLocators.txtEmailTemplateForBuyerReports, "txtEmailTemplateForBuyerReports")
      } else if (CommunityTab == "Calculation Setup") {
        this.txtFlooringMargin = await getValueOfElement(await commLocator.txtFlooringMargin)
        await setSharedStore("txtFlooringMargin", this.txtFlooringMargin)

        if (await elmIsChecked(await commLocator.optCWCalculationType__GrossProfit)) {
          this.optCWCalculationType__GrossProfit = true
          await setSharedStore("optCWCalculationType__GrossProfit", this.optCWCalculationType__GrossProfit)
        }
        this.txtCWMargin = await getValueOfElement(await commLocator.txtCWMargin)
        await setSharedStore("txtCWMargin", this.txtCWMargin)
        this.txtFlooringBP = await getValueOfElement(await commLocator.txtFlooringBP)
        await setSharedStore("txtFlooringBP", this.txtFlooringBP)

      } else if (CommunityTab == "Contact Setup") {
        await expectToBePresent(await commLocator.grdContactscboContact, "txtEmailSubjectForBuyerReports")

      } else if (CommunityTab == "Service Offerings") {

        this.ddlServiceOfferingIsRequired_CW = await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_CW)
        await setSharedStore("ddlServiceOfferingIsRequired_CW", this.ddlServiceOfferingIsRequired_CW)

        this.ddlServiceOfferingIsRequired_Fl = await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_Fl)
        await setSharedStore("ddlServiceOfferingIsRequired_Fl", this.ddlServiceOfferingIsRequired_Fl)

        this.ddlServiceOfferingIsRequired_LO = await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_LO)

        await setSharedStore("ddlServiceOfferingIsRequired_LO", this.ddlServiceOfferingIsRequired_LO)

        if (elmIsChecked(await commLocator.chkUseHDS_CW)) {
          this.chkUseHDS_Fl = true;
          await setSharedStore("chkUseHDS_CW", this.chkUseHDS_Fl)
        }
        if (elmIsChecked(await commLocator.chkUseHDS_Fl)) {
          this.chkUseHDS_Fl = true
          await setSharedStore("chkUseHDS_Fl", this.chkUseHDS_Fl)
        }

      }
    } catch (error) {

    }
  }

  async storeStandardSetup() {
    await waitAndClick(await commLocator.standardsSetupLink, "StandardsSetup link")

    await waitAndClick(await commLocator.flooring_tab, "flooring_tab");

    await this.stroreflrStandardsValues();

    await waitAndClick(await commLocator.cw_tab, "cw_tab");

    await this.storeCWTilesValues()

    await waitAndClick(await commLocator.edge_tab, "edge_tab");
    await this.storeEdgeTypeValues();

  }

  async compareStandardSetup() {
    await waitAndClick(await commLocator.standardsSetupLink, "StandardsSetup link")

    await waitAndClick(await commLocator.flooring_tab, "flooring_tab");

    await this.compareflrStandardsValues();

    await waitAndClick(await commLocator.cw_tab, "cw_tab");

    await this.compareCWTilesValues()

    await waitAndClick(await commLocator.edge_tab, "edge_tab");
    await this.compareEdgeTypeValues();

  }

  async storeCnWDetailsAreas() {

    await this.openCWDetailsPage();

    await scrollIntoViewfn(await commLocator.CW19Bath2);
    await setSharedStore("CW19Bath2Areas", await getTextOfElement(await commLocator.CW19Bath2Areas))

    await setSharedStore("CW19Bath2SumAllowance", await getTextOfElement(await commLocator.CW19Bath2SumAllowance))
    await setSharedStore("CW19Bath2StdProducts", await getTextOfElement(await commLocator.CW19Bath2StdProducts))
    await setSharedStore("CW19Bath2TakeOffs", await getTextOfElement(await commLocator.CW19Bath2TakeOffs))
    await setSharedStore("CW19Bath2AllowanceProgress", await getTextOfElement(await commLocator.CW19Bath2AllowanceProgress))
    await setSharedStore("CW19Bath2ProdProgress", await getTextOfElement(await commLocator.CW19Bath2ProdProgress))
    await setSharedStore("CW19Bath2takeOffProgress", await getTextOfElement(await commLocator.CW19Bath2takeOffProgress))

    await waitAndClick(await commLocator.CW19Bath2, "CW Bath 2 link")
    await pauseBrowser(5000)
    for (let i = 1; i <= 3; i++) {
      let loc = (commLocator.CW19Bath2Area_xx).replace('xx', i);
      await setSharedStore(`CW19Bath2Area_${i}`, await getTextOfElement(await $(`${loc}`)));
    }

    for (let i = 2; i <= 22; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await setSharedStore(`CW19Bath2Values_${i}`, await getValueOfElement(await $(`${loc}`)));
    }

    for (let i = 43; i <= 60; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await setSharedStore(`CW19Bath2Values_${i}`, await getValueOfElement(await $(`${loc}`)));
      //console.log(`CW19Bath2Values_${i}`, await browser.sharedStore.get(`CW19Bath2Values_${i}`))
    }

    for (let i = 84; i <= 102; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await setSharedStore(`CW19Bath2Values_${i}`, await getValueOfElement(await $(`${loc}`)));
    }
  }

  async openCWDetailsPage() {
    await waitAndClick(await commLocator.flrPlnCnWbtn, "floor Plan CW button");
    await waitAndClick(await commLocator.CWDetailsLink, "CWDetailsLink");

    await (await homeLocators.LoadingGif).waitForDisplayed({ timeout: 10000 })

    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async compareCWDetailsAreas() {
    await this.openCWDetailsPage();
    await scrollIntoViewfn(await commLocator.CW19Bath2);

    await expectToBeEqual(await getTextOfElement(await commLocator.CW19Bath2Areas), await browser.sharedStore.get("CW19Bath2Areas"))
    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2SumAllowance), await browser.sharedStore.get("CW19Bath2SumAllowance"))
    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2StdProducts), await browser.sharedStore.get("CW19Bath2StdProducts"))
    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2TakeOffs), await browser.sharedStore.get("CW19Bath2TakeOffs"))

    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2AllowanceProgress), await browser.sharedStore.get("CW19Bath2AllowanceProgress"))
    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2ProdProgress), await browser.sharedStore.get("CW19Bath2ProdProgress"))
    await expectToContainTextFF(await getTextOfElement(await commLocator.CW19Bath2takeOffProgress), await browser.sharedStore.get("CW19Bath2takeOffProgress"))

    await waitAndClick(await commLocator.CW19Bath2, "CW Bath 2 link")
    await pauseBrowser(5000)
    for (let i = 1; i <= 3; i++) {
      let loc = (commLocator.CW19Bath2Area_xx).replace('xx', i);
      await expectToContainTextFF(await getTextOfElement(await $(`${loc}`)), await browser.sharedStore.get(`CW19Bath2Area_${i}`))

    }

    for (let i = 2; i <= 22; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await expectToBeEqual(await getValueOfElement(await $(`${loc}`)), await browser.sharedStore.get(`CW19Bath2Values_${i}`))

    }

    for (let i = 43; i <= 60; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await expectToBeEqual(await getValueOfElement(await $(`${loc}`)), await browser.sharedStore.get(`CW19Bath2Values_${i}`))

    }

    for (let i = 84; i <= 102; i += 2) {
      let loc = (commLocator.CW19Bath2Values_xx).replace('xx', i);
      await expectToBeEqual(await getValueOfElement(await $(`${loc}`)), await browser.sharedStore.get(`CW19Bath2Values_${i}`))
    }
  }

  async storeCnWStructureAreas() {

    await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
    await waitForDisappear(await commLocator.LoadingGif)

    await waitAndClick(await commLocator.flrPlnCnWbtn, "Counter and Wall dropdown button");
    await waitAndClick(await commLocator.CWStructurebtn, "CW Structure button")
    // await waitAndClick(await commLocator.expandAllRooms, "expandAllRooms") ///  not to open all areas on the page becouse of huge delay on loading the page- time out error
    await waitAndClick(await commLocator.CWStructureKitchenbtn, "CW Structure Kitchen button");
    await waitForDisappear(await commLocator.LoadingGif);

    if (await waitExtraForDisplay(await commLocator.CWstructureAreaName3, 'CWstructureAreaName', EXTRA_WAIT_FOR_TIMEOUT / 2)) {
      await setSharedStore("CWstructureAreaName", (commLocator.CWstructureAreaName).length);  /// 4
      await setSharedStore("CW_Takeofftypedescription", (await commLocator.CW_Takeofftypedescription).length);
      for (let i = 1; i <= 3; i++) {
        let loc = (commLocator.CWstructureAreaName).replace('xx', i);
        this.CWstructureAreaName = await getTextOfElement(await $(`${loc}`))
        await setSharedStore(`CWstructureAreaName${i}`, this.CWstructureAreaName);
      }
      await handleAlert("4131"); ///WIP
      await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
      await handleAlert("4133"); ///WIP
      await acceptTheAlert("4134");
    } else {
      await markTestFailed(`'CWStructure page not loded in (ms) ${EXTRA_WAIT_FOR_TIMEOUT}`)
      //console.log('CWStructure page not loded in (ms)', EXTRA_WAIT_FOR_TIMEOUT);
    }

  }

  async compareCnWStructureAreas() {
    await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
    await waitForDisappear(await commLocator.LoadingGif)

    await waitAndClick(await commLocator.flrPlnCnWbtn, "Counter and Wall dropdown button");
    await waitAndClick(await commLocator.CWStructurebtn, "CWStructurebtn")
    await waitAndClick(await commLocator.CWStructureKitchenbtn, "CWStructureKitchenbtn")
    await waitForDisappear(await commLocator.LoadingGif);

    if (await waitExtraForDisplay(await commLocator.CWstructureAreaName3, 'CWstructureAreaName', EXTRA_WAIT_FOR_TIMEOUT / 2)) {

      await expectToBeEqual((await commLocator.CWstructureAreaName).length, await browser.sharedStore.get('CWstructureAreaName'))
      await expectToBeEqual((await commLocator.CW_Takeofftypedescription).length, await browser.sharedStore.get('CW_Takeofftypedescription'))

      for (let i = 1; i <= 3; i++) {
        let loc = (await commLocator.CWstructureAreaName).replace('xx', i);

        this.CWstructureAreaName = await getValueOfElement(await $(`${loc}`))
        await expectToContainTextFF(this.CWstructureAreaName, await browser.sharedStore.get(`CWstructureAreaName${i}`));
      }

      await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
      await acceptTheAlert();
    } else {
      await markTestFailed(`'CWStructure page not loded in (ms) ${EXTRA_WAIT_FOR_TIMEOUT}`)
      console.log('CWStructure page not loded in (ms)', EXTRA_WAIT_FOR_TIMEOUT);
    }

  }

  async storeFloorPlans() {
    //await pauseBrowser(15000)  /// temp debug

    await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
    await waitForDisappear(await commLocator.LoadingGif)
    this.floorPlansTrs = (await commLocator.floorPlansTrs).length;  // 4 for westford_3s comm 

    await setSharedStore("floorPlansTrs", this.floorPlansTrs)
    //console.log(await browser.sharedStore.get("floorPlansTrs"));  /// 4

    await waitAndClick(await commLocator.flooringBtn, "Flooring button")
    await waitAndClick(await commLocator.flooringTakeOffLnk, "flooringTakeOff button")
    await waitForDisappear(await homeLocators.LoadingGif)
    await this.storeflooringTakeOffValues()

  }

  async storeFlooringControl() {
    try {
      await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
      await waitForDisappear(await commLocator.LoadingGif)
      await waitAndClick(await commLocator.flooringBtn, "Flooring button")
      await waitAndClick(await commLocator.flooringControlLnk, "Control option link")
      await waitForDisappear(await commLocator.LoadingGif)
      await setSharedStore(`flooringControlChecked`, (await commLocator.flooringControlChecked).length)
      await setSharedStore(`flooringControlCheckedDISABLED`, (await commLocator.flooringControlCheckedDISABLED).length)
    } catch (error) {
      console.error(error);
    }

  }

  async compareFlooringControl() {
    try {
      await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
      await waitForDisappear(await commLocator.LoadingGif)
      await waitAndClick(await commLocator.flooringBtn, "Flooring button")
      await waitAndClick(await commLocator.flooringControlLnk, "Control option link")
      await waitForDisappear(await commLocator.LoadingGif)
      await expectToBeEqual((await commLocator.flooringControlChecked).length, await browser.sharedStore.get(`flooringControlChecked`))
      await expectToBeEqual((await commLocator.flooringControlCheckedDISABLED).length, await browser.sharedStore.get(`flooringControlCheckedDISABLED`))
    } catch (error) {
      console.error(error);
    }
  }

  async compareFloorPlans() {
    try {
      await waitAndClick(await commLocator.floorPlansLink, "Floor Plans link")
      await waitForDisappear(await commLocator.LoadingGif)
      // this.floorPlansTrs = (await commLocator.floorPlansTrs).length;  // 4 for westford_3s comm 
      // await setSharedStore("floorPlansTrs", this.floorPlansTrs)
      await expectToBeEqual((await commLocator.floorPlansTrs).length, await browser.sharedStore.get(`floorPlansTrs`))

      //await this.compareFloorTakeOffData();
    } catch (error) {
      console.error(error);
    }

  }

  async compareFloorTakeOffData() {
    try {
      await waitAndClick(await commLocator.flooringBtn, "Flooring button");
      await waitAndClick(await commLocator.flooringTakeOffLnk, "flooringTakeOffLnk button");
      await waitForDisappear(await commLocator.LoadingGif);
      await pauseBrowser(1000);
      await this.compareflooringTakeOffValues();
      await pauseBrowser(4000);
    } catch (error) {
      console.error(error);
    }
  }

  async storeFlooringExtrasRulesList() {
    // try {
    await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")
    await waitForDisappear(await commLocator.LoadingGif);
    await setSharedStore("extraRulesSubFloorTableRows", (await homeLocators.extraRulesSubFloorTableRows).length);
    // console.log((await homeLocators.extraRulesSubFloorTableRows).length);
    await this.subFloorRulePriceColmValues()

    // open first link 
    await waitAndClick(await homeLocators.extraRulesSubFloorOpenBtn, "extraRulesSubFloor first Open button") // first Open
    await this.extraFlooringRulesValues(1);
    // await waitAndClick(await homeLocators.goBackbutton, "Back button 1")
    await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")

    //await browser.refresh()
    await waitAndClick(await homeLocators.extraRulesSubFloorOpen2Btn, "extraRulesSubFloor second Open button") // 2nd Open
    // await (await homeLocators.extraRulesSubFloorOpen2Btn).click()
    await this.extraFlooringRulesValues(2);
    await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")


    //await waitAndClick(await homeLocators.extraRulesSubFloorOpen3Btn, "extraRulesSubFloor third Open button") // 3rd Open
    //await this.extraFlooringRulesValues(3);

    // await waitAndClick(await homeLocators.communitiesCM, "communities Comm Mgmt link")
    // } catch (error) {
    //   consoleError(error);
    // }
  }

  async compareFlooringExtrasRulesList() {
    try {
      await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")
      await waitForDisappear(await commLocator.LoadingGif);

      await expectToBeEqual((await homeLocators.extraRulesSubFloorTableRows).length, await browser.sharedStore.get("extraRulesSubFloorTableRows"))
      await this.compareSubFloorRulePriceColmValues()


      // open first link 
      await waitAndClick(await homeLocators.extraRulesSubFloorOpenBtn, "extraRulesSubFloor first Open button") // first Open
      await expectToContainTextFF(await getTextOfElement(await homeLocators.plan_lblAreas), "Copy of")
      await this.compareExtraFlooringRulesValues(1);
      await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")

      await waitAndClick(await homeLocators.goBackbutton, "Back button")
      // if (await await homeLocators.extraRulesSubFloorOpen2Btn.isDisplayed()) {
      await waitAndClick(await homeLocators.extraRulesSubFloorOpen2Btn, "extraRulesSubFloor second Open button") // 2nd Open
      await expectToContainTextFF(await getTextOfElement(await homeLocators.plan_lblAreas), "Copy of")
      // }
      await this.compareExtraFlooringRulesValues(2);
      await waitAndClick(await homeLocators.flooringExtraRules, "FlooringExtraRulesList link")

      // await waitAndClick(await homeLocators.extraRulesSubFloorOpen3Btn, "extraRulesSubFloor third Open button") // 3rd Open
      // await this.compareExtraFlooringRulesValues(3);

      await waitAndClick(await homeLocators.flooringExtraRules, "flooringExtraRules link")

    } catch (error) {
      console.error(error)
    }
  }

  async extraFlooringRulesValues(nom) {
    try {
      await waitForDisappear(await commLocator.LoadingGif);
      await setSharedStore(`subFloorRuleNameTxt${nom}`, await getValueOfElement(await homeLocators.subFloorRuleNameTxt));
      await setSharedStore(`ddlUnitOfMeasure${nom}`, await getValueOfElement(await homeLocators.ddlUnitOfMeasure));
      await setSharedStore(`txtMaterialCost${nom}`, await getValueOfElement(await homeLocators.txtMaterialCost));
      await setSharedStore(`txtLaborCost${nom}`, await getValueOfElement(await homeLocators.txtLaborCost));
      await setSharedStore(`txtTaxCost${nom}`, await getValueOfElement(await homeLocators.txtTaxCost));
      await setSharedStore(`txtPriceFactorPercentage${nom}`, await getValueOfElement(await homeLocators.txtPriceFactorPercentage));
      await setSharedStore(`totalRuleCost${nom}`, await getTextOfElement(await homeLocators.totalRuleCost));
      await setSharedStore(`lblTotalCost${nom}`, await getTextOfElement(await homeLocators.lblTotalCost));
      await setSharedStore(`totalActualRuleCost${nom}`, await getTextOfElement(await homeLocators.totalActualRuleCost));

      await setSharedStore(`txtAllowanceImpactCost${nom}`, await getValueOfElement(await homeLocators.txtAllowanceImpactCost));
      await setSharedStore(`txtNSISellPrice${nom}`, await getValueOfElement(await homeLocators.txtNSISellPrice));

    } catch (error) {
      console.error(error)
    }
  }

  async compareExtraFlooringRulesValues(nom) {
    try {
      await waitForDisappear(await commLocator.LoadingGif);
      await expectToContainTextFF(await getValueOfElement(await homeLocators.subFloorRuleNameTxt), await browser.sharedStore.get(`subFloorRuleNameTxt${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.ddlUnitOfMeasure), await browser.sharedStore.get(`ddlUnitOfMeasure${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtMaterialCost), await browser.sharedStore.get(`txtMaterialCost${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtLaborCost), await browser.sharedStore.get(`txtLaborCost${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtTaxCost), await browser.sharedStore.get(`txtTaxCost${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtPriceFactorPercentage), await browser.sharedStore.get(`txtPriceFactorPercentage${nom}`));
      await expectToContainTextFF(await getTextOfElement(await homeLocators.totalRuleCost), await browser.sharedStore.get(`totalRuleCost${nom}`));
      await expectToContainTextFF(await getTextOfElement(await homeLocators.lblTotalCost), await browser.sharedStore.get(`lblTotalCost${nom}`));
      await expectToContainTextFF(await getTextOfElement(await homeLocators.totalActualRuleCost), await browser.sharedStore.get(`totalActualRuleCost${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtAllowanceImpactCost), await browser.sharedStore.get(`txtAllowanceImpactCost${nom}`));
      await expectToContainTextFF(await getValueOfElement(await homeLocators.txtNSISellPrice), await browser.sharedStore.get(`txtNSISellPrice${nom}`));
      if (nom < 3)
        await expectToContainTextFF(await getTextOfElement(await homeLocators.plan_lblAreas), "Copy of")

    } catch (error) {
      console.error(error)
    }
  }

  async storeAltRoomConfigurationLists() {
    await scrollIntoViewfn(await commLocator.altRoomConfigBtn)
    await waitAndClick(await commLocator.altRoomConfigBtn, "alternateRoomConfiguration button")
    await waitForDisappear(await commLocator.LoadingGif)
    await setSharedStore("altRoomConfigurationLists", (await commLocator.altRoomConfigurationLists).length);

  }

  async compareAltRoomConfigurationLists() {
    try {
      await waitAndClick(await commLocator.altRoomConfigBtn, "alternateRoomConfiguration button")

      await waitForDisplay(await commLocator.altRoomPageTitle)
      await expectToBeEqual((await commLocator.altRoomConfigurationLists).length, await browser.sharedStore.get(`altRoomConfigurationLists`))

    } catch (error) {
      console.error(error)
    }
  }

  async storeflooringTakeOffValues() {
    await pauseBrowser(1000);
    await setSharedStore("lblAllowanceTotal", await getTextOfElement(await commLocator.lblAllowanceTotal));
    await setSharedStore("spanAllowanceTotal", await getTextOfElement(await commLocator.spanAllowanceTotal));
    await setSharedStore("spanAllowanceTotal3", await getTextOfElement(await commLocator.spanAllowanceTotal3));
    await setSharedStore("spanAllowanceTotal5", await getTextOfElement(await commLocator.spanAllowanceTotal5));
    await setSharedStore("spanAllowanceTotal6", await getTextOfElement(await commLocator.spanAllowanceTotal6));
    await setSharedStore("spanAllowanceTotal9", await getTextOfElement(await commLocator.spanAllowanceTotal9));
    await setSharedStore("spanAllowanceTotal12", await getTextOfElement(await commLocator.spanAllowanceTotal12));
    await setSharedStore("spanAllowanceTotal15", await getTextOfElement(await commLocator.spanAllowanceTotal15));

    await setSharedStore("NetSF1", await getValueOfElement(await commLocator.NetSF1));
    await setSharedStore("NetSF2", await getValueOfElement(await commLocator.NetSF2));
    await setSharedStore("NetSF3", await getValueOfElement(await commLocator.NetSF3));

    await setSharedStore("WH_Cpt12", await getValueOfElement(await commLocator.WH_Cpt12));
    await setSharedStore("Cpt124", await getValueOfElement(await commLocator.Cpt124));
    await setSharedStore("Cpt125", await getValueOfElement(await commLocator.Cpt125));
    await setSharedStore("Cpt126", await getValueOfElement(await commLocator.Cpt126));

    await setSharedStore("ctl5_Vyl6", await getValueOfElement(await commLocator.ctl5_Vyl6));
    await setSharedStore("ctl5_Vyl12", await getValueOfElement(await commLocator.ctl5_Vyl12));

    await handleAlert();
  }

  async compareflooringTakeOffValues() {
    try {
      if (await browser.sharedStore.get(`lblAllowanceTotal`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.lblAllowanceTotal), await browser.sharedStore.get(`lblAllowanceTotal`))
      if (await browser.sharedStore.get(`spanAllowanceTotal`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal), await browser.sharedStore.get(`spanAllowanceTotal`))

      await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal3), await browser.sharedStore.get(`spanAllowanceTotal3`))
      await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal5), await browser.sharedStore.get(`spanAllowanceTotal5`))
      if (await browser.sharedStore.get(`spanAllowanceTotal6`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal6), await browser.sharedStore.get(`spanAllowanceTotal6`))
      if (await browser.sharedStore.get(`spanAllowanceTotal9`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal9), await browser.sharedStore.get(`spanAllowanceTotal9`))
      if (await browser.sharedStore.get(`spanAllowanceTotal12`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal12), await browser.sharedStore.get(`spanAllowanceTotal12`))
      if (await browser.sharedStore.get(`spanAllowanceTotal15`))
        await expectToContainTextFF(await getTextOfElement(await commLocator.spanAllowanceTotal15), await browser.sharedStore.get(`spanAllowanceTotal15`))

      await expectToContainTextFF(await getValueOfElement(await commLocator.NetSF1), await browser.sharedStore.get(`NetSF1`))
      await expectToContainTextFF(await getValueOfElement(await commLocator.NetSF2), await browser.sharedStore.get(`NetSF2`))
      await expectToContainTextFF(await getValueOfElement(await commLocator.NetSF3), await browser.sharedStore.get(`NetSF3`))

      await expectToContainTextFF(await getValueOfElement(await commLocator.WH_Cpt12), await browser.sharedStore.get(`WH_Cpt12`))
      if (await browser.sharedStore.get(`Cpt124`))
        await expectToContainTextFF(await getValueOfElement(await commLocator.Cpt124), await browser.sharedStore.get(`Cpt124`))
      if (await browser.sharedStore.get(`Cpt125`))
        await expectToContainTextFF(await getValueOfElement(await commLocator.Cpt125), await browser.sharedStore.get(`Cpt125`))
      if (await browser.sharedStore.get(`Cpt126`))
        await expectToContainTextFF(await getValueOfElement(await commLocator.Cpt126), await browser.sharedStore.get(`Cpt126`))
      if (await browser.sharedStore.get(`ctl5_Vyl6`))
        await expectToContainTextFF(await getValueOfElement(await commLocator.ctl5_Vyl6), await browser.sharedStore.get(`ctl5_Vyl6`))
      if (await browser.sharedStore.get(`ctl5_Vyl12`))
        await expectToContainTextFF(await getValueOfElement(await commLocator.ctl5_Vyl12), await browser.sharedStore.get(`ctl5_Vyl12`))
      console.log('compareflooringTakeOffValues() in the run ----------', await getValueOfElement(await commLocator.ctl5_Vyl12))
    } catch (error) {
      console.error(error);
    }
  }

  async stroreflrStandardsValues() {

    try {
      this.NSISellPricetxt1 = await getValueOfElement(await commLocator.NSISellPricetxt1);
      await setSharedStore("NSISellPricetxt1", this.NSISellPricetxt1);

      this.NSISellPricetxt2 = await getValueOfElement(await commLocator.NSISellPricetxt2);
      await setSharedStore("NSISellPricetxt2", this.NSISellPricetxt2);
      this.NSISellPricetxt3 = await getValueOfElement(await commLocator.NSISellPricetxt3);
      await setSharedStore("NSISellPricetxt3", this.NSISellPricetxt3);
      this.NSISellPricetxt4 = await getValueOfElement(await commLocator.NSISellPricetxt4);
      await setSharedStore("NSISellPricetxt4", this.NSISellPricetxt4);

      this.SellPriceTxt = await getValueOfElement(await commLocator.SellPriceTxt);
      await setSharedStore("SellPriceTxt", this.SellPriceTxt);
      this.SellPriceTxt2 = await getValueOfElement(await commLocator.SellPriceTxt2);
      await setSharedStore("SellPriceTxt2", this.SellPriceTxt2);
      this.SellPriceTxt3 = await getValueOfElement(await commLocator.SellPriceTxt3);
      await setSharedStore("SellPriceTxt3", this.SellPriceTxt3);
      this.SellPriceTxt4 = await getValueOfElement(await commLocator.SellPriceTxt4);
      await setSharedStore("SellPriceTxt4", this.SellPriceTxt4);

      this.backoutPricetxt = await getValueOfElement(await commLocator.backoutPricetxt);
      await setSharedStore("backoutPricetxt", this.backoutPricetxt);

    } catch (error) {

    }
  }

  async subFloorRulePriceColmValues() {
    try {

      for (let i = 3; i <= 20; i++) {
        let loc = (homeLocators.subFloorRulePriceColm).replace('xx', i);
        //    console.log(" ------------ ", loc)
        this.subFloorRulePriceColm = await getTextOfElement(await $(`${loc}`))  //  $("(//span[@class='install-cost'])[6]"));
        // console.log("this.CWtileTotalInstallCostlbl ------------ ", `CWtileTotalInstallCostlbl${i}`)
        await setSharedStore(`subFloorRulePriceColm${i}`, this.subFloorRulePriceColm);
        //      console.log(`subFloorRulePriceColm${i}`, await browser.sharedStore.get(`subFloorRulePriceColm${i}`))
      }
    } catch (error) {
      consoleLog("4453L: " + error)
    }
  }

  async compareSubFloorRulePriceColmValues() {

    try {
      for (let i = 3; i <= 20; i++) {
        let loc = (homeLocators.subFloorRulePriceColm).replace('xx', i);
        // this.subFloorRulePriceColm = await getTextOfElement(await $(`${loc}`))  //  $("(//span[@class='install-cost'])[6]"));
        await expectToContainTextFF(await getTextOfElement(await $(`${loc}`)), await browser.sharedStore.get(`subFloorRulePriceColm${i}`))
      }
    } catch (error) {

    }
  }

  async storeCWTilesValues() {

    try {
      for (let i = 6; i <= 13; i++) {
        let loc = commLocator.CWtileTotalInstallCostlbl + `[${i}]`;
        // console.log(" ------------ ", loc)
        this.CWtilecost = await getTextOfElement(await $(`${loc}`))  //  $("(//span[@class='install-cost'])[6]"));
        //console.log("this.CWtileTotalInstallCostlbl ------------ ", `CWtileTotalInstallCostlbl${i}`)
        await setSharedStore(`CWtileTotalInstallCostlbl${i}`, this.CWtilecost);

      }
    } catch (error) {

    }
  }

  async compareCWTilesValues() {
    try {
      for (let i = 6; i <= 13; i++) {
        let loc = commLocator.CWtileTotalInstallCostlbl + `[${i}]`;
        this.CWtilecost = await getTextOfElement(await $(`${loc}`))//  $("(//span[@class='install-cost'])[6]"));
        await setSharedStore(`CWtileTotalInstallCostlbl${i}`, this.CWtilecost);
        await expectToContainTextFF(await getTextOfElement(await $(`${loc}`)), await browser.sharedStore.get(`CWtileTotalInstallCostlbl${i}`))

      }
    } catch (error) {

    }
  }

  async storeEdgeTypeValues() {
    // try {

    if (await (await commLocator.defaultEdgeRad).isDisplayed()) {

      this.defaultEdgeRad = await isElmSelected(await commLocator.defaultEdgeRad)
      //console.log(`defaultEdgeRad -------- `, this.defaultEdgeRad)
      await setSharedStore(`defaultEdgeRad`, this.defaultEdgeRad);
    }
    // } catch (error) {
    //   console.error(error);
    // }

  }

  async compareEdgeTypeValues() {
    try {
      await expectToBeTrue(await isElmSelected(await commLocator.defaultEdgeRad), await browser.sharedStore.get(`defaultEdgeRad`))
    } catch (error) {
      console.error(error);
    }
  }

  async compareflrStandardsValues() {

    try {
      await expectToContainTextFF(await getValueOfElement(await commLocator.NSISellPricetxt1), await browser.sharedStore.get("NSISellPricetxt1"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.NSISellPricetxt2), await browser.sharedStore.get("NSISellPricetxt2"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.NSISellPricetxt3), await browser.sharedStore.get("NSISellPricetxt3"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.NSISellPricetxt4), await browser.sharedStore.get("NSISellPricetxt4"))

      await expectToContainTextFF(await getValueOfElement(await commLocator.SellPriceTxt), await browser.sharedStore.get("SellPriceTxt"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.SellPriceTxt2), await browser.sharedStore.get("SellPriceTxt2"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.SellPriceTxt3), await browser.sharedStore.get("SellPriceTxt3"))
      await expectToContainTextFF(await getValueOfElement(await commLocator.SellPriceTxt4), await browser.sharedStore.get("SellPriceTxt4"))

      await expectToContainTextFF(await getValueOfElement(await commLocator.backoutPricetxt), await browser.sharedStore.get("backoutPricetxt"))
    } catch (error) {
      console.error(error);
    }
  }

  async compareStoredCommData(CommunityPanel, CommunityTab) {

    try {
      if (CommunityTab == "Community Setup") {
        await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);

        await expectToContainTextFF(await getValueOfElement(await commLocator.txtCommunityName), await getSharedStore("txtCommunityName"))
        await expectToContainTextFF(await getValueOfElement(await commLocator.txtDateOpened), await getSharedStore("txtDateOpened"))

      } else if (CommunityTab == "Report Setup") {
        await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);
        if (await isElmExisting(await commLocator.txtFlooringSelectorDisclosure))
          await expectToBePresent(await commLocator.txtFlooringSelectorDisclosure, "floor setup txtFlooringSelectorDisclosure")

      } else if (CommunityTab == "Email Setup") {
        await expectToBeDisplayed(await this.getCommunityPanel(CommunityPanel), CommunityPanel);
        await expectToBePresent(await commLocator.txtEmailSubjectForBuyerReports, "txtEmailSubjectForBuyerReports")
        await expectToBePresent(await commLocator.txtEmailTemplateForBuyerReports, "txtEmailTemplateForBuyerReports")

      } else if (CommunityTab == "Calculation Setup") {
        await expectToBeDisplayed(await this.getCommunityPanel2(CommunityPanel), CommunityPanel);

        await expectToBeEqual(await getValueOfElement(await commLocator.txtFlooringMargin), await browser.sharedStore.get("txtFlooringMargin"));

        //await expectToBeEqual(await getValueOfElement(await communityLocators.optCWCalculationType__GrossProfit), await browser.sharedStore.get("optCWCalculationType__GrossProfit"));

        if (await (elmIsChecked(await commLocator.optCWCalculationType__GrossProfit))) {
          //this.optCWCalculationType__GrossProfit = true
          await expectToBeTrue(await browser.sharedStore.get("optCWCalculationType__GrossProfit"))
        }

        await expectToBeEqual(await getValueOfElement(await commLocator.txtCWMargin), await browser.sharedStore.get("txtCWMargin"));
        await expectToBeEqual(await getValueOfElement(await commLocator.txtFlooringBP), await browser.sharedStore.get("txtFlooringBP"));

      } else if (CommunityTab == "Contact Setup") {
        await expectToBeDisplayed(await this.getCommunityPanel3(CommunityPanel), CommunityPanel);
        await expectToBePresent(await commLocator.grdContactscboContact, "txtEmailSubjectForBuyerReports")

      } else if (CommunityTab == "Service Offerings") {
        await expectToBeDisplayed(await this.getCommunityPanel2(CommunityPanel), CommunityPanel);

        await expectToBeEqual(await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_CW), await browser.sharedStore.get("ddlServiceOfferingIsRequired_CW"))
        await expectToBeEqual(await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_Fl), await browser.sharedStore.get("ddlServiceOfferingIsRequired_Fl"))
        await expectToBeEqual(await getValueOfElement(await commLocator.ddlServiceOfferingIsRequired_LO), await browser.sharedStore.get("ddlServiceOfferingIsRequired_LO"))

        if (elmIsChecked(await commLocator.chkUseHDS_CW)) {
          //this.chkUseHDS_Fl = true;
          await expectToBeTrue(await browser.sharedStore.get("chkUseHDS_CW"))
        }
        if (elmIsChecked(await commLocator.chkUseHDS_Fl)) {
          //this.chkUseHDS_Fl = true
          await expectToBeTrue(await browser.sharedStore.get("chkUseHDS_Fl"))
        }

      }
    } catch (error) {
      console.error(error);
    }
  }

  async createCWDesignScenerio(dt) {
    try {
      await this.clickNewCwDesignBtn();

      const row = dt.hashes();
      const scenarioName = row[0].scenario_Name + "_" + randomText() + " " + getDateCurrent();

      await sendKeys(await homeLocators.txtScenarioName, scenarioName, "CW_Scenario name")
      await selectByTxt(await homeLocators.cboDesigner, row[0].designer_name)

      if (!(await elmIsChecked(await homeLocators.chkActive))) {
        await waitAndClick(await homeLocators.chkActive, "check Active Scenario")
      }

      await waitAndClick(await homeLocators.insertNewBtn, "insertNew button")
      await waitForDisappear(await homeLocators.LoadingGif)
      await waitForDisappear(await homeLocators.LoadingGif)
      await waitForDisplay(await homeLocators.h2Smallspan, "h2 SmallspanText")
      await expectToContainText(await getTextOfElement(await homeLocators.h2Smallspan), scenarioName)

      await setSharedStore("CW_scenarioName", scenarioName)
      await setSharedStore("CW_scenario_url", await getTheURL())

    } catch (error) {
      console.error(error)
    }

  }

  async clickNewCwDesignBtn() {
    await waitAndClick(await homeLocators.cmdNewCwDesignBtn, "New CW Scenario Design button");
  }

  async clickshowQuotabilityStatusButton() {
    await pauseBrowser()
    if (await (await commLocator.btnQuotability).isDisplayed())
      await waitAndClick(await commLocator.btnQuotability, "Show Quotability Status button");
    else
      await markAPITestFailed("Show quotability button not displayed");
  }

  async addCWareaWithPlusIconClick() {
    /// upgrade amount is 0 then add OPTIONAL AREAS - 
    // if (await (await commLocator.roomValuesComputed0).isDisplayed) {

    if (await (await commLocator.Bath2TubSurroundsto7AFFIcon).isDisplayed()) {
      await handleAlert("4738")
      await waitAndClick(await commLocator.Bath2TubSurroundsto7AFFIcon, "Bath2TubSurroundsto7AFFIcon");
      await acceptTheAlert("4740");
    }

    await pauseBrowser(2000);

    if (await (await commLocator.GourmetKitchenBacksplashIcon).isDisplayed()) {

      await handleAlert("4674")
      await waitAndClick(await commLocator.GourmetKitchenBacksplashIcon, "GourmetKitchenBacksplashIcon");
      //await handleAlert("4677")
      await acceptTheAlert("4678");
    }

    if (await (await commLocator.btnIncompleteAreas).isDisplayed({ timeout: 10000 }))
      await expectToBeDisplayed(await commLocator.btnIncompleteAreas, "IncompleteAreas button");
    else
      await markAPITestFailed("Show Incomplete Areas button not displayed")

    //save the page
    await waitAndClick(await commLocator.cmdSaveBtn, "Save button")
    await waitForDisappear(await commLocator.LoadingGif, "saving div")
    await sendKeyStroke("Escape")
  }

  async selectCommunity(comm) {

    //consoleLog("comm999:- " + comm + "_" + await getSharedStore("communityRefNum"))
    if (await getSharedStore("communityRefNum")) {

      await this.searchCommunity(await getSharedStore("communityRefNum"))
      // if ((process.env.ENV).trim() == "UAT")
      //   await selectByTxt(await homeLocators.cboCommunity, comm + '_ext_' + await getSharedStore("communityRefNum"))    //// TanComm apiTest_202304181
      // else
      //   await selectByTxt(await homeLocators.cboCommunity, comm + "_" + await getSharedStore("communityRefNum"))    //// TanComm apiTest_202304181

    } else {
      consoleLog('searching comm: ' + comm)
      await this.searchCommunity(comm)
    }

  }

  async searchBuyer() {

    if (await getSharedStore("buyerLastName")) {

      await this.searchCommunity(await getSharedStore("buyerLastName"))

    }
  }

  async validateCommunityDetails() {
    const strComm = await getSharedStore("commTitleSmall")
    if (strComm)
      await expectToBeDisplayed(await $(`//td[normalize-space()='${strComm}']`), strComm)
    else {
      console.log("commTitleSmall - not available")
    }
  }

  async selectCommunityText(comm) {

    await this.searchCommunity(comm)

  }

  async openBuyer() {

    consoleLog("hp 4714L buyerLastName: " + await getSharedStore("buyerLastName"))

    if (await getSharedStore("buyerLastName")) {
      const openButn = await getWebElement(await homeLocators.openSpecBtnElStr, (await getSharedStore("buyerLastName")).substring(0, 19))
      if (await (await openButn).isDisplayed())
        await waitAndClick(await openButn, 'open button')
      else
        consoleLog("openBuyer() Buyer Open-button not found")
    } else if (await (await homeLocators.openButtonHyp).isDisplayed())
      await waitAndClick(await homeLocators.openButtonHyp, 'open button')

    if (await getSharedStore("communityRefNum"))
      await expectToContainText(await getTextOfElement(await homeLocators.lblCommunity), await getSharedStore("communityRefNum"))
    else
      await expectToBeNotEmpty(await getTextOfElement(await homeLocators.lblCommunity), 'lblCommunity')
  }

  async validateBuyerType() {
    //await setSharedStore("storedBuyerType", "Spec Home Buyer") ///temp

    const buyerType = await getSharedStore("BuyerTypeOption")

    if (buyerType) {

      const elmSelected = await isElmSelected(await (await $(`//option[normalize-space()='${buyerType}']`)))

      if (elmSelected)
        await expectToBeDisplayed(await (await $(`//option[normalize-space()='${buyerType}']`)), buyerType)
      else
        await expectToBeTrue(elmSelected)
    }
  }

  async openBuyerPage() {

    await waitAndClick(await homeLocators.openButtonHyp, 'open button')

    await expectToBeNotEmpty(await getTextOfElement(await homeLocators.lblCommunity), 'lblCommunity')

  }

  async clickifestyleOptionsLinkBuyer() {
    await waitAndClick(await homeLocators.lifestyleOptionsByr, 'Buyer Lifestyle Option link')
    //// New lifestyle option selections have been added. Remember to create a new lifestyle options quote for the buyer to sign
    await expectToContainText(await getTextOfElement(await homeLocators.lifestyleOptionQuoteMsg), "Remember to create a new lifestyle options quote for the buyer to sign")
  }

  async validateLSQuoteMessageDisaapeared() {

    await waitAndClick(await homeLocators.lifestyleOptionsByr, 'Buyer Lifestyle Option link')

    await expectNotToBeDisplayed(await homeLocators.lifestyleOptionQuoteMsg, "New Lifestyle Option selections text")
  }

  async validateLSO_details() {

    consoleLog(await getSharedStore("LSOitemNumber"))
    //consoleLog(await getSharedStore("LSOitemName"))

    //const nameElm = `//td[normalize-space()='${await getSharedStore("LSOitemName")}']`,
    const numElm = `//td[normalize-space()='${await getSharedStore("LSOitemNumber")}']`

    //await expectToBeDisplayed(await getWebElement(nameElm))
    await expectToBeDisplayed(await getWebElement(numElm), 'itemNum')
  }

  async expectCreateQuoteBtn() {

    await expectToBeDisplayed(await homeLocators.btnCreateQuote, "CW Create Quote button dispalyed")

  }

  async clickLSOCreateQuoteBtn() {
    try {
      //console.log(await browser.sharedStore.get('roomValuesComputedTotal'))
      await waitAndClick(await homeLocators.btnLSOCreateQuote, "Create Quote button");
      await waitAndClick(await homeLocators.answerYes, "Create Quote answer Yes");

      await pauseBrowser()

      await expectToHaveTitle("Buyer Report - HDS");
    } catch (error) {
      consoleError(error)
    }

  }

  async validateFP_BRN() {

    if (await (await homeLocators.cboFloorplanBuilderReference).isDisplayed()) {
      await waitAndClick(await homeLocators.cboFloorplanBuilderReference, 'FloorplanBuilderReference dropdown')
      //await expectToContainText(await getTextOfElement(await homeLocators.lblCommunity), await getSharedStore("communityRefNum"))

      // consoleLog(" dd text: " + await getTextOfElement(await homeLocators.cboFloorplanBuilderReference))
    } else
      consoleLog("4739L - FloorplanBuilderReference dropdown not displayed")

    //consoleLog("4741L  builderFloorplanReferenceNumber: " + await getSharedStore("builderFloorplanReferenceNumber"))

    if (await getSharedStore("builderFloorplanReferenceNumber")) {
      const elmSelected = await isElmSelected(await (await $(`//option[normalize-space()='${await getSharedStore("builderFloorplanReferenceNumber")}']`)))

      await expectToBeTrue(elmSelected)

      // //option[normalize-space()='BFP20230523509']
    }
  }

  async clickPrintPreliminaryQuoteBtn() {

    await waitAndClick(await homeLocators.btnPrintPrelim, 'Print Preliminary Quote button')
    await pauseBrowser(5000)
    await markTestPassed("Print Preliminary Quote")
  }

  async addGroutAndProduct(dt) {

    if (await (await commLocator.quotabilityMessageRed).isDisplayed()) {

      //// Gathering Kitchen Link
      if (await (await commLocator.GatheringKitchenLinkAnc).isClickable()) {
        await waitAndClick(await commLocator.GatheringKitchenLinkAnc, "GatheringKitchenLink")
        await this.groutColorApplication('GatheringKitchenLink');
      }

      if (await (await commLocator.GourmetKitchenBacksplashAnc).isClickable()) {
        await waitAndClick(await commLocator.GourmetKitchenBacksplashAnc, "GourmetKitchenBacksplash link")

        await this.groutColorApplication('GourmetKitchenBacksplash');
      }

      if (await (await commLocator.KitchenBacksplashStdAnc).isClickable()) {
        await waitAndClick(await commLocator.KitchenBacksplashStdAnc, "KitchenBacksplash Std link")

        await this.groutColorApplication('KitchenBacksplashStd');
      }
      ////// Bath 2 Tub Surrounds to 7 AFF  ath2TubSurroundsto7AFF
      if (await (await commLocator.Bath2TubSurroundsto7AFFAnc).isClickable()) {
        await waitAndClick(await commLocator.Bath2TubSurroundsto7AFFAnc, "Bath2TubSurroundsto7AFF Std link")

        await this.groutColorBath2Tub('Bath2TubSurroundsto7AFF');
      }

      console.log('CWScenrioName', await browser.sharedStore.get('CWScenrioName'))
      await markTestPassed("CW scenario")

    } else {
      console.log("quotabilityMessageRed not found");
    }

  }

  async groutColorBath2Tub(application) {

    await (await homeLocators.LoadingGif).waitForDisplayed({ timeout: 8000 })
    await waitForDisappear(await homeLocators.LoadingGif);
    // consoleLog("prodZone01dd: " + await (await commLocator.prodZone01dd).isDisplayed())
    //consoleLog("prodZone03dd: " + await (await commLocator.prodZone03dd).isDisplayed())

    //// if prodZone01 dropdown is displayed then select the first value
    if (await (await commLocator.prodZone01dd).isDisplayed())
      await selectBytheIndex(await commLocator.prodZone01dd, 1)
    /// if prodZone03dd dropdown is displayed then select the first value
    if (await (await commLocator.prodZone03dd).isDisplayed())
      await selectBytheIndex(await commLocator.prodZone03dd, 1)

    // zone01 product

    if (application === 'Bath2TubSurroundsto7AFF' && await (await commLocator.zone01SearchBtn).isDisplayed({ timeout: 3000 })) {
      await waitAndClick(await commLocator.zone01SearchBtn, "search Zone01 button");
      await waitForDisappear(await commLocator.searchLoadingDiv);

      await waitAndClick(await commLocator.tabSearchProducts, "search button in Modal");
      await waitForDisappear(await commLocator.searchLoadingDiv);

      await waitAndClick(await commLocator.product2ndRdBtn, "select product in Modal");

      await selectBytheIndex(await commLocator.product2ndColorDrp, 1)

      await waitAndClick(await commLocator.buttonApplySearch, "Apply product button");
    }

    if (await (await commLocator.trimInchesBlankInput).isDisplayed({ timeout: 3000 })) {
      // consoleLog("4935")
      const inchTxt = await getValueOfElement(await commLocator.trimInchesBlankInput)

      if (inchTxt === "") {
        // consoleLog("4938")
        await sendKeys(await commLocator.trimInchesBlankInput, "12", "trim Inches value 12");
      }
    }
    await this.selectGroutColor();

    await waitAndClick(await commLocator.cmdSaveBtn, "Save button")

    await waitAndClick(await commLocator.SC_overviewLink, "SC_Overview link")
    await pauseBrowser(1000);
    await waitForDisappear(await homeLocators.LoadingGif)

    await this.storeCWScerioValues();
  }

  async groutColorApplication(application) {

    consoleLog("4933L groutColorApplication: " + application)

    await pauseBrowser(1000);
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await commLocator.searchTrimBtn, "search Trim button");
    await pauseBrowser(2000);

    await waitAndClick(await commLocator.searchProductsBtn, "search button for Trim in Modal");
    await waitForDisappear(await commLocator.searchLoadingDiv);

    await pauseBrowser(2500) // reqd

    if (await (await commLocator.product2RdBtn).waitForClickable({ timeout: EXTRA_WAIT_FOR_TIMEOUT / 5 })) {
      await waitAndClick(await commLocator.product2RdBtn, "select product in Modal");
      // await pauseBrowser(2000);
      consoleLog("productColor7dd displayed: " + await (await commLocator.productColor9dd).isDisplayed())

      await selectBytheIndex(await commLocator.productColor9dd, 1)
    }
    if (await isElmDisplayed(await commLocator.buttonApplySearch))
      await waitAndClick(await commLocator.buttonApplySearch, "buttonApplySearch");

    if (await (await commLocator.prodColorDD).isDisplayed())
      await selectBytheIndex((await commLocator.prodColorDD), 1)

    await waitAndClick(await commLocator.searchZoneBtn, "search Trim button");

    await waitAndClick(await commLocator.searchProductsBtn, "search Trim button in Modal");
    await waitForDisappear(await commLocator.searchLoadingDiv);

    await pauseBrowser(1000);
    await waitForDisappear(await commLocator.searchLoadingDiv);

    if (await (await commLocator.product7RdBtn).waitForClickable({ timeout: EXTRA_WAIT_FOR_TIMEOUT / 4 }))
      await waitAndClick(await commLocator.product7RdBtn, "select product in Modal");

    //consoleLog("await getValueOfElement(await commLocator.product7Select) " + await getValueOfElement(await commLocator.product7Select))
    // if (await getTextOfElement(await commLocator.product7Select) == "Select Color..") {
    await selectBytheIndex(await commLocator.product7Select, 1, 'select first color from the dropdown') /// no exeption if color dropdown index is not available
    // }

    if ((await commLocator.buttonApplySearch).waitForClickable({ timeout: EXTRA_WAIT_FOR_TIMEOUT / 4 }))
      await waitAndClick(await commLocator.buttonApplySearch, "buttonApplySearch");

    /// trim inches value get selected by default

    await this.selectGroutColor();

    if (await (await commLocator.trimInchesTxt).isDisplayed())
      await sendKeys(await commLocator.trimInchesTxt, "6", "trimInches value 6");
    else
      await sendKeys(await commLocator.trimInches2Txt, "12", "trimInches value 12");

    await pauseBrowser();

    await waitAndClick(await commLocator.cmdSaveBtn, "Save button")

    await waitAndClick(await commLocator.SC_overviewLink, "SC_Overview link")
    await pauseBrowser(1000);
    await waitForDisappear(await homeLocators.LoadingGif)

    await this.storeCWScerioValues();

  }

  async selectGroutColor() {
    await waitAndClick(await commLocator.selectGroutBtn, "select Grout button");
    await waitAndClick(await commLocator.groutSearchButton, "search Grout button in Modal");
    await waitForDisappear(await commLocator.searchLoadingDiv);
    await waitAndClick(await commLocator.GroutSelection, "select second Grout color");
  }

  async storeCWScerioValues() {
    try {
      await waitForDisappear(await homeLocators.LoadingGif)

      if (await (await homeLocators.h2Smallspan).isDisplayed())
        await setSharedStore('CWScenrioName', await getTextOfElement(await homeLocators.h2Smallspan));

      if (await (await homeLocators.roomValuesComputedTotal).isDisplayed())
        await setSharedStore('roomValuesComputedTotal', await getTextOfElement(await homeLocators.roomValuesComputedTotal));
    } catch (error) {
      console.error(error);
    }
  }

  async clickCWScenarioLink() {
    // await pauseBrowser(30000)
    //temp
    //await this.openURL("/dc__buyer_editor.aspx?Job__iJobID=206680")
    //  https://uatdmh.homedesignsystems.com/dc__buyer_editor.aspx?Job__iJobID=205558

    await waitAndClick(await homeLocators.scenarioListCW, "scenario list Counter & Wall");

  }

  async clickingOnAddNewContactLink() {
    await waitAndClick(await this.addNewContact, "Add New Contact link");
  }

  async validateNewRowAddedInContactSetup() {
    if (await (await this.newContactRow).isDisplayed())
      await expectToBeDisplayed(await this.newContactRow, "New Contact 4th-row");
    else
      await expectToBeDisplayed(await this.newContact3rdRow, "New Contact 3rd-row");
  }

  async clickingOnBuildersCM() {
    await waitAndClick(await this.buildersCM, "Builders CM link");
  }

  async clickingOnFirstBuildersCM() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.openButton2, "open button");
  }

  async clickingOnnewBtnInCM() {
    await waitAndClick(await this.newButton, "new builder button");
  }

  async clickingOnAddNewCutOffBtn() {
    await waitAndClick(await this.addNewCutOff, "add new cut off button");
  }

  async validateLSOCutOffPageHeadingIsDisplayed() {
    await expectToBeDisplayed(await this.LSOCutOffPageHeading, "LSOCutOff page heading");
  }

  async clickingOnOpenBtnInLSOCutOffPage() {
    await (await this.LSOOpenBtn).scrollIntoView();
    await waitAndClick(await this.LSOOpenBtn, "open button in LSO CutOff page");
  }

  async clickingOnProductSetupLinkCM() {
    await (await this.productSetup).scrollIntoView();
    await waitAndClick(await this.productSetup, "product setup link");
  }

  async clickingOnOpenBtnInCommunityProductSetupListPage() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.openButton2, "open button in Community product setup list page");
    await pauseBrowser(500);
  }

  async clickingOnStandardSetupLinkCM() {
    if (!(await urlContainStr("dm__standard_product_editor"))) {
      //  await waitForDisappear(await homeLocators.LoadingGif);
      await (await homeLocators.standardSetup).scrollIntoView();
      await waitAndClick(await homeLocators.standardSetup, "Standards SetUp link");
      await pauseBrowser(500);

      if (await (await homeLocators.noProductsChosenLbl).isDisplayed())
        await waitAndClick(await homeLocators.chkShowNoProductsChosen_flr)
    }
  }

  async clickingOnEditBtnInStandardProducts() {
    await waitAndClick(await this.editButton, "edit button in Community Standards Setup list page");
  }

  async clickCWTab() {
    await waitAndClick(await homeLocators.cw_tab, "cw_tab")
    if (await (await homeLocators.CW_noProductsChosenLbl).isDisplayed())
      await waitAndClick(await homeLocators.chkShowNoProductsChosen_CW)
  }

  async clickingOnAddProductBtnInStandardProducts() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await homeLocators.addProductBtn, "add product button in Community Standards setup");
  }

  async clickingOnTabCommunityStandardSetupPage(tabname) {
    await waitAndClick(await this.getStandardSetupTabname(tabname), tabname);
  }

  async validateCatgryCommunityStandardSetupPageIsDisplayed(Categories) {
    await expectToBeDisplayed(await this.getStndrdProdCtgry(Categories), Categories);
  }

  async clickingOnFloorPlansCM() {
    await (await homeLocators.floorPlansCM).scrollIntoView();
    await waitAndClick(await homeLocators.floorPlansCM, "floor plans Community Management");
  }

  async clickOnFloorplansCopyBtn() {
    await handleAlert("5135") // reqd

    await waitAndClick(await homeLocators.copyFloorplanBtn, "Copy Floorplans button");

    await this.acceptAlertOK();
  }

  async acceptAlertOK() {

    await acceptTheAlert("5144");
    // await sendKeyStroke("Enter")
  }

  async selectFloorplanToCopy(planName = "Copy of Eastwood", checkCW = false) {
    //  await waitAndClick(await homeLocators.copyFloorplanPageBtn, "Copy Floorplans button");
    //await handleAlert("5153")
    await selectByTxt(await homeLocators.cboFloorPlan, planName)

    if (checkCW)
      await waitAndClick(await homeLocators.chkIncludeCW, "Include CW checkbox");

    await setSharedStore("copyFloorPlanName", planName)
    // submit the page
    // await handleAlert("5160")
    // await handleAlert("516")
    await waitAndClick(await homeLocators.copyFloorplanBtn, "Copy submit button");
    await handleAlert("5163")
    await acceptTheAlert("5165");
  }

  async clickEditFloorplanBtn() {

    await waitAndClick(await homeLocators.floorPlansCM, "FloorPlansMenuLink");

    consoleLog("copyFloorPlanName: " + await getSharedStore("copyFloorPlanName"))
    const editWebElm = await getWebElement(await homeLocators.editFloorplanBtnTxt, "Copy of " + await getSharedStore("copyFloorPlanName"));

    await waitAndClick(await editWebElm, "Edit Floorplan button");

  }

  async deleteCopyFloorplan() {
    await waitAndClick(await homeLocators.floorPlansLink, "FloorPlansMenuLink");
    await handleAlert("5179")
    await waitAndClick(await homeLocators.deleteFloorplanBtn, "Floorplan Delete button");
    await acceptTheAlert();

    await expectNotToBeDisplayed(await homeLocators.deleteFloorplanBtn, "Floorplan Delete button");
  }

  async clickOnDeleteBtn() {
    // await setSharedStore("copyFloorPlanName", "79 Copy of Eastwood")   //// temp
    consoleLog("5178 copyFloorPlanName: " + await getSharedStore("copyFloorPlanName"))
    const deleteWebElm = await getWebElement(await homeLocators.deleteFloorplanBtnStr, await getSharedStore("copyFloorPlanName"));

    if (await (await deleteWebElm).isDisplayed({ timeout: 2000 }) || await (await homeLocators.deleteAncBtnInYellowDiv).isDisplayed({ timeout: 2000 })) {
      await handleAlert("5163")
      await deleteWebElm.isDisplayed() ? (await waitAndClick(await deleteWebElm, "Floorplan Delete button")) : await waitAndClick(await homeLocators.deleteAncBtnInYellowDiv)

      await acceptTheAlert();

      await expectNotToBeDisplayed(await deleteWebElm, await getSharedStore("copyFloorPlanName") + " Floorplan");
    } else {
      consoleLog("Floorplan not found to delete")
    }
  }

  async clickOnCWStructureLink() {
    const CWStructureLink = await getWebElement(await homeLocators.CWStructureLinkTxt, await getSharedStore("copyFloorPlanName"));

    await waitAndClick(await CWStructureLink, "CW Structure link");

    await sendKeyStroke("Tab")
    await pauseBrowser(100)
    await sendKeyStroke("Enter")

  }

  async clickOnCopyStructureBtn() {
    await pauseBrowser(2000)
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await homeLocators.body_lnkCopyBtn, "Copy Structure/Details button")

  }

  async editFloorPlanNo() {
    const randNum = randomNum(100, 999);
    await sendKeys(await homeLocators.txtFloorPlanNumber, " " + randNum, "FloorPlanNumber");

    await sendKeysSetValue(await homeLocators.txtFloorPlanName, randNum + " " + await getSharedStore("copyFloorPlanName"), "FloorPlanName");
    await setSharedStore("copyFloorPlanName", randNum + " " + await getSharedStore("copyFloorPlanName"))
    await sendKeysSetValue(await homeLocators.txtBaseHomePrice, "45" + randNum, "txtBaseHomePrice");
    //save the page
    await waitAndClick(await homeLocators.cmdSaveBtn, "Save button");

  }

  async clickfpEditBtn() {
    await waitAndClick(await homeLocators.ancBtn, "floor plan Edit button");
  }

  async clickingOnFlooringGroupLinkCM() {
    await (await this.flooringGroupLinkCM).scrollIntoView();
    await waitAndClick(await this.flooringGroupLinkCM, "flooring group link Community Management");
  }

  async clickingOnLifestyleOptionsLinkCM() {
    await (await this.lifestyleOptionsCM).scrollIntoView();
    await waitAndClick(await this.lifestyleOptionsCM, "lifestyle options link Community Management");
  }

  async clickingOnOpenBtnInLSOCommunityPage() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.openButton2, "open button in LSO Community page");
  }

  async clickingOnNewBtnInCommunityLSOPage() {
    await waitAndClick(await this.newButton2, "new button in Community LSO  page");
  }

  async clickingOnLSOOptions(link) {
    await (await this.getLSOOptions(link)).scrollIntoView();
    await waitAndClick(await this.getLSOOptions(link), link);
  }

  async clickingOnHomesiteSetupLinkCM() {
    await (await this.homesiteSetup).scrollIntoView();
    await waitAndClick(await this.homesiteSetup, "homesite setup link");
  }

  async clickHomesiteEditButton() {
    await waitAndClick(await homeLocators.openButtonBCW, "homesite edit button");
  }

  async validateHomesitePageDetails() {

    await waitForDisappear(await homeLocators.LoadingGif)

    await scrollIntoViewfn(await homeLocators.editHomesiteTitle)
    await expectToBeNotEmpty(await getTextOfElement(await homeLocators.editHomesiteTitle))
    //await expectToBeDisplayed(await getTextOfElement(await homeLocators.editHomesiteTitle));
    await markTestPassed("lot details")
  }

  async clickingOnEditButtonInHomesiteSetupPageCM() {
    await waitAndClick(await this.editButton2, "edit button in homesite setup page");
  }

  async expectPageTitle(title) {
    /// HDS (QA) - Product List - HDS

    if (await (await homeLocators.LoadingGif).isDisplayed())
      await waitForDisappear(await homeLocators.LoadingGif)

    if ((process.env.ENV)) {
      const pageTitle = new data().getPageTitle()
      title = title.replace("HDS (QA)", JSON.parse(JSON.stringify(pageTitle)))
      await expectToHaveTitle(title);
    }

  }

  async letLoadingDisappear() {
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async unSavedAlert() {

    await this.unSavedData()
    await handleAlert("5369L")
    await this.open();
    await handleAlert("5371l") //// reqd for QAmaint
    await acceptTheAlert();
    //await acceptTheAlert();
  }

  async unSavedData() {
    if (await (await homeLocators.unSavedChanges).isDisplayed()) {
      if (await (await homeLocators.cmdSave).isClickable())
        await waitAndClick(await homeLocators.cmdSave)
    } else {
      consoleLog("5382L: unSavedData() div not displayed")
    }
  }

  async clickingOnNewBtnInHomesiteSetupCM() {
    await waitAndClick(await this.newButton2, "new button in homesite");
    await pauseBrowser(500);
  }

  async clickingOnCopyUtilityCM() {
    await waitAndClick(await this.copyUtilityCM, "Copy Utility");
  }

  async clickingOnFlooringExtraRules() {
    await waitAndClick(await this.flooringExtraRules, "flooring extra rules");
  }

  async clickingOnNewBtnInFlooringExtraRules() {
    await waitAndClick(await this.newButton2, "new button in flooring extra rules");
    await pauseBrowser(500);
  }

  async clickingOnOpenBtnFlooringExtraRules() {
    await waitAndClick(await this.openButton2, "open button in flooring extra rules");
    await pauseBrowser(1000);
  }

  async clickingOnChangeplansTakeoffsBtn() {
    await waitAndClick(await this.changeplansTakeoffsBtn, "changeplans takeoffs Button");
  }

  async validateChangeplansTakeoffsModalIsDisplayed() {
    await expectToBeDisplayed(
      await this.changeplansTakeoffsModal,
      "  changing takeoffs modal"
    );
  }

  async clickingOnNewBtnInFloorPlans() {
    await waitAndClick(await this.newButton2, "new button in floor plans");
  }

  async clickingOnEditBtnInFloorPlans() {
    await waitAndClick(await this.editBtn4, "edit button in floor plans");
  }

  async clickingOnUploadNewLink() {
    await waitAndClick(await this.uploadNewLink, "upload new link");
  }

  async validateNewWindowForUploadingTracerDiagramIsDisplayed() {
    try {
      await switchToNextWindowArray();
      await expectToHaveUrlContaining("/dm__upload_floorplan_image.aspx");
      //await browser.quit();
      await switchToParentWindow();
    } catch (error) {
      console.error(error);
    }
  }

  async clickingOnUpdateDiagramLink() {
    await waitAndClick(await this.updateDiagramLink, "update diagram link");
  }

  async clickingOnImportDiagrams() {
    await waitAndClick(await this.importDiagrams, "import diagram");
  }

  async validateNewWindowForImportingTracerDiagrams() {
    try {

      await pauseBrowser(2000)
      //consoleLog("await getTheWindowHandles().length :" + await getTheWindowHandles())

      if (await getTheWindowHandles() > 1) {

        await switchToNextWindowArray();
        await expectToHaveUrlContaining("/dm__import_floorplan_diagrams");
        await switchToParentWindow();
      } else {
        consoleLog("window-handle: 1")
      }

    } catch (error) {
      console.error(error);
    }
  }

  async clickingOnEditLinkFloorPlanListpage() {
    await waitAndClick(await this.editBtn4, "edit floor plan list page");
  }

  async validateTracerDiagramEditorWindowIsDisplayed() {
    try {
      await switchToNextWindowArray();
      await expectToHaveUrlContaining("/dm__floorplan_tracer.aspx");
      await switchToParentWindow();
    } catch (error) {
      console.error(error);
    }
  }

  async clickingOnCreateDiagramLink() {
    await waitAndClick(await this.createDiagramLink, "create Diagram Link");
  }

  async clickingOnCopyBtnInFloorPlanListPage() {
    await waitAndClick(await this.copyBtn3, "copy button in Floor Plan List Page");
  }

  async clickingOnRoomsLink() {
    await waitAndClick(await this.roomsLink, "rooms Link");
  }

  async clickingOnAddNewRoom() {
    try {
      let rows = await this.roomsTr.length;
      /// rows returns undefined when tests are run collectively
      //console.log("Rows ---------------- : " + rows);
      await waitAndClick(await this.addNewRoomBtn, "Add New Room button");
      await pauseBrowser(500);
      if (await this.roomsTr.length == rows + 1) {
        //console.log("Rows +1 ---------------- : ", rows + 1);
        return true;
      }
    } catch (error) {
      console.error(error);
    }
  }

  async validateNewRowIsAddedInRoomEditorPage() {

    const isAddNewRoom = await this.clickingOnAddNewRoom();

    if (isAddNewRoom == true) {
      allureReporter.addStep("New Row Is Added In Room Editor Page, " + isAddNewRoom, "passed");
    } else {
      allureReporter.addStep("New Row Is Not Added In Room Editor Page, " + isAddNewRoom, "failed");
    }
  }

  async clickingOnTakeOffOptionInTheFlooringDD() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await this.flooringDDCM, "flooring dropdown Options");
    // await pauseBrowser(2000);
    await waitAndClick(await this.takeOffOption, "take off option");
    //await pauseBrowser(500);
    await waitForDisappear(await homeLocators.LoadingGif);
  }

  async clickingOnAllowanceComaparisonBtn() {
    await waitAndClick(await this.allowanceComaparisonBtn, "allowance comparision button");

  }

  async validateAllowanceComparisonModalIsDisplayed() {
    await expectToBeDisplayed(await homeLocators.allowanceComparisonModal, "allowance comparision modal");

    await expectToBeDisplayed(await homeLocators.allowanceTotalLbl1, "allowance total label 1");
  }

  async clickingOnEditRuleBtn() {
    await waitAndClick(await this.editRuleBtn, "edit rule button");
  }

  async validateEditRulesMoadlIsDisplayed() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await expectToBeDisplayed(await this.editRulesMoadl, "Edit rules modal");
  }

  async clickingOnAddTakeOffBtn() {
    try {
      let trSize = (await this.takeOffTable).length;
      // console.log("=====trSize is==========", trSize);
      await waitAndClick(await this.addTakeOffBtn2, "add take off button");
      await pauseBrowser(500);
      if (await this.takeOffTable.length == trSize + 1) {
        // console.log("=====trSize+1 is==========", trSize + 1);
        return true;
      }
    } catch (error) {
      console.error(error);
    }
  }

  async validateNewRowIsAddedToTheTakeoffTable() {

    const isAddTakeOff = await this.clickingOnAddTakeOffBtn();

    if (isAddTakeOff == true) {
      allureReporter.addStep("New Row Is Added To The Takeoff Table" + " , " + isAddTakeOff, "passed");
    } else {
      allureReporter.addStep("New Row Is Not Added To The Takeoff Table" + ", " + isAddTakeOff, "failed");
    }
  }

  async clickingOnAlterntRmconfigBtn() {
    await waitAndClick(await this.alterntRmconfigBtn, "Alternate Room Configurations button");
  }

  async clickingOnControlOptionInFlooringDD() {
    await waitForDisappear(await homeLocators.LoadingGif);
    await waitAndClick(await this.flooringDDCM, "flooring dropdown Options");
    await pauseBrowser(200);
    await waitAndClick(await this.controlOption, "control option in flooring dropdown");
    //await pauseBrowser(500);
  }

  async clickingOnImportTemplateOption() {
    await waitAndClick(await this.windowTreatementsDD, "window Treatements dropdown");
    await pauseBrowser(200);
    await waitAndClick(await this.importTemplateOption, "import template option");
    //await pauseBrowser(500);
  }

  async validateImportWindowTreatementTemplateModalIsDisplayed() {
    await expectToBeDisplayed(
      await this.importWindowTreatementTemplateModal,
      "import template modal"
    );
  }

  async clickingOnStructureOptionCWDD() {

    if (await (await homeLocators.LoadingGif).isDisplayed())
      await waitForDisappear(await homeLocators.LoadingGif)

    await waitAndClick(await this.CWDD, "CW dropdown");
    await pauseBrowser(500);
    await waitAndClick(await this.structureOption, "structure option in CW dropdown");
    //await pauseBrowser(500);
  }

  async clickingOnExpandAllRoomsBtn() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.expandAllRooms, "expand All Rooms button");
  }

  async clickOnKitchenRoomExpandBtn() {
    await waitAndClick(await commLocator.CWStructureKitchenbtn, "CWStructureKitchen button")
    await waitForDisappear(await commLocator.LoadingGif);
  }

  async clickOnRoomExpandBtn() {
    await waitAndClick(await commLocator.CWStructure2ndbtn, "CWStructureEntryRoom button")
    await waitForDisappear(await commLocator.LoadingGif);
  }

  async clickOnFirstRoomExpandBtn() {
    await waitAndClick(await commLocator.CWEntryExpandIcon, "CWDetailsEntryRoom button")
    await waitForDisappear(await commLocator.LoadingGif);
  }

  async editRoomDesc() {

    if (await (await homeLocators.searchLoading).isDisplayed({ timeout: 2000 }))
      await waitForDisappear(await homeLocators.searchLoading);

    await pauseBrowser(1000)
    if (await (await commLocator.inputDescTxtBox).isDisplayed()) {
      const descTxt = await getValueOfElement(await commLocator.inputDescTxtBox);

      const chary = descTxt.indexOf("edtan")
      //consoleLog("L5157 " + descTxt + " | " + chary)

      if (chary > 0) {
        const spltTxt = descTxt.split("edtan"); /// Any Room Custom Quote Area edit240227
        //consoleLog(" L5155 " + spltTxt[0].trim() + " edtan" + getDateCurrent() + randomText())
        await sendKeysSetValue(await commLocator.inputDescTxtBox, spltTxt[0].trim() + " edtan" + getDateCurrent() + randomText(), "room description textbox")
      } else {
        await sendKeysSetValue(await commLocator.inputDescTxtBox, descTxt + " edtan" + getDateCurrent() + randomText(), "room description textbox")
      }

    } else {
      await markAPITestFailed("room description textbox not displayed")
    }

  }

  async editRoomAllowance() {

    await await homeLocators.isProcessingdiv.isDisplayed({ timeout: 2000 })
    await waitForDisappear(await homeLocators.isProcessingdiv)

    if (await (await commLocator.CW1EntryExpandAllowancesTextbox).isDisplayed()) {

      let allwanceVal = parseInt(await getValueOfElement(await commLocator.CW1EntryExpandAllowancesTextbox))
      consoleLog("5679L- " + allwanceVal)
      allwanceVal = (allwanceVal > 0) ? 0 : 1;

      await pauseBrowser(1000)
      await doubleClickOnElement(await commLocator.CW1EntryExpandAllowancesTextbox)

      await sendKeyStroke(`${allwanceVal}`)
      // await sendKeysSetValue(await commLocator.CW1EntryExpandAllowancesTextbox, allwanceVal);
      await waitAndClick(await homeLocators.h2StrongSpan, "h2StrongSpan");

    }
    else
      await skiptheStep("CW1EntryExpandAllowancesTextbox not displayed")
  }

  async clickOnBathRoomExpandBtn() {
    await waitAndClick(await commLocator.CWStructureBathBtn, "CWStructureBathBtn")
    await waitForDisappear(await commLocator.LoadingGif);
  }

  async clickingOnCopyBtnAreaInCWStructre() {
    //await waitForDisappear(await homeLocators.LoadingGif)
    await pauseBrowser(2000);  /// reqd 
    await this.unSavedData()

    consoleLog("5683L: " + await this.isProcessing9div.isDisplayed())
    await waitForDisappear(await this.isProcessing9div);
    await pauseBrowser(1000);
    await waitForDisappear(await this.loadingTakeOffs);

    const isCWareaCcopyBtnEnabled = await (await homeLocators.copyCWAreaBtn).isEnabled();
    await setSharedStore("isCWareaCcopyBtnEnabled", isCWareaCcopyBtnEnabled)

    if (isCWareaCcopyBtnEnabled)
      await waitExtraAndClick(await this.copyCWArea, "Copy CW area in CW structure", EXTRA_WAIT_FOR_TIMEOUT / 2);
    else {
      await markTestFailed("Copy CW area in CW structure is disabled")
    }

  }

  async validateCopyAreaModalIsDisplayed() {
    //consoleLog("isCWareaCcopyBtnEnabled is false -  CopyModalNotClicked : " + await getSharedStore("isCWareaCcopyBtnEnabled"))
    if (await getSharedStore("isCWareaCcopyBtnEnabled")) {
      await expectToBeDisplayed(await this.copyAreaModal, "Copy Area modal");
      //await this.CloseTheModal("CopyingArea")  
    }
    else {
      await markTestFailed('CWarea_Ccopy_button_is_disabled')
      consoleLog("isCWareaCcopyBtnEnabled is false -  CopyModalNotClicked")
    }
  }

  async validateAllTheRoomsAreExpanded() {
    await waitForDisappear(await homeLocators.LoadingGif)
    // const elms = await $$("(//span[contains(text(),'Loading Areas...')])");
    // consoleLog("5212L " + elms.length)

    // consoleLog("5214L: " + (await await $("(//span[contains(text(),'Loading Areas...')])").isDisplayed()))
    // consoleLog("5209L this.isProcessingdiv :" + await this.isProcessingdiv.isDisplayed())
    await waitForDisappear(await this.isProcessingdiv);

    const processingcnt = await this.isProcessingSpanCnt.length

    const isProcessSpan = await getWebElement(this.isProcessingSpanxx, processingcnt);

    consoleLog("5254L " + await (await isProcessSpan).isDisplayed())

    if (await (await isProcessSpan).isDisplayed())
      await waitForDisappear(await isProcessSpan);

    //await pauseBrowser(20000); /// reqd 
    //consoleLog("5212L this.isProcessingdiv :" + await this.isProcessingdiv.isDisplayed())
    await waitForDisappear(await this.isProcessingdiv);
    const elmss = await $$("(//span[contains(text(),'Loading Areas...')])");
    // consoleLog("5212L " + elmss.length)
    //consoleLog("5216L this.isProcessingdiv :" + await this.isProcessingdiv)
    consoleLog("5268L: " + (await await $("(//span[contains(text(),'Loading Areas...')])").isDisplayed()))

    //await scrollIntoViewfn(await $(`(//span[contains(text(),'Loading Areas...')])[${elms.length}]`))
    await waitForDisappear(await $("(//span[contains(text(),'Loading Areas...')])"), "Loading Areas... icon appears")

    await expectToBeDisplayed(await this.roomExpandIcon, "All room Expand Icons");
    // if (await (await $("div[class='unsavedChanges'] div strong").isDisplayed()))
    //   await this.unsavedAlert();
  }

  async clickingOnCollapseRoomBtn() {
    await waitAndClick(await this.collapseRoomBtn, "collapse Room button");
  }

  async validateAllTheRoomsAreCollapsed() {
    await expectToBeDisplayed(await this.roomCollapseIcon, "All Rooms collapse Icons");
    await this.unSavedAlert();
  }

  async clickingOnAddNewRoomBtnCWStrucutrePage() {
    await waitAndClick(await this.addNewRoomBtnCW, "add New Room button in CW Structure page");
  }

  async validateAddNewRoomModalIsDisplayed() {
    await expectToBeDisplayed(await this.addNewRoomModal, "Add New Room Modal");
    await sendKeyStroke("Escape");
  }

  async clickingOnDetailsOptionCWDropdown() {
    await waitForDisappear(await homeLocators.LoadingGif)
    await waitAndClick(await this.CWDD, "CW dropdown");
    await pauseBrowser(500);
    await waitAndClick(await this.detailsOption, "details option in CW dropdown");
  }

  async validateAllRoomsexpandedInCWDetails() {
    //await pauseBrowser(2000);
    //const elmCount = await $$("(//strong[contains(text(),'Loading ...')])")
    await pauseBrowser(20000);
    //consoleLog("L5262: " + await await $("(//strong[contains(text(),'Loading ...')])").isDisplayed())

    //await waitForDisappear(await $(`(//strong[contains(text(),'Loading ...')])[${elmCount.length}]`), "Loading... icon count " + elmCount)

    await expectToBeDisplayed(await this.applyProducts, "Apply Products");
  }

  async validateAllTheRoomsAreCollapsedDetails() {
    await expectToBeDisplayed(
      await this.roomCollapseIcon2,
      "All Rooms collapse Icons in details"
    );
  }

  async clickingOnViewOptionsBtnInLSOPage(link) {
    await waitAndClick(
      await this.viewOptionsBtn,
      '  view options button in LSO"' + link + '"  page'
    );
  }

  async validateOptionsTableIsDisplayedInLSOPage(link) {
    await expectToBeDisplayed(
      await this.lsoEXportTable,
      'options table in LSO "' + link + '" page'
    );
  }

  async clickingOnHistoryBtnProductSetupProductEditorPage() {
    await waitAndClick(
      await this.historyBtn,
      " history button in product  setup product editor page"
    );
  }

  async validateHistoryModalProductSetupPage() {
    await expectToBeDisplayed(
      await this.historyModal,
      "history modal in product setup product editor page"
    );
  }

  async createProduct(dt) {
    try {
      const row = dt.hashes();

      await waitForDisappear(await homeLocators.loadingProducts)
      await pauseBrowser(1000);
      await waitForDisappear(await homeLocators.loadingProducts)
      await selectByTxt(await homeLocators.productCatDd, row[0].Product_Category, row[0].Product_Category);
      await waitForDisappear(await homeLocators.loadingProducts)
      await sendKeys(await homeLocators.productVendorTxt, row[0].Vendor, row[0].Vendor)
      await waitForDisappear(await homeLocators.loadingProducts)

      await sendKeys(await homeLocators.productLengthTxt, 12, 'dimension length')
      await sendKeys(await homeLocators.productWidthTxt, 6, 'dimension width')

      const ILG_ProdNumber = row[0].ILG_Product_Number + randomNum(10000);

      const stlName = row[0].Style_Name + '_' + randomText()

      await sendKeys(await homeLocators.productLineTxt, row[0].Product_Line, row[0].Product_Line)
      await sendKeys(await homeLocators.ILG_ProdNumberTxt, ILG_ProdNumber, ILG_ProdNumber)

      await sendKeys(await homeLocators.productStyleNumberTxt, row[0].Style_Number, row[0].Style_Number)
      await sendKeys(await homeLocators.productStyleNameTxt, stlName, stlName)

      await setSharedStore("productStyleNameTxt", stlName)


      await sendKeys(await homeLocators.privateLabelStyleNameTxt, stlName, stlName)

      await sendKeys(await homeLocators.productMaterialTypeTxt, row[0].Material_Type, row[0].Material_Type)
      await sendKeys(await homeLocators.productStyleTypeTxt, row[0].Material_Type, row[0].Material_Type)

      await scrollIntoViewfn(await homeLocators.Flooring_SuitabilityChkbx)
      await waitAndClick(await homeLocators.Flooring_SuitabilityChkbx, "Flooring_Suitability Chekbox")

      await selectBytheIndex(await homeLocators.IsFlooringSuitedClassDd, 3)

      await waitForDisappear(await homeLocators.loadingProducts)

      await waitAndClick(await homeLocators.CW_SuitabilityChkbx, "CW_Suitability Chekbox")
      await pauseBrowser(1000);
      await selectBytheIndex(await homeLocators.CW_ProductTypeDd, 3)
      await waitForDisappear(await homeLocators.loadingProducts)

      const colorNum = randomNum(100)

      await sendKeys(await homeLocators.productColorNameTxt, 'HollyTeak_' + colorNum, "productColorName")
      await sendKeys(await homeLocators.productColorNumberTxt, 'HT_' + colorNum, "productColorNumber")
      await sendKeys(await homeLocators.ProductPatternNameTxt, 'HT_Ptrn_' + colorNum, "ProductPatternName")

      await pauseBrowser(1000);

      (await homeLocators.ProductMaterialCostTxt).doubleClick();
      await sendKeys(await homeLocators.ProductMaterialCostTxt, 10.0, "ProductMaterialCost")

      await pauseBrowser(1000);
      await (await homeLocators.FreightCostTxt).doubleClick();
      await sendKeys(await homeLocators.FreightCostTxt, 0.03, "FreightCost")

      await pauseBrowser(1000);

      (await homeLocators.MiscMaterialCostTxt).doubleClick()
      await sendKeys(await homeLocators.MiscMaterialCostTxt, 1.0, "MiscMaterialCost")

    } catch (error) {
      console.error(error);
    }
  }

  async saveData() {
    await handleAlert("5797")
    await waitAndClick(await homeLocators.koSaveBtn, 'Save Button');
    await waitForDisappear(await homeLocators.LoadingGif);
    //await pauseBrowser(1500);
    await expectToBeDisplayed(await homeLocators.greenSuccessDiv, "greenSuccessDiv");
  }

  async searchProduct(product) {

    const prodName = await getSharedStore("HDS_product_name")

    if (!prodName) {
      product = product.replace(/^"(.+(?="$))"$/, '$1');

      consoleLog("5415L product name: " + prodName)
      await this.searchCommunity(product)
    } else {
      await this.searchCommunity(prodName)
    }
  }

  async clickOpenButton(el = '') {

    await (await homeLocators.grdData).waitForDisplayed({ timeout: 5000 })

    if (await (await homeLocators.openButtonHyp).isDisplayed())
      await waitAndClick(await homeLocators.openButtonHyp, el)
    else
      await waitAndClick(await homeLocators.openButtonHypId, el)
  }

  async clickProductsLink() {
    await waitAndClick(await homeLocators.productsLink, "Products link")
    /// product list open with atest keyword in search testbox
  }

  async clickAKeyAttribute() {
    try {
      await (await homeLocators.ILGProductNumberTxt).waitForDisplayed({ timeout: 10000 })
      let ILGProductNumber = await getValueOfElement(await homeLocators.ILGProductNumberTxt)
      await setSharedStore("ILGProductNumber", ILGProductNumber)
      // let productLineTxt = await getValueOfElement(await homeLocators.productLineTxt);

      await waitAndClick(await homeLocators.productLineTxt, "productLine textbox");
      await expectToBeDisplayed(await homeLocators.confirmAlert, "confirm alert");

      await waitAndClick(await homeLocators.confirmAlertYes, "click Yes on alert");

      await (await homeLocators.ILGProductNumberTxt).waitForDisplayed({ timeout: 1000 });
      await expectToBeEmpty(await getValueOfElement(await homeLocators.ILGProductNumberTxt), ILGProductNumber + " ILGProductNumber ");

    } catch (error) {
      console.error(error);
    }
  }

  async saveProductWithSameILG_No() {

    let productLineTxt = await getValueOfElement(await homeLocators.productLineTxt);
    const rndNum = randomNum(1000);
    await sendKeys(await homeLocators.productLineTxt, productLineTxt + ' ' + randomText() + rndNum);
    await sendKeys(await homeLocators.ILGProductNumberTxt, await browser.sharedStore.get("ILGProductNumber")); //// use same ILG num 
    await this.clickSaveProduct(true)
  }

  async saveProductWithNewILG_No() {
    const rndNum = randomNum(1000);
    const rndText = randomText()

    let productLineTxt = await getValueOfElement(await homeLocators.productLineTxt);
    //await sendKeysSetValue(await homeLocators.productLineTxt, 'Z-' + rndNum + ' ' + productLineTxt);

    const editStr = 'Tan_teak' + "_Z" + rndText + rndNum
    await sendKeysSetValue(await homeLocators.productLineTxt, rndText + '_Tan_teak' + "_" + rndNum, "productLineTxt");

    // let productPvtLabelStyleName = "Z-" + getDateMonth() + ' ' + (await getValueOfElement(await homeLocators.privateLabelStyleNameTxt));
    let productPvtLabelStyleName = editStr + ' ' + getDateMonth();

    const ILG_product_no = "ILG-1122-3304-" + randomIntFromInterval(100000, 999999);
    await sendKeys(await homeLocators.ILGProductNumberTxt, ILG_product_no, "ILGProductNumberTxt");
    await sendKeysSetValue(await homeLocators.privateLabelStyleNameTxt, productPvtLabelStyleName, "privateLabelStyleNameTxt");

    await this.clickSaveProduct(false, ILG_product_no, productPvtLabelStyleName)
  }

  async clickSaveProduct(validation, ILG_product_no = '', productStylEditedName = '') {
    await waitAndClick(await homeLocators.koSaveBtn, "save button");
    if (validation) {
      await expectToBeDisplayed(await homeLocators.redMessageDiv, "The ILG Product Number is already in use")
      await sendKeyStroke("Escape");

      await this.clickingOnProductsList()
      await acceptTheAlert()

    } else {
      await expectToBeDisplayed(await homeLocators.greenSuccessDiv, "The Product edited")
      if (ILG_product_no)
        await setSharedStore("ILG_product_no", ILG_product_no)
      if (productStylEditedName)
        await setSharedStore("productStylEditedName", productStylEditedName)
    }

  }

  async addstandardProductToCW(product) {
    //try {
    product = product.replace(/^"(.+(?="$))"$/, '$1')
    await this.searchAndAddProduct(false, product);  // false for CW
    await pauseBrowser(2000)
    await (await homeLocators.CW_productColorRd).waitForDisplayed({ timeout: 5000 })
    await waitAndClick(await homeLocators.CW_productColorRd, "productColor radio button")
    await this.clickSaveStandardsBtn();
    // } catch (error) {
    //  await markTestFailed(error)
    // }
  }

  async addStandardProductToFlooring(product) {

    product = await product.replace(/^"(.+(?="$))"$/, '$1')

    await this.searchAndAddProduct(true, product);
    console.log("product addStandardProductToFlooring ", product);

    await pauseBrowser(3000) // required
    await (await homeLocators.productdColorRd).waitForDisplayed({ timeout: 5000 })

    const NSI_SellPriceLength = (await homeLocators.NSI_SellPriceTxtCount).length

    // consoleLog("await homeLocators.productdColorRd " + await await homeLocators.productdColorRd.isDisplayed())
    // consoleLog("NSI_SellPriceLength -- " + NSI_SellPriceLength)

    const nsi = await getWebElement(homeLocators.NSI_SellPriceElPart, NSI_SellPriceLength)
    await sendKeys(await nsi, 8)
    const sellPriceTxtLength = (await homeLocators.SellPriceTxtCount).length
    const sell = await getWebElement(homeLocators.SellPriceElPart, sellPriceTxtLength)
    await sendKeys(await sell, 9)
    await waitAndClick(await homeLocators.productdColorRd, "productColor radio button")

    await this.clickSaveStandardsBtn(true);

  }

  async clickNoProductChosen(srv = 'Flooring') {

    await (await homeLocators.LoadingGif)

    if (srv == "Flooring") {
      // await (await homeLocators.noProductsChosenLbl).waitForDisplayed({ timeout: 5000 })
      // if (await (await homeLocators.noProductsChosenLbl).isDisplayed())
      await waitAndClick(await homeLocators.chkShowNoProductsChosen_flr, "chkShowNoProductsChosen_flr");
    } else {
      //await (await homeLocators.noProductsChosenLbl).waitForDisplayed({ timeout: 5000 })
      //if (await (await homeLocators.noProductsChosenLbl).isDisplayed())
      await waitAndClick(await homeLocators.chkShowNoProductsChosen_CW, "chkShowNoProductsChosen_CW")
    }
  }

  async clickSaveStandardsBtn(isFlr = false) {

    await this.saveBtnGreenXclick();

    console.log("clickSaveStandardsBtn()", await getSharedStore("HDS_product_name"));

    if (await getSharedStore("HDS_product_name")) {
      let elm;
      if (isFlr) {
        elm = await getWebElement("//*[contains(text(),'xx')]", await getSharedStore("HDS_product_name"))
      } else {
        elm = await getWebElement("//*[contains(text(),'xx')]", await getSharedStore("HDS_product_name"))
      }

      consoleLog("5509L elm---" + await elm.isDisplayed())

      // await expectToBeDisplayed(await elm, await getSharedStore("HDS_product_name"))
    }
  }

  async saveBtnGreenXclick() {
    await waitAndClick(await homeLocators.saveStandardsBtn, "saveStandardsBtn");
    await (await homeLocators.LoadingGif).waitForDisplayed({ timeout: 5000 });
    await waitForDisappear(await homeLocators.LoadingGif, "Saving div");

    await (await homeLocators.greenSuccessAlertDiv).waitForDisplayed({ timeout: 5000 });
    await expectToBeDisplayed(await homeLocators.greenSuccessAlertDiv, "green success message");

    await waitAndClick(await homeLocators.greenXBtn, "close X button");
    await sendKeyStroke('Escape');
  }

  async cmdSaveSuccess(elmName = "Save button") {
    await waitAndClick(await homeLocators.cmdSave, elmName);
    await waitForDisappear(await homeLocators.isProcessingdiv, "Saving div");

    await (await homeLocators.greenSuccessAlertDiv).waitForDisplayed({ timeout: 5000 });
    await expectToBeDisplayed(await homeLocators.greenSuccessAlertDiv, "green success message");

  }

  async searchAndAddProduct(isFlooring, product) {
    try {
      if (isFlooring)
        await selectByTxt(await homeLocators.cboFlooringCategories, "Tile Rectangle");
      else
        await selectByTxt(await homeLocators.cboCWCategories, "Tile Rectangle");

      await this.selectVendor();

      //await pauseBrowser(1000);
      await waitAndClick(await homeLocators.modalSearchBtn, "modalSearch button");
      await waitForDisappear(await homeLocators.searchLoading);
      //// productStyleNameTxt

      const tan_teakPrdName = await getSharedStore("HDS_product_name")

      consoleLog("productStyleNameTxt--: " + await getSharedStore("productStyleNameTxt"));

      console.log(isFlooring + " isFlooring | searchAndAddProduct() tan_teakPrdName", tan_teakPrdName);
      /// //span[contains(text(),'xx')]/preceding-sibling::input
      let elm;
      let HDS_product_name;

      if (tan_teakPrdName) {
        elm = await getWebElement("(//table[@id='search-results-table']//span[contains(text(),'xx')])[1]", tan_teakPrdName)
        HDS_product_name = await getTextOfElement(elm, tan_teakPrdName + " Product label")

        if (HDS_product_name != 'element_not_existing') {

          elm = await getWebElement(homeLocators.tan_teakPrdRd, product)
          await setSharedStore("HDS_product_name", HDS_product_name)

        } else {
          console.log(tan_teakPrdName + " searchAndAddProduct() tan_teakPrdName HDS_product_name ", HDS_product_name);
        }
      } else {
        elm = await getWebElement(homeLocators.tan_teakPrdRd, product)
        HDS_product_name = await getTextOfElement(await homeLocators.tan_teakPrdLbl, "tan_teak Product label")
        console.log("searchAndAddProduct() HDS_product_name ", HDS_product_name);
        await setSharedStore("HDS_product_name", HDS_product_name)
      }
      await waitAndClick(await elm, "product radio button");
      await waitAndClick(await homeLocators.applyBtn, "apply button");
    } catch (error) {
      console.error(error);
      await markTestFailed("searchAndAddProduct error " + error.message)
    }
  }

  async clickCWProductEditBtn() {
    await waitAndClick(await homeLocators.tileGeomEditBtnRd, "tile Geometric EditBtnRd")
  }
  async clickTileMeshEditBtn() {
    await waitAndClick(await homeLocators.tileMeshEditBtn, "tile Geometric EditBtnRd")
  }

  async clickProductEdit1Btn(prod) {
    await setSharedStore("ProductVendorNameReplaced", await getTextOfElement(await homeLocators.CW_venderSpn, "CW Vender label"));

    if (prod === "last")
      await waitAndClick(await homeLocators.CW_editLastBtn, "Edit product button")
    else
      await waitAndClick(await homeLocators.CW_edit1Btn, "Edit product button")

    //await pauseBrowser(25000)
  }

  async selectNonHDSVendor(product) {
    const vendor = (await getSharedStore("ProductVendorNameReplaced")) ? await getSharedStore("ProductVendorNameReplaced") : "NO PRODUCT"

    let ddSelect = await homeLocators.flooringVendorDd;

    let str = await $$("//strong[normalize-space()='Vendor']/following-sibling::select/option")
      .map(option => option.getText())

    const totalOptions = str.length;
    const selectProductIndex = str.indexOf(vendor)

    consoleLog("totalOptions str----- selectProductIndex " + totalOptions, selectProductIndex)
    ///(//a[@title='Edit'])[11]

    if (totalOptions == 2) {
      await markTestFailed("no product vendor available")
    } else if (totalOptions == selectProductIndex + 1) {
      await ddSelect.selectByIndex(selectProductIndex - 1);
      await markTestPassed("product vendor " + selectProductIndex - 1)
    } else if (totalOptions > selectProductIndex + 1) {
      await ddSelect.selectByIndex(selectProductIndex + 1);
      await markTestPassed("product vendor " + selectProductIndex + 1)
    }

    await waitAndClick(await homeLocators.modalSearchBtn, "Search Products modal Search button")
    await waitForDisappear(await homeLocators.searchingloading)

    // if (product == 'Flooring' && await (await homeLocators.showNoItemsFoundLbl).isDisplayed()) {
    //   await selectByTxt(ddSelect, "DAL TILE (10859)")  /// fixed vender - may fail on uat or production
    //   await waitAndClick(await homeLocators.modalSearchBtn, "Search Products modal Search button")
    //   await waitForDisappear(await homeLocators.searchingloading)
    // }
    consoleLog("showNoItemsFoundLbl:-- " + await (await homeLocators.showNoItemsFoundLbl).isDisplayed() + " | str-- " + str + "str.length: " + str.length)

    if (await (await homeLocators.showNoItemsFoundLbl).isDisplayed()) {
      if (totalOptions >= selectProductIndex + 1)
        await ddSelect.selectByIndex(totalOptions - 1);
      await markTestPassed("product vendor selected " + totalOptions - 1)
    } else {
      await markTestFailed("no product available for the vendor")
    }

    await waitAndClick(await homeLocators.modalSearchBtn, "Search Products modal Search button")
    await waitForDisappear(await homeLocators.searchingloading)


    consoleLog("  homeLocators.productNamefirstSpn.isDisplayed(): " + await (await homeLocators.productNamefirstSpn).isDisplayed())

    if (await (await homeLocators.productNamefirstSpn).isDisplayed())
      await setSharedStore("productNameReplaced", await getTextOfElement(await homeLocators.productNamefirstSpn))

    await waitAndClick(await homeLocators.productsfirstRd, "productsfirstRd")
    await waitAndClick(await homeLocators.applyBtn, "Apply button")
    await pauseBrowser(1000)
    if (await (await homeLocators.closeXBtn).isDisplayed())
      await waitAndClick(await homeLocators.closeXBtn, "modal close X icon")

    if (product == "Flooring") {
      const el = await getWebElement(homeLocators.vendorProductLoc, vendor)
      await expectNotToBeDisplayed(await el, vendor + " Product vendor")
    }
    // await this.saveProductColorNSIandSell();
  }

  async saveFlrProductColorNSIandSell() {

    await waitAndClick(await homeLocators.allColoursfirstChk, "allColoursfirstChk");
    await waitAndClick(await homeLocators.prodColorsfirstRd, "product Cloursfirst Radio");

    await sendKeysSetValue(await homeLocators.NSI_SellPriceTxt, "8.00");
    await sendKeysSetValue(await homeLocators.SellPriceTxt, "9.00");

    await this.saveBtnGreenXclick();
  }

  async saveCWProductStandard(product) {
    console.log('prdt', product)
    //await pauseBrowser()
    if (product == "CW") {
      await setSharedStore("CWeditedProductName", await getTextOfElement(await homeLocators.stdProductNameLbl))
      await waitAndClick(await homeLocators.CWfirstColoursRd, "first Colours radio button");
    } else
      await waitAndClick(await homeLocators.firstColoursrd, "first Colours radio button");

    await this.saveBtnGreenXclick()

  }

  async selectVendor(vendor = "Autotest Holly") {
    await pauseBrowser(2000);
    await selectByTxt(await homeLocators.flooringVendorDd, vendor);
  }

  async validateStdEditedProduct(isFlooring = 'false') {

    const ilgProd = await getSharedStore("ILG_product_no");
    let el;
    if (isFlooring)
      el = getWebElement("(//div[contains(@id,'xx')])[1]", ilgProd)
    else
      el = getWebElement("(//div[contains(@id,'xx')])[2]", ilgProd)

    await scrollIntoViewfn(await el)
    await expectToBeDisplayed(await el, ilgProd)

  }

  async validateFlrTakeOffEditedProduct(edit = true) {

    let elm

    consoleLog("productStylEditedName: " + await getSharedStore("productStylEditedName") + " productNameReplaced: " + await getSharedStore("productNameReplaced"))

    let strSplit = await getSharedStore("productNameReplaced");

    let productStylEditedName = await getSharedStore("productStylEditedName")

    if (strSplit && productStylEditedName && ((strSplit).indexOf("'") > 0 || (await getSharedStore("productStylEditedName")).indexOf("'") > 0)) { /// if str contain single-qoute char then split the str

      //consoleLog("5955L: " + str.substring(0, 10))
      strSplit = (await getSharedStore("productNameReplaced")).split(" ")

      // if (await getSharedStore("productStylEditedName").indexOf("'") > 0) { /// if str contain single-qoute char then split the str
      const editstr = (await getSharedStore("productStylEditedName")).split(" ")

      //consoleLog("str[0] str[1]:" + strSplit[0] + " " + strSplit[1])

      if (edit)
        elm = await getWebElement("(//*[contains(normalize-space(),'xx')])[1]", editstr[0] + " " + editstr[1])
      else
        elm = await getWebElement("(//*[normalize-space()='xx'])[1]", strSplit[0] + " " + strSplit[1])
    } else {

      if (edit)
        elm = await getWebElement("(//*[contains(normalize-space(),'xx')])[1]", await getSharedStore("productStylEditedName"))
      else
        elm = await getWebElement("(//*[normalize-space()='xx'])[1]", await getSharedStore("productNameReplaced"))
    }

    if (elm) {
      await (await elm).waitForDisplayed({ timeout: 10000 })
      await scrollIntoViewfn(await elm)
      await expectToBeDisplayed(await elm, await getSharedStore("productStylEditedName"))
    } else {
      await markAPITestFailed("productStylEditedName element not found")
    }
  }

  async validateCWTakeOffEditedProduct(edit = true) {
    let elm
    consoleLog("CWeditedProductName: " + await getSharedStore("CWeditedProductName"))

    const str = (await getSharedStore("CWeditedProductName")).split(" ")
    consoleLog("5976L :" + str[0] + " " + str[1])
    if (edit)
      elm = await getWebElement("(//*[contains(normalize-space(),'xx'])[1]", str[0] + " " + str[1])

    if (elm) {
      await (await elm).waitForDisplayed({ timeout: 10000 })
      await scrollIntoViewfn(await elm)
      await expectToBeDisplayed(await elm, await getSharedStore("CWeditedProductName"))
    } else {
      await markAPITestFailed("CWeditedProductName element not found")
    }
  }

  async clickFlrProductEditBtn() {
    await waitForDisappear(await homeLocators.LoadingGif);

    const vendName = await getTextOfElement(await homeLocators.vendorProductSpn);
    if (vendName)
      await setSharedStore("ProductVendorNameReplaced", vendName)

    await waitAndClick(await homeLocators.StdProductsEditBtn, "StdProductsEdit button")
  }

  async radioButtonChecked() {

    await scrollIntoViewfn(await homeLocators.cboBuilder)

    const isElSlcted = await isElmSelected(await homeLocators.notReadyforBuyersRadioButton2)
    await expectToBeTrue(isElSlcted, 'NotReadyforBuyersRadioButton')
  }

  async BuyerReadyRdBtnChecked() {

    await scrollIntoViewfn(await homeLocators.cboBuilder)

    const isElSlcted = await isElmSelected(await homeLocators.readyforBuyersRadioButton1)

    consoleLog("isElSlcted: " + isElSlcted)

    if (isElSlcted)
      await expectToBeTrue(isElSlcted, 'readyforBuyersRadioButton')
    else
      await expectToBeTrue(!(isElSlcted), 'NotreadyforBuyersRadioButton')
  }

  async validateIfDisabled() {
    await expectToBeDisabled(await homeLocators.cboBuilder, "Builder HDS Name field")

  }

  async validateReversPlan(flagBool) {

    if (flagBool == 'true')
      await expectToBeTrue(await isElmSelected(await homeLocators.reversePlanChkBox))
    else
      await expectToBeFalse(await isElmSelected(await homeLocators.reversePlanChkBox))
  }

  async validateDesignSceAmt() {
    try {
      //td[normalize-space()='Flr design-Sce_btst 240125']/following-sibling::td[4]
      const webElm = await getWebElement(`//td[normalize-space()='${await getSharedStore("flrDesignSceName")}']/following-sibling::td[4]`)
      const amtText = await getTextOfElement(await webElm)

      await expectToHaveNonZero(parseInt(await amtText.replace(/[^\d.-]+/g, '')))

    } catch (error) {
      consoleLog(error)
    }

  }

  async validateCWDesignSceAmt() {

    try {

      await waitForDisappear(await homeLocators.LoadingGif)

      consoleLog(await getSharedStore("CW_scenarioName") + " | " + "CW_scenarioName")

      const webElm = await getWebElement(`//td[normalize-space()='${await getSharedStore("CW_scenarioName")}']/following-sibling::td[4]`)
      const amtText = await getTextOfElement(await webElm)

      await expectToHaveNonZero(parseInt(await amtText.replace(/[^\d.-]+/g, '')))

    } catch (error) {
      consoleLog(error)
    }

  }

  async storeCWDesignSceActiveAmt() {

    try {

      await waitForDisappear(await homeLocators.LoadingGif)

      const amtText = await getTextOfElement(await homeLocators.upgradeAmntLbl)

      await expectToHaveNonZero(parseInt(await amtText.replace(/[^\d.-]+/g, '')))

      await setSharedStore("CWDesignSceActiveAmt1", await amtText.replace(/[^\d.-]+/g, ''))

    } catch (error) {
      consoleLog(error)
    }
  }

  async validateCWDesignSceActiveAmt() {

    try {

      await waitForDisappear(await homeLocators.LoadingGif)

      const amtText = await getTextOfElement(await homeLocators.upgradeAmntLbl)

      await expectToHaveNonZero(parseInt(await amtText.replace(/[^\d.-]+/g, '')))

      // consoleLog("val2: " + parseInt(await amtText.replace(/[^\d.-]+/g, '')))
      await expectToNotBeEqual(await getSharedStore("CWDesignSceActiveAmt1"), parseInt(await amtText.replace(/[^\d.-]+/g, '')))

    } catch (error) {
      consoleLog(error)
    }
  }

  async modifyProductMiscPrice() {

    await scrollIntoViewfn(await this.costTab)
    let miscPrice = parseInt(await getValueOfElement(await homeLocators.miscMaterialCostInput))

    if (miscPrice < 6)
      miscPrice = miscPrice + 1;
    else
      miscPrice = 1

    consoleLog("miscPrice 6081L: " + miscPrice + " | parseInt " + parseInt(miscPrice))
    await doubleClickOnElement(await homeLocators.miscMaterialCostInput, "miscMaterialCostInput: " + parseInt(miscPrice))
    //await pauseBrowser()
    // await browser.keys( [Key.Ctrl, "ArrowLeft"])
    // await pauseBrowser()
    // await sendKeyStroke("ArrowLeft")
    // await pauseBrowser()
    // await sendKeyStroke("Backspace")
    // //await pauseBrowser(3000)
    // await (await homeLocators.miscMaterialCostInput).clearValue()

    // await waitAndClick(await homeLocators.miscMaterialCostInput, "miscMaterialCostInput: " + parseInt(miscPrice))
    // await pauseBrowser()

    if (miscPrice <= 6)
      await sendKeyStroke(` '${miscPrice}'`)
    else
      await sendKeyStroke(` '${"1"}'`)

    await waitAndClick(await homeLocators.miscMaterialCostInput, "miscMaterialCostInput: " + parseInt(miscPrice))
    await waitAndClick(await homeLocators.saveButton, "save button")
    await waitForDisplay(await homeLocators.greenSuccessDiv)
  }

  async storeCWDesignSceDetails() {

    await waitForDisappear(await homeLocators.LoadingGif)

    const amtText = await getTextOfElement(await homeLocators.roomValuesComputedLbl);
    consoleLog("amtText 6263: " + amtText)
    await setSharedStore("CWDesignScnAmt", await amtText.replace(/[^\d.-]+/g, ''))

  }

  async clickCWCopyBtn() {
    await waitAndClick(await commLocator.cmdCopyBtn, "copy button")
  }

  async enterNewCWName() {

    const scnName = (await getValueOfElement(await commLocator.scenarioNameTxt)).substring(8) + " " + randomText();
    // consoleLog("CW_scenarioName: " + scnName)

    await sendKeysSetValue(await commLocator.scenarioNameTxt, scnName)

    await setSharedStore("CW_scenarioNameLbl", (await getValueOfElement(await commLocator.scenarioNameTxt)).trim())
    // consoleLog("CW_scenarioNameLabel: " + await getSharedStore("CW_scenarioNameLbl"))
  }

  async selectActiveScenario(currtime) {

    await waitAndClick(await commLocator.newEffectiveDateChk, "newEffectiveDate Checkbox");

    if (currtime == 'Job Effective')
      await selectByTxt(await commLocator.selectDateTimeDrp, "Job Effective Date and Time");
    if (currtime == 'Set') {
      await selectByTxt(await commLocator.selectDateTimeDrp, "Set Date and Time");
      await sendKeysSetValue(await commLocator.txtEffectiveDate, "12/31/" + new Date().getFullYear())
    }
    await waitAndClick(await commLocator.activeScenarioChk, "ActiveScenario Chekbox");
  }

  async copySubmitBtn() {
    await waitAndClick(await commLocator.copySubmitBtn, "Copy-submit button")
    await waitForDisplay(await homeLocators.LoadingGif)
    await waitForDisappear(await homeLocators.LoadingGif)

    await (await homeLocators.greenSuccessAlertDiv).waitForDisplayed({ timeout: 5000 });
    await expectToBeDisplayed(await homeLocators.greenSuccessAlertDiv, "green success message");
    await sendKeyStroke('Escape');
  }

  async compareDesignScenario() {
    const str = await getWebElement(await commLocator.h2smallspan, await getSharedStore("CW_scenarioNameLbl"))
    await expectToBeDisplayed(await str, "CW_Scenario Name Label")
    const amtText = (await getTextOfElement(await homeLocators.roomValuesComputedLbl)).replace(/[^\d.-]+/g, '');
    consoleLog("amtText 6294: " + amtText)

    await expectToContainText(amtText, await getSharedStore("CWDesignScnAmt"))
  }

  async clickCWquoteStatusDd(qtStatus) {
    // await pauseBrowser()
    if (await (await homeLocators.ddlQuoteStatusCW).isEnabled())
      await selectByTxt(await homeLocators.ddlQuoteStatusCW, qtStatus)
    else {
      consoleLog("Quote Status dropdown is disabled")

      await this.clickDCbuyerCounterWallLink()
      await this.openActiveModule()
      await this.clickCWCreateQuoteBtn();
      await pauseBrowser() ///reqd
      await waitAndClick(await homeLocators.dc_buyerEditorLnk, "Buyer Editor link")
      await selectByTxt(await homeLocators.ddlQuoteStatusCW, qtStatus)
    }
  }

  async clickFlquoteStatusDd(qtStatus) {
    // await pauseBrowser()
    if (await (await homeLocators.ddlQuoteStatusFl).isEnabled())
      await selectByTxt(await homeLocators.ddlQuoteStatusFl, qtStatus)
    else {
      consoleLog("Quote Status dropdown is disabled")

      await this.clickFlooringDesignScenario()
      await this.clickOpenButtonforActive()
      await this.clickCWCreateQuoteBtn();
      await pauseBrowser() ///reqd
      await waitAndClick(await homeLocators.dc_buyerEditorLnk, "Buyer Editor link")
      await selectByTxt(await homeLocators.ddlQuoteStatusFl, qtStatus)
    }
  }

  async clickCWCreateQuoteBtn() {
    await waitAndClick(await homeLocators.btnCreateQuote, "Create Quote button");
    await waitAndClick(await homeLocators.answerYes, "Create Quote answer Yes");
  }

  async enterCurrentDate(service) {
    const todayDate = await getDateCurrent(true)
    if (service === "CW")
      await sendKeysSetValue(await homeLocators.txtEffectiveDateCW, todayDate)
    else
      await sendKeysSetValue(await homeLocators.txtEffectiveDateFl, todayDate)
  }

  async openBuyerEditor(buyerId) {
    // click on buyers link in DC
    await this.clickingOnBuyersDC();
    await this.openURL("dc__buyer_editor.aspx?Job__iJobID=" + buyerId)
  }

  async clickDCbuyerCounterWallLink() {
    await waitAndClick(await homeLocators.hypCWScenarioList, "DC buyer Counter Wall")
  }

  async closeTheBrowser() {
    await closeBrowser()
  }

  getData() {
    return super.testDataJson(CATALOG_DATA_FILE_NAME);
  }

}
export default new HomePage();

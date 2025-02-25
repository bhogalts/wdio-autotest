import { Given, When, Then } from "@cucumber/cucumber";
import { pauseBrowser, urlContainStr, } from "../helpers/customCommands.js";
import buyersPage from "../pageObjects/buyers.page.js";
import buyersReportsPage from "../pageObjects/buyers.reports.page.js";
import HomePage from "../pageObjects/home.page.js";
import quotePage from '../pageObjects/quote.page.js'
import data from "../utility/appData.js";
const envUrl = new data().getUrl();
const getExtViewerURL = new data().getExtViewerURL();

Then(/^The appropriate settings pertaining to the (.+) should be validated$/, async function (subscriber) {
    //console.log("subscriber is" + subscriber)
    await HomePage.navigateToProductListPage()
    await HomePage.validateProductDetails(subscriber)
});

Given(/^HDS Home page is displayed$/, async function () {
    if (!(await urlContainStr("/Default.aspx")))
        await HomePage.openURL(envUrl.hdsBaseUrl)

    await HomePage.expectPageTitle('- HDS');
})
When(/^Buyer details page with job_Id (.+) is opened$/, async function (job_Id) {
    await HomePage.openURL('dc__buyer_editor.aspx?Job__iJobID=' + job_Id)
    await HomePage.expectPageTitle("HDS (QA) - Buyer Information - HDS")
})
When(/^validate the reverse plan flag is turned (.+) for the buyer with job_Id (.+)$/, async function (reversePlanFlag, job_Id) {
    await HomePage.validateReversPlan(reversePlanFlag)
})
When(/^Manage User link under Security Menu is clicked$/, async function () {
    await HomePage.getManageUsers();
})
Then(/^Manage Users page is loaded$/, async function () {
    await HomePage.expectPageTitle('Manage Users - HDS')
})
When(/^Area Types link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clcikingOnAreaTypesInSiteAdmin();
})
When(/^Edge Types link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clcikingOnEdgeTypesInSiteAdmin();
    //await HomePage.expectPageTitle('Edge Types');
})
When(/^Logo Management link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clcikingOnLogoManagementInSiteAdmin();
})
When(/^Logo Management link under Site Administration Menu is clicked and loaded$/, async function () {
    await HomePage.clcikingOnLogoManagementInSiteAdmin();
})
When(/^Option Filter Rules page is loaded$/, async function () {
    await HomePage.expectPageTitle('Option Filter Rules - HDS');
})
When(/^Option Filter Rules link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clcikingOnOptionFilterRulesInSiteAdmin();
    await HomePage.expectPageTitle('Option Filter Rules - HDS');
})
When(/^the New Edge type button is clicked$/, async function () {
    await HomePage.clcikingOnNewEdgeTypesButton();
})
When(/^the Edge type Edit button is clicked$/, async function () {
    await HomePage.clcikingOnEdgeTypesEditButton();
})
When(/^the Edge type Subscribers button is clicked$/, async function () {
    await HomePage.clickOnEdgeTypeSubscribersButton();
    // await HomePage.validateEdgeTypeSubscribersModal();
})
When(/^searching for Subscriber Name on Subscribers Search Box$/, async function () {
    await HomePage.clickingOnSubscribersSearchBox();
})
When(/^Edit Subscribers List modal should only filter the Subscriber Name$/, async function () {
    await HomePage.validateSubscribersSearchResult();
})
Then(/^Edge Type Subscribers Modal displayed$/, async function () {
    await HomePage.validateEdgeTypeSubscribersModal();
})
When(/^New Edge Type Modal displayed$/, async function () {
    await HomePage.validateNewEdgeTypesModal();
})
Then(/^Edge Types Edit Modal displayed$/, async function () {
    await HomePage.validateEdgeTypesEditModal();
})
Then(/^Close (.+) Modal$/, async function (modal) {
    await HomePage.CloseTheModal(modal);
})
Then(/^Close (.+) modal pop-up$/, async function (modal) {
    await HomePage.CloseModalWindow(modal);
})
Then(/^Close (.+) window$/, async function (page) {
    // console.log('modal ----------- ' + page)
    await HomePage.closeTheWindow(page);
})
When(/^the Edge type Disable button is clicked$/, async function () {
    await HomePage.clickDisableEdgeTypesButton();
});

Then(/^Edge Types Disable Alert displayed$/, async function () {
    await HomePage.validateConfirmAlert()
});

Then(/^logo Delete confimation Alert displayed$/, async function () {
    await HomePage.validateConfirmAlert()
});

Then(/^Close the Alert with No button$/, async function () {
    await HomePage.dismissDisableEdgeTypesAlert()
});

Then(/^Area Types page is loaded$/, async function () {
    await HomePage.expectPageTitle('Area Types - HDS');
})
Then(/^Logo Management page is loaded$/, async function () {
    await HomePage.expectPageTitle('Logo Management - HDS')
})
Then(/^Edge Types page is loaded$/, async function () {
    await HomePage.expectPageTitle('Edge Types - HDS');
})
When(/^the New button is clicked in the site-level Area Type page$/, async function () {
    await HomePage.clickingONNewButtonInAreaType();
})
When(/^the New Logo button is clicked in the site-level Logo Management page$/, async function () {
    await HomePage.clickingONNewButtonInLogoManagement();
})
When(/^the Edit button is clicked in the site-level Logo Management page$/, async function () {
    await HomePage.clickingONEditButtonInLogoManagement();
})
When(/^the Edit Builders button is clicked in the site-level Logo Management page$/, async function () {
    await HomePage.clickingONEditBuildersButtonInLogoManagement();
})
When(/^the Delete button is clicked in the site-level Logo Management page$/, async function () {
    await HomePage.clickDeleteLogoButtonInLogoManagement();
})
Then(/^the modal for creating new Area type is displayed in the site-level Area Type page$/, async function () {
    await HomePage.validateAddDefaultAreaPopUpIsDisplayed();
})
Then(/^the modal for creating new Logo is displayed in the Logo Management page$/, async function () {
    await HomePage.validateNewLogoModalIsDisplayed();
})
Then(/^the modal for Edit Logo is displayed in the Logo Management page$/, async function () {
    await HomePage.validateEditLogoModalIsDisplayed();
})
Then(/^the modal for Edit Assigned Builders is displayed in the Logo Management page$/, async function () {
    await HomePage.validateEditBuildersModalIsDisplayed();
})
When(/^searching for Taylor Morrison NC Raleigh Subscriber Name on the search Box$/, async function () {
    await HomePage.searchforSubscriberNameonEditBuilderModal();
})
Then(/^only displayed the searched subscriber$/, async function () {
    await HomePage.validateOnlySearchedSubscriberDisplayed();
})
When(/^the Edit button is clicked for a randomly selected AreaType in the site-level Area Type page$/, async function () {
    await HomePage.clckingOnEditButtonINAreaType();
})
Then(/^the Area Type editor Modal is displayed in the site-level Area Type page$/, async function () {
    await HomePage.valiadteEditDefaultAreaPopUpIsDisplayed();
})
When(/^the Disable button is clicked for a randomly selected AreaType in the site-level Area Type page$/, async function () {
    await HomePage.clickingOnDisableButtonInAreaTypes();
})
Then(/^the modal for disabling an Area type is displayed in the site-level Area Type page$/, async function () {
    await HomePage.validateDisableDefaultAreaPopUpIsDisplayed();
})
When(/^the Delete button is clicked for a randomly selected AreaType in the site-level Area Type page$/, async function () {
    await HomePage.clickingOnDeleteButtonAreaTypes();
})
Then(/^the modal for deleting an Area type is displayed in the site-level Area Type page$/, async function () {
    await HomePage.validateDeleteDefaultArea();
})
When(/^Assign Take Offs page link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnAssignTakeOffs();
})
Then(/^Assign Take Offs page is loaded$/, async function () {
    await HomePage.expectPageTitle('Assign Take Offs - HDS');
})
When(/^the Missing Quantities Report link in the Site Admin menu is clicked$/, async function () {
    await HomePage.clickingOnMissingQuantitiesReport();
})
Then(/^the Report Viewer page loaded$/, async function () {
    await HomePage.expectPageTitle('Report Viewer - HDS');
})
When(/^the Edit button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.clickingOnEditButtonInAssignTakeOffs();
})
Then(/^the take Off editor Modal is displayed in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.validateTakeOffEditorModalIsDisplayed();
})
When(/^the Delete button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.clickingOnDeleteBtnInAssignTakeOff();
})
Then(/^the Modal for deleteing a take off is displayed in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.validateDeleteModalAT();
})
When(/^the Disable button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.clickingOnDisableButtonAssignTakeOffs();
})
Then(/^the Modal for disabling a take off is displayed in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.validateDisableTakeOffPopUpIsDisplayed();
})
When(/^the Add take off button is clicked for a randomly selected Area Type in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.clickingOnAddTakeOffButtonInareaType();
})
Then(/^the Modal for adding a take off is displayed in the site-level Assign Take Offs list page$/, async function () {
    await HomePage.validateAddTakeOffPopUpIsDisplayed();
})
Given(/^Patterns link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnPatterns();
})
Then(/^Patterns page is loaded$/, async function () {
    await HomePage.expectPageTitle('Patterns - HDS');
})
When(/^the New Pattern button is clicked in the site-level Patterns list page$/, async function () {
    await HomePage.clickingOnNewPatternButtonInPatterns();
})
Then(/^the New Pattern Modal is displayed in the site-level patterns list page$/, async function () {
    await HomePage.validateAddPatternPopUpIsDisplayed();
})
Given(/^Fireplaces Area Type is selected$/, async function () {
    await HomePage.selectingAreaTypeInPatterns();
})
When(/^the Edit button is clicked for a randomly selected Pattern in the site-level Pattern page$/, async function () {
    await HomePage.clckingOnEditBtnInSelectedPattern();
})
When(/^the Disable button is clicked for a randomly selected Pattern in the site-level Patterns list page$/, async function () {
    await HomePage.clickingOnDisableBtnInPatterns()
})
Then(/^the pattern editor Modal is displayed in the site-level patterns list page$/, async function () {
    await HomePage.validateEditPatternModalIsDisplayed();
})
When(/^the Copy button is clicked for a randomly selected Pattern in the site-level Patterns list page$/, async function () {
    await HomePage.clckingOnCopyButtonInPatterns();
})
Then(/^the Copy Pattern Modal is displayed in the site-level patterns list page$/, async function () {
    await HomePage.validateCopyPatternModalIsDisplayed();
})
Given(/^the (.+) is clicked for a randomly selected Pattern in the Patterns list page$/, async function (button) {
    await HomePage.clickingOnButtonsInPatterns(button);
})
When(/^the hide link is clicked in the modal displayed in the site-level (.+) page$/, async function (pattern) {
    await HomePage.clickingOnHideLinkInPatternModal(pattern);
})
When(/^the hide link is clicked in the (.+) modal$/, async function (pattern) {
    await HomePage.clickingOnHideLinkInPatternModal(pattern);
})
Then(/^the pattern image is not displayed in (.+) modal$/, async function (pattern) {
    await HomePage.validatePatternImgIsNotDisplayed(pattern);
})
When(/^the show link is clicked in the (.+) modal$/, async function (pattern) {
    await HomePage.clickingOnShowLinkInPatternModal(pattern);
})
When(/^the show link is clicked in the modal displayed in the site-level (.+) page$/, async function (pattern) {
    await HomePage.clickingOnShowLinkInPatternModal(pattern);
})
Then(/^the pattern image is displayed in (.+) modal$/, async function (pattern) {
    await HomePage.validatePatternImgIsDisplayed(pattern);
})
Then(/^close (.+) Modal with click$/, async function (button) {
    await HomePage.closeModal(button);
})
When(/^the image is clicked in the Pattern Editor modal$/, async function () {
    await HomePage.clickingOnPatternUpdateImg();
})
Then(/^file upload field is displayed in the Pattern editor modal$/, async function () {
    await HomePage.validateUploadFieldIsDisplayedInThePatternEditorModal();
})
When(/^Tagging Product Categories page link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnTaggingProductCategories();
})
Then(/^the Disable Pattern Modal is displayed in the site-level patterns list page$/, async function () {
    await HomePage.validateDisablePatternModalIsDisplayed();
})
When(/^the Add New TakeOff button is clicked for a randomly selected Pattern in the site-level Patterns list page$/, async function () {
    await HomePage.clickingOnAddNewTakeOffButton();
})
Then(/^the Add New TakeOff Modal is displayed in the site-level patterns list page$/, async function () {
    await HomePage.validateAddTakeOffPopUpIsDisplayed();
})
When(/^the 'Tracer' button is clicked for a randomly selected Pattern in the site-level Patterns list page$/, async function () {

    await HomePage.clickingOnTracerBtnInPatterns();
})
Then(/^A new window for editing CW Pattern tracer is opened from the Site-Admin Patterns page$/, async function () {
    await HomePage.validateNewWindowForEditingCWPatternTracerIsOpened();
})
When(/^Category Service Offering Next Page button is clicked the page count increases$/, async function () {
    await HomePage.clickNextPageButton()
});

Then(/^Category Service Offering Prev Page button is clicked the page count decreases$/, async function () {
    await HomePage.clickPreviousPageButton()
});


Then(/^Tagging Product Categories page is loaded$/, async function () {
    await HomePage.expectPageTitle('Tagging Product Categories - HDS');
})
When(/^Buyer Types Page link under Site Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnBuyerTypes();
})
Then(/^Buyer Types Page is loaded$/, async function () {
    await HomePage.expectPageTitle('Buy Type List - HDS');
})
When(/^the New button is clicked in the Buyer Type list page$/, async function () {
    await HomePage.clickingOnNewButtonInBuyerTypes();
})
Then(/^the Buyer type editor page under Site Admin menu is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Buyer Types Editor - HDS');
})
When(/^the Open button is clicked for a randomly selected Buyer type in the Buyer Types list page$/, async function () {
    await HomePage.clickingOnOpenButtonInBuyerTypes();
})
When(/^Category Service Offering page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnCategoryServiceOffering();
})
Then(/^Category Service Offering page is loaded$/, async function () {
    await HomePage.expectPageTitle('Category Service Offering - HDS');
})
When(/^the New button is clicked in the Category Service Offering list page$/, async function () {
    await HomePage.clickingOnCategoryServiceOffering();
    await HomePage.clickOnNewBtnCatServOffering();
    //#_ctl0_body_lnkAddNew
})
Then(/^the Category Service Offering editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Category Service Offering Editor - HDS')
})
When(/^the Open button is clicked for a randomly selected Category in the Category Service Offering list page$/, async function () {
    await HomePage.clickingOnOpenButtonInCategoryServiceOffering();
})
Given(/^Subscriber Settings page link under Administration Menu is clicked$/, async function () {
    await HomePage.clicikingSubscriberSettings();
})
Given(/^Subscriber Settings page link under Administration Menu is clicked - (.+)$/, async function (service) {
    await HomePage.clicikingSubscriberSettings();
})
Then(/^Subscriber Settings page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Subscriber Settings - HDS');
})
//When(/^drop down install for (.+) clicked$/, async function(Service_Offering){
//await HomePage.clickingOnSubscriberSettingsPageTab2(Service_Offering);
//})
When(/^the Global Settings Tab is clicked - (.+)$/, async function (service) {
    await HomePage.clicikingSubscriberSettingsGlobal(service);
})
When(/^the ERP Settings Tab is clicked$/, async function () {
    await HomePage.clicikingSubscriberSettingsERP();
})
When(/^ERP New button clicked$/, async function () {
    await HomePage.clicikingERPNewButton();
})
When(/^the Modal search clicked and results are shown in the modal$/, async function () {
    await HomePage.clicikingERPModalSearchButton();
})
Then(/^ERP Modal is closed$/, async function () {
    await HomePage.closeERPSearchModal();
})
When(/^each ERP Branch Available Lists Displayed$/, async function () {
    await HomePage.valiadteAvailableBranches();
})
When(/^ERP New button clicked, ERP Modal box displayed$/, async function () {
    await HomePage.clicikingERPNewButton();
    // await HomePage.valiadteErpImportMessageDialogModalOpen();
})
When(/^ERP Available branches model popped up ErpImportMessageDialogOpen$/, async function () {
    await HomePage.valiadteErpImportMessageDialogModalOpen();
})
When(/^drop down install for (.+) clicked$/, async function (Service_Offering) {
    await HomePage.clickOnFlrgInstallWasteFactor2(Service_Offering);
})
Then(/^drop down for showing max install Method waste factor is displayed for (.+)$/, async function (service) {
    await HomePage.valiadteInstallWasteFactorTablePanelIsDisplayed(service);
})
When(/^the (.+) tab is clicked in the Subscriber Settings page$/, async function (SubscriberSettingsPageTab) {
    await HomePage.clickingOnSubscriberSettingsPageTab(SubscriberSettingsPageTab);
})
Then(/^the panel for (.+) tab is displayed in the Subscriber Settings page$/, async function (SubscriberSettingsPageTab) {
    await HomePage.validatePanelForSubscriberSettingsPageTabIsDisplayed(SubscriberSettingsPageTab);
})
When(/^Pattern Availability page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnPatternAvailability();
})
Then(/^Pattern Availability page is loaded$/, async function () {
    await HomePage.expectPageTitle('Pattern Availability - HDS');
})
Then(/^Expand All button is clicked pattren images appear for every block$/, async function () {
    await HomePage.clickPattrenAvailabilityExpandAllBtn();
})
Then(/^Collapse All button is clicked pattren images disappear for every block$/, async function () {
    await HomePage.clickPattrenAvailabilityCollapseAllBtn();
})
When(/^Flooring Groups page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnFlooringGroups();
})
Then(/^Flooring Groups page is loaded$/, async function () {
    await HomePage.expectPageTitle('Flooring Groups - HDS');
})
When(/^the New button is clicked in the in the Flooring Groups list page under Administration Menu$/, async function () {
    await HomePage.clckingOnNewButtonInFlooringGroups();
})
Then(/^the Flooring Groups editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Flooring Group Editor - HDS');
})
When(/^Open button is clicked for a randomly selected group in the flooring group list page$/, async function () {
    await HomePage.clickingOnOpenButtonFlooringGroups();
})
When(/^the 'view' button is clicked in the Flooring Group Editor page under Administration menu$/, async function () {
    await HomePage.clickingOnViewButtonFlooringGroups();
})
Then(/^the view history page for the flooring group is loaded$/, async function () {
    await HomePage.expectPageTitle('Flooring Group History - HDS');
})
When(/^Diagram Colors page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnDiagramColors();
})
Then(/^Diagram Colors page is loaded$/, async function () {
    await HomePage.expectPageTitle('Diagram Color Preferences - HDS');
    await HomePage.letLoadingDisappear()
})
When(/^About page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnAboutLink();
})
Then(/^About page is loaded$/, async function () {
    await HomePage.expectPageTitle('About - HDS');
})
When(/^Design Extras page link under Administration Menu is clicked for (.+)$/, async function (ServiceOffering) {
    await HomePage.clickingOnDesignExtras(ServiceOffering);
})
Then(/^(.+) Design Extras page is loaded$/, async function (service) {
    await HomePage.expectPageTitle('HDS (QA) - Design Extras - HDS');
    await HomePage.letLoadingDisappear()
})
When(/^Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page$/, async function () {
    await HomePage.clickingOnOpenButtonInCounterWallDesignExtras();
})
When(/^Open button is clicked for a randomly selected design Extra in (.+) Design Extras list page$/, async function (service) {
    await HomePage.clickingOnOpenButtonInCounterWallDesignExtras();
})
When(/^Space tree for the subscriber is clicked to expand to next level$/, async function () {
    const level2Div = false
    await HomePage.clickExpandSpaceTree(level2Div);
})
When(/^Space tree for the subscriber is clicked to expand to next level in (.+) Design Extras list page$/, async function (service) {
    const level2Div = false
    await HomePage.clickExpandSpaceTree(level2Div);
})
Then(/^Space tree for next level is clicked to expand in (.+) Design Extras list page$/, async function (service) {
    await HomePage.clickExpandSpaceTree();
    await pauseBrowser(1000);
    await HomePage.clickCollapseSpaceTree();
})
Then(/^Space tree for next level is clicked to expand$/, async function () {
    await HomePage.clickExpandSpaceTree();
    await pauseBrowser(1000);
    await HomePage.clickCollapseSpaceTree();
})
Then(/^the design extra editor panel is displayed in the (.+) design extra page$/, async function (service) {
    await HomePage.valiadteDesignExtrasEditorPanelIsDisplayed();
})
When(/^the New button is clicked in the subscriber Design Extra list page for (.+)$/, async function (service) {
    await HomePage.clickingOnNewButtonInDECounterWall();
})

// When(/^the New button is clicked in the subscriber Design Extra list page$/, async function () {
//     await HomePage.clickingOnNewButtonInDECounterWall();
// })
When(/^editor page for (.+) Design Extra are Saved with given attributes$/, async function (serviceOffering, dt) {
    await HomePage.createNewDesignExtra(serviceOffering, dt);
})
When(/^the Delete button is clicked for (.+) Design Extra from the list$/, async function (serviceOffering) {
    await HomePage.clickDeleteButtonInDECounterWall(serviceOffering)
})
Then(/^the deleted Design Extra is not displayed in the (.+) list$/, async (serviceOffering) => {
    await HomePage.expectDENotDisplayed(serviceOffering)
})
When(/^the product search button is clicked in the design Extra page$/, async function () {

})
Then(/^the Design Extra Item Selector Modal is displayed in the subscriber design extra page$/, async function () {

})
When(/^the Cancel button is clicked in the (.+) design Extra page$/, async function (service) {
    await HomePage.clickingOnCancelButton();
})
Then(/^the design extra editor panel is no longer displayed in the (.+) design extra page$/, async function (service) {
    await HomePage.valiadteDesignExtrasEditorPanelIsNOTDisplayed();
})
When(/^Tagging Install Methods page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnTaggingInstallMethods();
})
Then(/^Tagging Install Methods page is loaded$/, async function () {
    await HomePage.expectPageTitle('Tagging Install Methods - HDS');
    await HomePage.letLoadingDisappear()
})
When(/^Audit Report page link under Administration Menu is clicked$/, async function () {
    await HomePage.clickingOnAuditReports();
})
Then(/^Admin Audit Report page is loaded$/, async function () {
    await HomePage.expectPageTitle('Audit Reports - HDS');
})
When(/^Complete Quote\/Buyers page link under Accounting Menu is clicked$/, async function () {
    await HomePage.clickingOnCompleteQuotesBuyers();
})
When(/^the Go button is clicked in the complete quote buyer page$/, async function () {
    await HomePage.clickOnGoButton();
})
Then(/^Complete Quotes list for the Quotes displayed$/, async function () {
    await HomePage.validateCompleteQuoteIsDisplayed();
})
Then(/^click first View button in Complete Quotes list for westford 3s community$/, async function () {
    await HomePage.clickOnViewButton()
})
Then(/^Complete Quote\/Buyers page is loaded$/, async function () {
    await HomePage.expectPageTitle('Complete Quotes or Buyers - HDS');
})
When(/^Set Cut Off Dates page link under Accounting Menu is clicked$/, async function () {
    await HomePage.clickingOnSetCutoffDate();
})
Then(/^Set Cut Off Dates page is loaded$/, async function () {
    await HomePage.expectPageTitle('Set Completion Cut-off Date - HDS');
})
When(/^Commission Forms page link under Accounting Menu is clicked$/, async function () {
    await HomePage.clickingOnCommissionForms();
})
Then(/^the Commission Forms list page under Accounting menu is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Commission Forms - HDS')
})
When(/^the Open button for the first Commission form listed in the commission forms list page is clicked$/, async function () {
    await HomePage.clickingOnOpenButtonInCommissionForms();
})
Then(/^the Commission Form detail page under Accounting menu is loaded$/, async function () {
    await HomePage.expectPageTitle('Commission Form - HDS');
})
When(/^Catalogs page link under Product Management Menu is clicked$/, async function () {
    await HomePage.clickingOnCatalogs();
})
Then(/^Catalogs page is loaded$/, async function () {
    await HomePage.expectPageTitle('Catalog List - HDS')
})
When(/^the Edit button for the first catalog listed is clicked$/, async function () {
    await HomePage.clickingOnEditButtonInCatalogList();
})
Then(/^Excluded Offering text element is displayed$/, async function () {
    await HomePage.validateExcludedOfferingIsDisplayed();
})
When(/^the Show Products button for the first catalog listed is clicked$/, async function () {
    await HomePage.clickingOnShowProducts();
})
Then(/^Product List page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Product List - HDS');
})
When(/^new button is clicked in the Catalog list page$/, async function () {
    await HomePage.clickingOnNewButtonInCatalogList();
})
Then(/^the catalog drop down field is displayed$/, async function () {
    await HomePage.validateCatalogDDIsDisplayed();
})
When(/^under Product Management Menu, Product List page is opened and search-Go button is clicked$/, async function () {
    await HomePage.clickingOnProductsList();
    await HomePage.clickSearchGoBtn(); // to list the products
})
When(/^the Import button in the Product list page is clicked$/, async function () {
    await HomePage.clickingOnImportButtonInProductList();
})
Then(/^Subscriber Catalog Import page is loaded$/, async function () {
    await HomePage.validateCatalogImportPage();
})
When(/^click on the Open button for a product listed in the page$/, async function () {
    await HomePage.clickingOnOpenButtonInProductList();
})
When(/^clicking on the Cost Tab$/, async function () {
    await HomePage.clickingOnCostTab();
})
When(/^clicking on the Summary Tab$/, async function () {
    await HomePage.clickingOnSummaryTab();
})
When(/^clicking on the Details Tab$/, async function () {
    await HomePage.clickingOnDetailsTab();
})
When(/^Check the data on product editor page under Summary Table$/, async function () {
    await HomePage.validateDataOnSummaryTable();
})
When(/^Check the data on product editor page under Cost Table$/, async function () {
    await HomePage.validateDataOnCostTable();
})
When(/^Check the data on product editor page under Details Table$/, async function () {
    await HomePage.validateDataOnDetailsTable();
})
When(/^the New button in the Product list page is clicked$/, async function () {
    await HomePage.clickingOnNewButtonInProductList();
})
Then(/^Product Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Product Editor - HDS');
})
When(/^the 'Open Communities' link is clicked in the Details tab in Product Editor page$/, async function () {
    await HomePage.clickingOnOpenCommunitiesInProductInfo();
})
Then(/^Communities page of the Community Management Menu is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Communities List - HDS');
})
Then(/^clicking on the Back button opens Details tab$/, async function () {
    await HomePage.clickBackButton();
    await HomePage.expectPageTitle('HDS (QA) - Product Editor - HDS');
    //await HomePage.letLoadingDisappear()
})
When(/^the 'Any Open Buyer Scenarios' link is clicked in the Details tab in Product Editor page$/, async function () {
    await HomePage.clickingOnAnyOpenBuyerScenariosInDetailsTab();
})
Then(/^the Buyers list page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Buyers - HDS');
})
Then(/^the product information page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Product Editor - HDS');
})
When(/^the 'Open Buyer Active Scenarios' link is clicked in the Product Editor page$/, async function () {
    await HomePage.clickingOnOpenBuyerActiveScenariosInDetailsTab();
})
When(/^Global HDS Catalog Search List page link under Product Management Menu is clicked$/, async function () {
    await HomePage.clickingOnGlobalHDSCatalogSearch();
})
Then(/^Global HDS Catalog Search List page is loaded$/, async function () {
    await HomePage.expectPageTitle('Global HDS Catalog Search - HDS');
})
Then(/^verify the search filter products according to the given keyword for Style Number$/, async function () {
    await HomePage.validateSearchFilterProductsIsDisplayedForSN();
})
Then(/^Write F70ACCE on Style Number textbox and Searched$/, async function () {
    await HomePage.setValueToStyleNumberTextBox();
})
Then(/^Write COMMERCIAL LEVEL CUT LOOP on Style Type textbox and Searched$/, async function () {
    await HomePage.setValueToStyleTypeTextBox();
})
Then(/^verify the search filter products according to the given keyword for Style Type$/, async function () {
    await HomePage.validateSearchFilterProductsIsDisplayedForST();
})
Then(/^Write (.+) on Style Name textbox and click Search button$/, async function (cat) {
    await HomePage.setValueToStyleNameTextBox();
})
Then(/^verify the search filter products according to the given (.+) for Style Name$/, async function (stlName) {
    await HomePage.validateSearchFilterProductsIsDisplayedForStyleName();
})
Then(/^Write (.+) on Vendor textbox and Searched$/, async function (prod) {
    await HomePage.setValueToVendorTextBox(prod);
})
Then(/^verify the search filter products according to the given (.+) for vendor$/, async function (vendor) {
    await HomePage.validateSearchFilterProductsIsDisplayedForVendor(vendor);
})
Then(/^Write (.+) on ILG Number textbox and Searched$/, async function (prdNo) {
    await HomePage.setValueToILGNumberTextBox(prdNo);
})
Then(/^verify the search filter products according to the given (.+) for ILG Number$/, async function (ilgNo) {
    await HomePage.validateILGNumberColumnInTable(ilgNo);
})
Then(/^Write (.+) on Product Category textbox and Searched$/, async function (prdCat) {
    await HomePage.setValueToProductCategoryTextBox(prdCat);
})
Then(/^verify the search filter products according to the given (.+) for Product Category$/, async function (proCat) {
    await HomePage.validateSearchFilterProductsIsDisplayedForPC(proCat);
})
Then(/^Write (.+) on Color Name textbox and Searched$/, async function (colorName) {
    await HomePage.setValueToColorNameTextBox(colorName);
})
Then(/^verify the search filter products according to the given (.+) for Color Name$/, async function (colorName) {
    await HomePage.validateSearchFilterProductsIsDisplayedForCN(colorName);
})
When(/^Product Types page link under Product Management Menu is clicked$/, async function () {
    await HomePage.clickingOnproductTypes();
})
When(/^Product Reports page link under Product Management Menu is clicked$/, async function () {
    await HomePage.clickingOnproductReports();
})
When(/^enter date and click on download button$/, async function () {
    await HomePage.enterStartDate();
})
When(/^an excel product report downloaded$/, async function () {
    buyersReportsPage.validateFlooringQuoteBreakDownReportIsDownloaded();
})
Then(/^Product Types  page is loaded$/, async function () {
    await HomePage.expectPageTitle('Product Types - HDS')
})
Then(/^Product Reports page is loaded$/, async function () {
    await HomePage.expectPageTitle('Product Reports - HDS')
})
When(/^the Open button for the first product type in the product types list page is clicked$/, async function () {
    await HomePage.clickingOnOpenButtonInProductTypes();
})
Then(/^Product Types Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Product Type Editor - HDS')
})
When(/^the product View History button is clicked$/, async function () {
    await HomePage.clickingOnViewButtonInProductTypes();
})
When(/^flooring labor history pop over to the right$/, async function () {
    await HomePage.validateFlooringLaborRateHistoryDisplayed();
})
When(/^the New button in the Product Type list page is clicked$/, async function () {
    await HomePage.clickingOnNewButtonInProductTypes();
})
When(/^Install Methods page link under Product Management Menu is clicked$/, async function () {
    await HomePage.clickingOnInstallMethods();
})
When(/^Import or Export XLS button is clicked in the Product Install Methods list page$/, async function () {
    await HomePage.clickingOnImportExportXLS();
})
When(/^Export XLS button is clicked in the Product Install Methods list page$/, async function () {
    await HomePage.clickingOnExportXLS();
})
When(/^Import Install Methods modal displayed$/, async function () {
    await HomePage.validateImportExportModalDisplayed();
})
Then(/^Install Methods list page is loaded$/, async function () {
    await HomePage.expectPageTitle('Install Methods - HDS');
})
When(/^the Open button for the first Install method is clicked in the Install methods page$/, async function () {
    await HomePage.clickingOnOpenButtonInInstallmethods();
})
Then(/^the install Methods Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Install Method Editor - HDS');
})
Then(/^(.+) Grid_Id is generated for the install method record$/, async function (str) {
    await HomePage.storeInstallMethodGridId(str)
    await HomePage.validateNewInstallMethodGrid()
})
Then(/^the original Grid_Id be assigned back to the Install Method$/, async function () {
    await HomePage.storeInstallMethodGridId()
    await HomePage.validateOrgInstallMethodGrid()
})
Then(/^close the browser window$/, async function () {
    await HomePage.closeTheBrowser()
})
When(/^the deleted installmethod is not listed in the page$/, async function () {
    await HomePage.validateDeletedRecord();
})
When(/^the New button is clicked in the Install Methods list page$/, async function () {
    await HomePage.clickingOnNewButtonInInstallMethods();
})
When(/^entered the install method attributes for the (.+) product category and save the record$/, async function (productCategory, dt) {
    await HomePage.createNewInstallMethod(productCategory, dt);
})
// When(/^the Open button is clicked to modify the (.+) of this installMethod and Save the record$/, async function (installStr) {
//     await HomePage.modifyNewInstallMethodName(installStr);
// })
When(/^Install Method information page is opened for the (.+) and (.+) of the Install Method is modified/, async function (cat, installStr) {
    await HomePage.modifyNewInstallMethodName(cat, installStr);
})
// When(/^the Open button is clicked to modify the name and group of this installMethod to original values and Save the record$/, async function () {
//     await HomePage.modifyNewInstallMethodNameOriginal();
// })
When(/^Open button is clicked to modify name and group of the Install Method to original values and Save the record$/, async function () {
    await HomePage.modifyNewInstallMethodNameOriginal();
})
When(/^the Delete button is clicked to delete installMethod and confirm the alert to delete the record$/, async function () {
    await HomePage.deleteInstallMethod();
})
Then(/^delete the Install Method and confirm the alert to delete the record for the (.+)$/, async function (prdCat) {
    await HomePage.deleteInstallMethod(prdCat);
    await HomePage.validateDeletedRecord();
})
When(/^the View button is clicked in the Install Method Editor page$/, async function () {
    await HomePage.clickingOnViewButtonInInstallmethodsEDitorPage();
})
Then(/^the Install Method History page is loaded$/, async function () {
    await HomePage.expectPageTitle('Install Method History List - HDS')
})
When(/^the (.+) Install Methods Group link under Product Management Menu is clicked$/, async function (ServiceOffering) {
    await HomePage.clickOnServiceOfferingInInstallMethods(ServiceOffering);
})
Then(/^the (.+) Install Methods Group page is loaded$/, async function (ServiceOffering) {
    if (ServiceOffering == 'Flooring') {
        await HomePage.expectPageTitle('Flooring Install Method Groups - HDS')
    } else if (ServiceOffering == 'Counter & Wall') {
        await HomePage.expectPageTitle('Counter & Wall Install Method Groups - HDS')
    }
})
When(/^the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring$/, async function () {
    await HomePage.clickingOnEditButtonInInstallMethodsForFlooring();
})
Then(/^the selected install method group displays in edit mode in the in the Install Method group page$/, async function () {
    await HomePage.validateInstallMethodPageDisplayedInEditMode();
})
When(/^the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for CW$/, async function () {
    await HomePage.clickingOnEditButtonInInstallMethodsForCW();
})
When(/^the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for CW$/, async function () {
    await HomePage.clickingOnDeleteButtonInInstallMethodsForCW();
})
Then(/^a confirmation dialog or alert is displayed in the Install Method group page$/, async function () {
    await HomePage.validateConfirmationDialogIsDisplayed();
})
When(/^the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring$/, async function () {
    await HomePage.clickingOnDeleteButtonInInstallMethodsForFlooring();
})
When(/^Communities page link under Design Center Menu is clicked$/, async function () {
    await HomePage.clickingOnDCCommunities();
})
Then(/^Communities page of the Design Center Menu is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Communities - HDS')
})
When(/^the open button is clicked for the first Community in the Design Center Communities list page$/, async function () {
    await HomePage.clickingOnOpenButtonInDCCommunities();
})
Then(/^the design center community home page is loaded$/, async function () {
    await HomePage.expectPageTitle('Community Details - HDS');
})
When(/^Commission Forms page link under Design Center Menu is clicked$/, async function () {
    await HomePage.clickingOnCommissionFormDC();
})
Then(/^the design center Commission Form page is loaded$/, async function () {
    await HomePage.expectPageTitle('Commission Form - HDS')
})
When(/^the Homesite setup link is clicked in the design center community home page$/, async function () {
    await HomePage.clickingOnHomesiteSetupDC();
})
Then(/^the Homesite list page for the design center community is loaded$/, async function () {
    await HomePage.expectPageTitle("Homesite Setup - HDS")
})
When(/^the New button is clicked in the design center Community Homesite list page$/, async function () {
    await HomePage.clickingOnNewButtonInHomesites();
})
Then(/^the Homesite editor or information page for the design center community homesite is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Homesite Information - HDS')
})
Then(/^ignore Homesite unsaved alert message and go back$/, async function () {
    await HomePage.valiadateUnsavedChangesIsDisplayed();
    await HomePage.goBackToPreviousPage()
})
When(/^the Edit button is clicked for a randomly selected homesite in the design center Community Homesite list page$/, async function () {
    await HomePage.clickingOnEditButtonInHomesites();
})
When(/^Buyers page link under Design Center Menu is clicked$/, async function () {
    await HomePage.clickingOnBuyersDC();
})
When(/^Buyers page link under Design Center Menu is clicked to (.+)$/, async function (service) {
    await HomePage.clickingOnBuyersDC(service);
})
When(/^the buyer is searched using (.+)$/, async function (byrName) {
    await HomePage.searchBuyer(byrName.replace(/['"]+/g, ''));
})
When(/^search the buyer using (.+) community dropdown list$/, async function (comStr) {
    await HomePage.selectCommunity(comStr.replace(/['"]+/g, ''));
})
When(/^search the buyer using (.+) community$/, async function (comStr) {
    await HomePage.selectCommunityText(comStr.replace(/['"]+/g, ''));
})
When(/^Open the Buyer page to validate the details$/, async function () {
    await HomePage.openBuyer();
})
Then(/^validate buyer type on the buyer details page$/, async function () {
    await HomePage.validateBuyerType();
})
Then(/^validate lifestyle options alert message on the buyer page$/, async function () {
    await HomePage.openBuyerPage();
})
When(/^Open the Buyer details page and floorplan BRN$/, async function () {
    await HomePage.openBuyer();
    await HomePage.validateFP_BRN()
})
When(/^Lifestyle Options Link under Buyers in Design Center is clicked$/, async function () {
    await HomePage.clickifestyleOptionsLinkBuyer();
})
When(/^Create Quote button is clicked in Options List page$/, async function () {
    await HomePage.clickLSOCreateQuoteBtn();
})
Then(/^'create Quote alert message for lifestyle options' disappears on Option Selection page$/, async function () {
    await HomePage.validateLSQuoteMessageDisaapeared();
})
Then(/^Lifestyle Option details are visible on Option Selector page$/, async function () {
    await HomePage.validateLSO_details();
})
Then(/^click on Print Preliminary Quote button$/, async function () {
    await HomePage.clickPrintPreliminaryQuoteBtn()
})


When(/^the New button is clicked in the Buyers List Page$/, async function () {
    await HomePage.clickingOnNewButtonInBuyerListPage();
})
Then(/^The buyers info page loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Buyer Information - HDS')
})
When(/^A buyer with the following attributes is opened: (.+) and (.+)$/, async function (Community_Name, Buyer_Name) {
    await HomePage.setValueToSerchBoxBuyers(Buyer_Name, Community_Name);
})
When(/^a buyer with the given attributes is opened, Name: (.+) and Status: (.+)$/, async function (Community_Name, Buyer_Status) {
    await HomePage.setStatusValueToBuyers(Community_Name, Buyer_Status);
})
When(/^the Estimate Monthly Payment button is clicked in the Buyer's Info page$/, async function () {
    await HomePage.clickingOnMonthlyPaymentButton();
})
Then(/^a new window for displaying the buyer's monthly payment is loaded$/, async function () {
    await HomePage.validateMonthlyPaymentWindowIsDisplayed();
})
When(/^the Add Additional Buyer button is clicked in the Buyer info Page$/, async function () {
    await HomePage.clickingOnAddAdditionalBuyerButton();
})
Then(/^the Additional Buyer Info page is loaded$/, async function () {
    await HomePage.expectPageTitle('Additional Buyer Information - HDS')
})
When(/^the Update Costs button under Counter and Wall Serivce offering is clicked in the Buyer's info page$/, async function () {
    await HomePage.clickingOnUpdateCostsButton();
})
Then(/^the Update Costs modal is dislayed in the buyer's info page$/, async function () {
    await HomePage.clickingOnUpdateCostsPopUpIsDisplayed();
})
When(/^the view Quote Button is clicked for (.+) service offering in the buyer info page$/, async function (Service_Offering) {
    await HomePage.clickingOnService_Offering(Service_Offering);
})
Then(/^The Buyers Report page is loaded for (.+)$/, async function (Service_Offering) {
    await pauseBrowser(500);
    await HomePage.expectPageTitle('Buyer Report - HDS');
})
When(/^the link for the first tracer diagram listed is clicked in the Buyer Report page$/, async function () {
    await HomePage.clickingOnFirstTracerDiagram();
})
Then(/^A new window for displaying tracer diagram selected from Buyer Report page is loaded$/, async function () {
    await HomePage.closeTracerDiagrm();
})
When(/^the Current Quote link for (.+) service offering is clicked in the buyer info page$/, async function (Service_Offering) {
    await HomePage.clickingOnCurrentQuoteLinkfor(Service_Offering);
})
When(/^the link for the (.+) scenario list or Options selector page is clicked$/, async function (Service_Offering) {
    await HomePage.clickingOnScenarioList(Service_Offering);
})
Then(/^the (.+) scenario list or Options selector page loaded$/, async function (Service_Offering) {
    if (Service_Offering == 'Flooring') {
        await HomePage.expectPageTitle('Flooring Scenario List - HDS');
    } else if (Service_Offering == 'Counter & Wall') {
        await HomePage.expectPageTitle('Counter & Wall Scenario List - HDS');
    } else if (Service_Offering == 'Lifestyle Options') {
        await HomePage.expectPageTitle('Options List - HDS');
    }
})
When(/^the 'New' button is clicked in the Flooring scenario list page$/, async function () {
    await HomePage.clickingOnNewButtonInFlooringScenarioList();
})
Then(/^the flooring selector page is displayed$/, async function () {
    await HomePage.validateFlooringSelectorPage();
})
When(/^The active (.+) design scenario is opened if Svc Offering is Flooring or CW$/, async function (Service_Offering) {
    if ((Service_Offering == 'Flooring'))
        await HomePage.clickingOnOpenButtonInActiveService_OfferingDS();
    if ((Service_Offering == 'Counter & Wall'))
        await HomePage.clickOpenButtonCWService_OfferingDS();
})


When(/^The active (.+) design scenario is opened$/, async function (Service_Offering) {
    if ((Service_Offering == 'Flooring')) {
        await HomePage.clickOnOpenButtonInActiveFlooringService();
    }
    if (Service_Offering == 'Counter & Wall')
        await HomePage.clickOpenButtonCWService_OfferingDS();

})
When(/^user clicks on the Selections link under the Flooring link in the Design Center Menu$/, async function () {
    await HomePage.clickingOnSelectionsFl_DC();
})
When(/^User Navigates to The Buyer's Report page in Design Center$/, async function () {
    await buyersPage.navigateToBuyersReportsPage();
})
Then(/^the flooring selector page is displayed in the design center$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Flooring Selector - HDS')
})
When(/^the Print preliminary Quote button in the design scenario or option selector page is clicked for (.+)$/, async function (Service_Offering) {
    await HomePage.clickingOnPrintPriliminaryQuoteBtn(Service_Offering);
})
When(/^the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page for Flooring$/, async function () {
    await HomePage.clickingOnCalculatorBreakdownReportButtonForFlooring();
})
When(/^the link for the first diagram listed is clicked in the Buyer's flooring selector page$/, async function () {
    await HomePage.clickingOnFirstTracerDiagramForBuyers();
})

Then(/^a new window with page title (.+) to display tracer diagrams is loaded$/, async function (Page_Title) {
    await HomePage.validatePageTitle(Page_Title)
})
When(/^the link for the room named (.+) is clicked in the Flooring Selector page$/, async function (RoomName) {
    await HomePage.clickingOnRoomLink(RoomName);
})
Then(/^the flooring room editor page is displayed$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Room Editor - HDS');
})
When(/^flooring Room Editor page for the room named (.+) is opened$/, async function (RoomName) {
    await HomePage.clickingOnRoomLink(RoomName);
})
When(/^the (.+) tab is clicked in the flooring room editor page$/, async function (Tab) {
    await HomePage.clickingOnTabInRoomEditor(Tab);
})
Then(/^the panel for the (.+) is displayed in the flooring room editor page$/, async function (Tab) {
    await HomePage.validatePanelForTabIsDisplayed(Tab);
})
When(/^the Add New Item button is clicked in the Additional Items tab of the flooring room editor page$/, async function () {
    await HomePage.clickingOnAddNewItemBtn();
})
Then(/^the Additional Items Editor field is displayed in the flooring room editor page$/, async function () {
    await HomePage.validateAddlItemsEditorFieldIsDisplayed();
})
When(/^the Cancel button is clicked in the Additional Items tab of the flooring room editor page$/, async function () {
    await HomePage.clickingOnCancelButtonInAddlItemsTab();
})
Then(/^the Additional Items Editor field is not displayed in the flooring room editor page$/, async function () {
    await HomePage.validateAddlItemsEditorFieldIsNotDisplayed();
})
When(/^the Add New Adjustment button is clicked in the Adjustments tab of the flooring room editor page$/, async function () {
    await HomePage.clickingOnAddNewAdjustmentBtn();
})
Then(/^the Adjustment Editor field is displayed in the flooring room editor page$/, async function () {
    await HomePage.validateAdjustmentEditorFieldIsDisplayed();
})
When(/^the Cancel button is clicked in the Adjustments tab of the flooring room editor page$/, async function () {
    await HomePage.clickingOnCancelBtnInAdjustments();
})
Then(/^the Adjustments Editor field is not displayed in the flooring room editor page$/, async function () {
    await HomePage.validateAdjustmentEditorFieldIsNotDisplayed();
})
When(/^the 'Select From Product List' button is clicked in the flooring room editor page$/, async function () {
    await HomePage.clickingOnSelectFromProductListButton();
})
Then(/^the Product search modal in the flooring room editor page is displayed$/, async function () {
    await HomePage.validateProductSearchModalIsDisplayed();
})
When(/^the 'Go' button for quick product search is clicked in the flooring room editor page$/, async function () {
    await HomePage.clickingOnGoButtonInRoomEditor();
})
Then(/^The active (.+) design scenario page is opened$/, async function (Service_Offering) {
    if (Service_Offering == 'Flooring') {
        await HomePage.expectPageTitle('HDS (QA) - Flooring Selector - HDS')
    } else if (Service_Offering == 'Counter & Wall') {
        await pauseBrowser(500)
        await HomePage.expectPageTitle('Counter & Wall Scenario Editor - HDS')
    }
})
When(/^A product is randomly selected for upgrade in the the flooring room editor product search modal$/, async function () {
    await HomePage.clickingOnProductInProductSearchModal();
})
// Then(/^the product for the room is changed to the selected product in the flooring room editor page$/, async function() { 
//     // await HomePage.validateSelectedProductInTheFlooringRoomEditorPage();
// })
When(/^the 'Copy' button is clicked in the CW scenario overview page$/, async function () {
    await HomePage.clckingOnCopyBtnInCWScenarioPage();
})
Then(/^a modal for copying the design scenario is displayed in the CW scenario overview page$/, async function () {
    await HomePage.validateCopyDesignScenario();
})
When(/^the 'New' button is clicked in the Counter and Wall scenario list page$/, async function () {
    await HomePage.clickingOnNewBtnInCWScenarioListPage();
})
Then(/^the 'Create New Scenario' modal is displayed in the Counter and Wall Scenario list page$/, async function () {
    await HomePage.valiadteCreateNewScenarioModalIsDisplayed();
})
When(/^the 'View Latest Quote' button is clicked in the (.+) scenario list or option selector page$/, async function (Service_Offering) {
    await HomePage.clickingOnViewLatestQuoteBtnInScenarioListPage(Service_Offering);
})
When(/^the 'View Quote History' button is clicked in the buyer info page for (.+) service offering$/, async function (Service_Offering) {
    await HomePage.clickingOnViewQuoteHistoryButton(Service_Offering);
})
Then(/^the Quote History modal for (.+) service offering is displayed in the Buyer info page$/, async function (Service_Offering) {
    await HomePage.validateQuoteHistoryDialogBox(Service_Offering);
})
When(/^the 'View' link is clicked in Quote History modal for the first quote listed in the Buyer information page$/, async function () {
    await HomePage.clickingOnQuoteHistoryDialogBox();
})
Then(/^the Buyer's report page loads successfully$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Report List - HDS');
})
When(/^User Navigates to The Buyer's Report page in DC$/, async function () {
    buyersPage.navigateToBuyersReportsPage();
})
When(/^the (.+) link is cliked in the buyer's report page$/, async function (Report_Type) {
    await HomePage.clickingOnReportTypeInReportsPage(Report_Type);
})
Then(/^the (.+) page of the selected (.+) of the Buyer is loaded$/, async function (Expected_Page, Report_Type) {
    if (Report_Type == 'hypSaleCalculatorSummary') {
        quotePage.validateDownloadedFilesFor(Expected_Page);
    } else if (Report_Type == 'hypCalculatorBreakdown') {
        quotePage.validateDownloadedFilesFor(Expected_Page);
    } else if (Report_Type == 'hypCWCalculatorBreakdownReport') {
        quotePage.validateDownloadedFilesFor(Expected_Page);
    } else {
        await HomePage.expectPageTitle(Expected_Page);
    }
})
When(/^the link for one of the areas listed in the CW Scenario overview page is clicked$/, async function () {
    await HomePage.clickingOnStandardAreaCW();
})
Then(/^the CW design scenario details page is loaded$/, async function () {
    await HomePage.expectPageTitle('Counter & Wall: Design Scenario Detail Editor - HDS')
})
When(/^the Change layout button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnChangeLayoutBtn();
})
Then(/^the layout selection modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateChangeLayoutModalIsDisplayed();
})
When(/^the Select Grout button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnSelectGroutBtn();
})
Then(/^the Grout selection modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateSelectGroutModalIsDisplayed();
})
When(/^the Optional Design Feature button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnOptionalDesignFeatureBtn();
})
Then(/^the Optional Design Feature selection modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateOptionalDesignFeaturesModal();
})
When(/^the Speciality Items button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnSpecialityItemsBtn();
})
Then(/^the Speciality Items selection modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateSpecialityItemsModalIsDisplayed();
})
When(/^the Extras button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnExtrasBtn();
})
Then(/^the Optional Extras selection modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateExtrasModalIsDisplayed();
})
When(/^the Adjustments button is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnAdjustmentsBtn();
})
Then(/^the Adjustments modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateAdjustmentsModalIsDisplayed();
})
When(/^the Search button for any one of the required design features is clicked in the CW design scenario details page$/, async function () {
    await HomePage.clickingOnRequiredDesignFeaturesSearch();
})
Then(/^the Product Search modal is displayed in the CW scenario details page$/, async function () {
    await HomePage.validateSearchProductsModalIsDisplayed();
})
When(/^Communities page link under Community Management Menu is clicked$/, async function () {
    await HomePage.clickingOnCommunitiesCMLink();
})
When(/^User opens community named (.+)$/, async function (community_Name) {
    await HomePage.setValueToCommunitiesSearchBox(community_Name);
})
When(/^open button is clicked for community named (.+)$/, async function (community_Name) {
    await HomePage.communitiesSearchBox(community_Name);
})
When(/^User search and opens a community named (.+)$/, async function (Community_Name) {
    await HomePage.searchAndOpenCommunity(Community_Name);
})
Then(/^Community info page is loaded$/, async function () {
    await HomePage.expectPageTitle('Community Editor - HDS');
})
When(/^the tab (.+) is clicked in the Community Home page$/, async function (CommunityTab) {
    await HomePage.clickingOnCommunityTab(CommunityTab);
})
Then(/^the panel (.+) for (.+) tab is displayed in the Community Home page$/, async function (CommunityPanel, CommunityTab) {
    await HomePage.validatePanelForCommunityTabIsDisplayed(CommunityPanel, CommunityTab);
})
When(/^the Add New Contact link is clicked in the contact setup tab of the community home page$/, async function () {
    await HomePage.clickingOnAddNewContactLink();
})
Then(/^a new row is added to the contact setup tab of the community home page$/, async function () {
    await HomePage.validateNewRowAddedInContactSetup();
})
When(/^the Builders Link is clicked under community management$/, async function () {
    await HomePage.clickingOnBuildersCM();
})
Then(/^The builders list page for the community is loaded$/, async function () {
    await HomePage.expectPageTitle('Builder List - HDS');
})
When(/^the Open button is clicked for the first builder listed in the Community Builders list page$/, async function () {
    await HomePage.clickingOnFirstBuildersCM();
})
Then(/^the community Builder Editor page is opened$/, async function () {
    await HomePage.expectPageTitle("Builder Editor - HDS");
})
When(/^the New button is clicked in the Community builders list page$/, async function () {
    await HomePage.clickingOnnewBtnInCM();
})
When(/^the Add New Cutoff button is clicked in the community home page$/, async function () {
    await HomePage.clickingOnAddNewCutOffBtn();
})
Then(/^the LSO cutoff page for the community is loaded$/, async function () {
    await HomePage.validateLSOCutOffPageHeadingIsDisplayed();
})
When(/^the Open button is clicked for a randomly selected LSO Cutoff in the community home page$/, async function () {
    await HomePage.clickingOnOpenBtnInLSOCutOffPage();
})
When(/^User clicks on Product Setup Link under Community Management$/, async function () {
    await HomePage.clickingOnProductSetupLinkCM();
})
Then(/^the Community Product setup page is loaded$/, async function () {
    await HomePage.expectPageTitle('Product List - HDS');
})
When(/^the Open button is clicked for a randomly selected product in the community product setup list page$/, async function () {
    await HomePage.clickingOnOpenBtnInCommunityProductSetupListPage();
})
Then(/^the Product Editor page for the community product setup is loaded$/, async function () {
    await HomePage.expectPageTitle('Available Product Editor - HDS')
})
When(/^the View button in the community product setup product editor page is clicked$/, async function () {

})
Then(/^the history page for the selected Product of the community product setup is loaded$/, async function () {

})
When(/^User clicks on Standards Setup link under Community Management$/, async function () {
    await HomePage.clickingOnStandardSetupLinkCM();
})
Then(/^the Community Standards setup page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Standards Setup - HDS');
})
When(/^User clicks on Edit button for one of the standard products listed in the Community standard setup page$/, async function () {
    await HomePage.clickingOnEditBtnInStandardProducts();
})
Then(/^the product search modal is displayed in the community standard setup page$/, async function () {
    await HomePage.validateSearchProductsModalIsDisplayed();
})
When(/^User clicks on 'Add Product' button in the Community standard setup page in Flooring$/, async function () {
    await HomePage.clickNoProductChosen("Flooring");
    await HomePage.clickingOnAddProductBtnInStandardProducts();
})
When(/^the (.+) is clicked in the Community standard setup page$/, async function (tabname) {
    await HomePage.clickingOnTabCommunityStandardSetupPage(tabname);
})
Then(/^(.+) are displayed in the Community standard setup page$/, async function (Categories) {
    await HomePage.validateCatgryCommunityStandardSetupPageIsDisplayed(Categories);
})
When(/^User clicks on Floor Plans link under Community Management$/, async function () {
    await HomePage.clickingOnFloorPlansCM();
})
When(/^User clicks Copy button to open dm__floorplan_copy page and to copy the floorplan$/, async function () {
    await HomePage.clickOnFloorplansCopyBtn();
    await HomePage.expectPageTitle('Floor Plan Copy');
})
When(/^Copy button is clicked and accept the Alert to submit the page$/, async function () {
    await HomePage.clickOnFloorplansCopyBtn();
    await HomePage.expectPageTitle('Floor Plan');
})
When(/^User selects (.+) from the dropdown to copy floorplan without checking the Include Counter & Wall$/, async function (planeName) {
    await HomePage.selectFloorplanToCopy(planeName);
})
When(/^Edit button is clicked to open Plan Information page$/, async function () {
    await HomePage.clickEditFloorplanBtn();
})
When(/^User clicks on Structure link under Counter & Wall button in Floor Plans page$/, async function () {
    await HomePage.clickOnCWStructureLink();
})
When(/^User clicks Copy Structure-Details button in CW Structure Editor page to copy floorplan (.+)$/, async function (planeName) {
    await HomePage.clickOnCopyStructureBtn();
    await HomePage.expectPageTitle('Floor Plan Copy');
    await HomePage.selectFloorplanToCopy(planeName)
    await HomePage.expectPageTitle('Floorplan Structure Editor');
})
When(/^User clicks on Delete button to delete the floorplan$/, async function () {
    await HomePage.clickOnDeleteBtn();
})
When(/^User selects (.+) from the dropdown to copy floorplan with the Include Counter & Wall checked$/, async function (planeName) {
    await HomePage.selectFloorplanToCopy(planeName, true);
})
Then(/^Community Floor Plans list page is loaded$/, async function () {
    //  await HomePage.expectPageTitle('Floor Plans - HDS');
    await HomePage.expectPageTitle('Floor Plans - HDS')
})
When(/^User clicks on Flooring Group Link under Community Management$/, async function () {
    await HomePage.clickingOnFlooringGroupLinkCM();
})
Then(/^Community Flooring Group list page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Flooring Group Setup - HDS');
})
When(/^Lifestyle Options Link is clicked under Community Management$/, async function () {
    await HomePage.clickingOnLifestyleOptionsLinkCM();
})
Then(/^the Community Lifestyle Options list page is displayed$/, async function () {
    await HomePage.expectPageTitle('Lifestyle Options - HDS');
})
When(/^the Open button is clicked for a randomly selected LSO in the community LSO page$/, async function () {
    await HomePage.clickingOnOpenBtnInLSOCommunityPage();
})
Then(/^the Community LSO editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Lifestyle Option Editor - HDS');
})
When(/^the New button is clicked in the community LSO page$/, async function () {
    await HomePage.clickingOnNewBtnInCommunityLSOPage();
})
When(/^User clicks on Lifestyle Options (.+) under Community Management$/, async function (link) {
    await HomePage.clickingOnLSOOptions(link);
})
Then(/^the Community Lifestyle Options (.+) is loaded$/, async function (linkpage) {
    await HomePage.expectPageTitle(linkpage);
})
When(/^User clicks on Homesite Link under Community Management$/, async function () {
    await HomePage.clickingOnHomesiteSetupLinkCM();
})
Then(/^the Community Homesite Setup page is loaded$/, async function () {
    await HomePage.expectPageTitle('Homesite Setup - HDS');
})
Then(/^click the Homesite edit button to validate lot details$/, async function () {
    await HomePage.clickHomesiteEditButton();
    await HomePage.validateHomesitePageDetails();
})
When(/^the Edit button for the first homesite listed in the commmunity Homesite setup page is clicked$/, async function () {
    await HomePage.clickingOnEditButtonInHomesiteSetupPageCM();
})
Then(/^the Community Homesite Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Homesite Information - HDS');
    await HomePage.unsavedAlert();
})
When(/^the New button is clicked in the commmunity Homesite setup page$/, async function () {
    await HomePage.clickingOnNewBtnInHomesiteSetupCM();
})
When(/^User clicks on Copy Utilities Link under Community Management$/, async function () {
    await HomePage.clickingOnCopyUtilityCM();
})
Then(/^the Community Copy Utilities page is loaded$/, async function () {
    await HomePage.expectPageTitle('Data Management Community Copy - HDS');
})
When(/^User clicks on Flooring Extra rules Link under Community Management$/, async function () {
    await HomePage.clickingOnFlooringExtraRules();
})
Then(/^the Community Flooring Extra rules page is loaded$/, async function () {
    await HomePage.expectPageTitle('Flooring Extra Rules - HDS')
})
When(/^the New button is clicked in the Flooring Extra Rules list page$/, async function () {
    await HomePage.clickingOnNewBtnInFlooringExtraRules();
})
Then(/^the Flooring Extra Rules Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Flooring Extra Rules Editor - HDS');
})
When(/^the first flooring extra rule is opened from the Flooring Extra Rules list page$/, async function () {
    await HomePage.clickingOnOpenBtnFlooringExtraRules();
})
When(/^the 'Change Plans and Takeoffs' button is clicked in the Flooring Extra Rules Editor Page$/, async function () {
    await HomePage.clickingOnChangeplansTakeoffsBtn();
})
Then(/^the Change Plans and Takeoffs dialog is displayed in the Flooring Extra Rules Editor Page$/, async function () {
    await HomePage.validateChangeplansTakeoffsModalIsDisplayed();
})
When(/^the 'New' button is clicked in the Floor Plan List page$/, async function () {
    await HomePage.clickingOnNewBtnInFloorPlans();
})
Then(/^the Community Floor Plan Editor page is loaded$/, async function () {
    await HomePage.expectPageTitle('Floor Plan Editor - HDS');
})
When(/^the 'Edit' button is clicked for the first plan listed in the Floor Plan List page$/, async function () {
    await HomePage.clickingOnEditBtnInFloorPlans();
})
When(/^the 'Upload New' link is clicked in the Community Floor Plan Editor page$/, async function () {
    await HomePage.clickingOnUploadNewLink();
})
Then(/^a new window for uploading new tracer diagram to the community floor plan editor page is displayed$/, async function () {
    await HomePage.validateNewWindowForUploadingTracerDiagramIsDisplayed();
})
When(/^the 'Update Image' link is clicked for the first diagram listed in the Community Floor Plan Editor page$/, async function () {
    await HomePage.clickingOnUpdateDiagramLink();
})
When(/^the 'Import Diagrams' link is clicked in the Community Floor Plan Editor page$/, async function () {
    await HomePage.clickingOnImportDiagrams();
})
Then(/^a new window for importing tracer diagrams to the community floor plan editor page is displayed$/, async function () {
    await HomePage.validateNewWindowForImportingTracerDiagrams();
})
When(/^the 'Edit' link is clicked for the first diagram listed in the Community Floor Plan Editor page$/, async function () {
    await HomePage.clickingOnEditLinkFloorPlanListpage();
})
Then(/^a Tracer diagram editor window is displayed for the floor plan$/, async function () {
    await HomePage.validateTracerDiagramEditorWindowIsDisplayed();
})
When(/^the 'Create Diagram' link is clicked for the first background Image listed in the Community Floor Plan Editor page$/, async function () {
    await HomePage.clickingOnCreateDiagramLink();
})
When(/^the Copy button is clicked in the Community Floor Plan list page$/, async function () {
    await HomePage.clickingOnCopyBtnInFloorPlanListPage();
})
Then(/^the Floor Plan Copy page for the community is loaded$/, async function () {
    await HomePage.expectPageTitle('Floor Plan Copy - HDS');
})
When(/^the 'Rooms' button is clicked for the first plan listed in the Floor Plan List page$/, async function () {
    await HomePage.clickingOnRoomsLink();
})
Then(/^the room editor page for the Community floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('Counter & Wall Room Editor - HDS');
})
When(/^the Add New Room button is clicked in the Room editor page for the community floor plan$/, async function () {
    await HomePage.clickingOnAddNewRoom();
})
Then(/^a new row is added in the Room editor page of the community floor plan$/, async function () {
    await HomePage.validateNewRowIsAddedInRoomEditorPage();
})
When(/^the takeoff option in the Flooring drop down of the first floor plan listed is clicked$/, async function () {
    await HomePage.clickingOnTakeOffOptionInTheFlooringDD();
})
Then(/^the takeoff page for the community floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Community Floor Plan Take-offs - HDS')
})
When(/^the 'Allowance Comparison' button is clicked in the community floorplan Takeoffs page$/, async function () {
    await HomePage.clickingOnAllowanceComaparisonBtn();
})
Then(/^the Allowance Comparison modal is displayed in the Community floorplan Takeoffs page$/, async function () {
    await HomePage.validateAllowanceComparisonModalIsDisplayed();
})
When(/^the edit rule button is clicked for a randomly selected room in the community floorplan takeoff page$/, async function () {
    await HomePage.clickingOnEditRuleBtn();
})
Then(/^the Edit Takeoff Extra Rule modal is displayed in the community floorplan takeoff page$/, async function () {
    await HomePage.validateEditRulesMoadlIsDisplayed();
})
When(/^the Add Takeoff button is clicked in the community flooring takeoff page$/, async function () {
    await HomePage.clickingOnAddTakeOffBtn();
})
Then(/^a new row is added to the takeoff table of the community flooring takeoff page$/, async function () {
    await HomePage.validateNewRowIsAddedToTheTakeoffTable();
})
When(/^the 'Alternate Room Configuration' button is clicked in the Community floor plan take off page$/, async function () {
    await HomePage.clickingOnAlterntRmconfigBtn();
})
Then(/^The Alternate Room Configuration page of the community floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('Alternate Room Configurations - HDS');
})
When(/^the Control option in the Flooring drop down of the first floor plan listed is clicked$/, async function () {
    await HomePage.clickingOnControlOptionInFlooringDD();
})
Then(/^Product control By Area page of the selected Community floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('HDS (QA) - Product Control by Area - HDS');
})
When(/^the Import Template option in the Window Treatments drop down of the first floor plan listed is clicked$/, async function () {
    await HomePage.clickingOnImportTemplateOption();
})
Then(/^the Import Window Treatement Template modal is displayed in the Community floorplan list page$/, async function () {
    await HomePage.validateImportWindowTreatementTemplateModalIsDisplayed();
})
When(/^the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked$/, async function () {
    await HomePage.clickingOnStructureOptionCWDD();
})
Then(/^the community Counter and Wall structure page for the floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('Floorplan Structure Editor - HDS')
})
Given(/^Expand All Rooms button is clicked in the community CW structure page$/, async function () {
    await HomePage.clickingOnExpandAllRoomsBtn();
})
Given(/^clicked Kitchen room expand button in the community CW structure page$/, async function () {
    await HomePage.clickOnKitchenRoomExpandBtn();
})
Given(/^expand button is clicked for bath room in the community CW structure page$/, async function () {
    await HomePage.clickOnBathRoomExpandBtn();
})
When(/^expand button is clicked for Entry room in the community CW structure page$/, async function () {
    await HomePage.clickOnRoomExpandBtn();
})
When(/^expand button is clicked for Entry Room in the community CW Details page$/, async function () {
    await HomePage.clickOnFirstRoomExpandBtn();
})
When(/^room description is modified with some dummy text$/, async function () {
    await HomePage.editRoomDesc();
})
When(/^Allowance value is modified for the room$/, async function () {
    await HomePage.editRoomAllowance();
})
Then(/^click on Save-All button to save the data and a success message appears successfully$/, async function () {
    await HomePage.cmdSaveSuccess();
})
Then(/^the success message appears and the data is successfully saved$/, async function () {
    await HomePage.cmdSaveSuccess();
})
When(/^the copy button for the area displayed is clicked in the community CW structure page$/, async function () {
    await HomePage.clickingOnCopyBtnAreaInCWStructre();
})
Then(/^the modal for copying area is displayed in the community CW structure page$/, async function () {
    await HomePage.validateCopyAreaModalIsDisplayed();
})
Then(/^all the rooms in the CW community structure page are expanded$/, async function () {
    await HomePage.validateAllTheRoomsAreExpanded();
})
When(/^the Collapse All button is clicked in the CW community structure page$/, async function () {
    await HomePage.clickingOnCollapseRoomBtn();
})
Then(/^all the rooms in the CW community structure page are collapsed$/, async function () {
    await HomePage.validateAllTheRoomsAreCollapsed();
})
When(/^the 'Add New Room' button is clicked in the Community CW Structure page$/, async function () {
    await HomePage.clickingOnAddNewRoomBtnCWStrucutrePage();
})
Then(/^the modal for adding new room to the Community CW structure page is displayed$/, async function () {
    await HomePage.validateAddNewRoomModalIsDisplayed();
})
When(/^the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked$/, async function () {
    await HomePage.clickingOnDetailsOptionCWDropdown();
})
Then(/^the community Counter and Wall details page for the floor plan is loaded$/, async function () {
    await HomePage.expectPageTitle('Room Detail Editor - HDS');
})
When(/^the Expand All Rooms button is clicked in the CW community details page$/, async function () {
    await HomePage.clickingOnExpandAllRoomsBtn();
})
Then(/^all the rooms in the CW community details page are expanded$/, async function () {

    await HomePage.validateAllRoomsexpandedInCWDetails();
})
When(/^the collapse All button is clicked in the CW community details page$/, async function () {
    await HomePage.clickingOnCollapseRoomBtn();
})
Then(/^all the rooms in the CW community details page are collapsed$/, async function () {
    await HomePage.validateAllTheRoomsAreCollapsedDetails();
})
Then(/^Floorplan Number and Name are edited and page is saved$/, async function () {
    await HomePage.editFloorPlanNo();
})
When(/^the View Options button is clicked in the community LSO (.+) page$/, async function (link) {
    await HomePage.clickingOnViewOptionsBtnInLSOPage(link);
})
Then(/^the options table is displayed in the community LSO (.+) page$/, async function (link) {
    await HomePage.validateOptionsTableIsDisplayedInLSOPage(link);
})
When(/^the history button in the community product setup product editor page is clicked$/, async function () {
    await HomePage.clickingOnHistoryBtnProductSetupProductEditorPage();
})
Then(/^the history modal for the selected Product of the community product setup is loaded$/, async function () {
    await HomePage.validateHistoryModalProductSetupPage();
})
Then(/^the Report Viewer is successfully generated$/, async function () {
    await buyersReportsPage.validateReportViewer();
})
Then(/^validate the updated amount for the flooring design scenario$/, async function () {
    await HomePage.clickFlooringDesignScenario()
    await HomePage.validateDesignSceAmt();
})
Then(/^validate the updated amount for the CW design scenario$/, async function () {
    await HomePage.clickCWScenarioLink()
    await HomePage.validateCWDesignSceAmt();
})
Then(/^validate the room details for the flooring design scenario$/, async function () {
    await HomePage.clickOpenButtonforActive()
    await HomePage.expectPageTitle("Flooring Selector - HDS")
})
Then(/^get the current upgrade cost for the CW Design Scenario$/, async function () {
    await HomePage.clickOpenButtonforActive()
})
When(/^the misc material cost of the product (.+) on Product Editor page is modified and Saved$/, async function (product) {
    await HomePage.clickingOnProductsList();
    await HomePage.searchProduct(product)
    await HomePage.clickOpenButton('Open product button')
    await HomePage.clickingOnCostTab()

    await HomePage.modifyProductMiscPrice()
})
Given(/^validate the recalculated cost of the cw design scenario with JobId (.+)$/, async function (buyerId) {
    // click on buyers link in DC
    await HomePage.clickingOnBuyersDC();
    await HomePage.openURL("dc__buyer_editor.aspx?Job__iJobID=" + buyerId)
    await HomePage.clickCWScenarioLink()
    await HomePage.validateCWDesignSceActiveAmt()
});
Then(/^delete the newly created floorplan$/, async function () {
    await HomePage.deleteCopyFloorplan()
})
Given(/^open the DC__external_viewer page for a CW Scenario$/, async function () {
    await HomePage.openURL(getExtViewerURL.dc_ext_cw_viewer_url)
    await HomePage.expectPageTitle("CW Diagram External Viewer")
})
Given(/^open the DC__external_viewer page for a CW Scenario with column display and image size$/, async function () {
    await HomePage.openURL(getExtViewerURL.dc_ext_cw_viewer_column_display_url)
    await HomePage.expectPageTitle("CW Diagram External Viewer")
})
Given(/^open the DC__external_floorplan_viewer page for a flooring scenario$/, async function () {
    await HomePage.openURL(getExtViewerURL.dc_ext_fp_viewer_url)
    await HomePage.expectPageTitle("Floor Plan Diagram Tracer")
})
Given(/^open the DC__external_floorplan_viewer page for a Flooring Scenario having anchors$/, async function () {
    await HomePage.openURL(getExtViewerURL.dc_ext_fp_viewer_url)
    await HomePage.expectPageTitle("Floor Plan Diagram Tracer")
})
Given(/open the DC__external_floorplan_multi_viewer page for a Flooring Scenario$/, async function () {
    await HomePage.openURL(getExtViewerURL.dc_ext_fp_multi_viewer_url)
    await pauseBrowser(20000)
    await HomePage.expectPageTitle("Floor Plan Diagram Multi Viewer")
})
Then(/^validate the image dispalyed correctly in (.+) page$/, async function (title) {
    const isImgCntReqd = false
    await HomePage.validateImageLoaded(title, isImgCntReqd)
})
Then(/^validate the images dispalyed correctly in (.+) page$/, async function (title) {
    await HomePage.validateImageLoaded(title)
})

Then(/^validate the image dispalyed correctly in (.+) page having anchors$/, async function (title) {
    const isImgCntReqd = false
    await HomePage.validateImageLoaded(title, isImgCntReqd)
})
Then(/^validate the images dispalyed correctly in (.+) page with display anchors$/, async function (title) {
    await HomePage.validateImageLoaded(title)
})


// Then(/^validate the image dispalyed correctly in Floor Plan Diagram Tracer page$/, async function () {
//     await HomePage.validateImageLoaded()
// })
// Then(/^validate the image dispalyed correctly in Floor Plan Diagram Tracer page having anchors$/, async function () {
//     await HomePage.validateImageLoaded()
// })

import { Then } from "@cucumber/cucumber";
import communityMgmtPage from "../../pageObjects/hdsAPP_pageObjects/communityMgmt.page.js";
import homePage from "../../pageObjects/hdsAPP_pageObjects/home.page.js";

Then(/^verify 'Community Status' checkbox to 'Include in Open Communities' is Checked$/, async function () {
  await communityMgmtPage.isCommStatusChecked();
});

Then(/^uncheck the 'Include in Open Communities' and save$/, async function () {
  await communityMgmtPage.uncheckOpenCommunity('copyutility')
});


Then(/^Save button is clicked and verify new community_name in sub-heading$/, async function () {
  await communityMgmtPage.saveCommunity();
});

Then(/^Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'$/, async function () {
  await communityMgmtPage.openCuttoffInfoPage()
  await communityMgmtPage.cuttoffInfo()
});

Then(/^validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'$/, async function () {
  await communityMgmtPage.isWHCEfficiencySelect();
});

Then(/^Save the Standard Products to the community$/, async function () {
  await communityMgmtPage.saveCommunityStandards()
});

Then(/^Community Flooring Group Setup Page under Communities is opened and Saved$/, async function () {
  await communityMgmtPage.clickFlooringGroupSetupLink();
});

Then(/^The Flooring Rooms page is Saved$/, async function () {
  await communityMgmtPage.saveRoomStandards();
});

Then(/^set 'Community Ready for Buyers Status' to Ready$/, async function () {
  await communityMgmtPage.communityReady();
});

Then(/^set community Ready for Buyers Status yes and save$/, async function () {
  await communityMgmtPage.communityReady();
  await communityMgmtPage.cmdSave();
});

Then(/^CW Suppression flag - Set to Inactive if it is not set already$/, async function () {
  await communityMgmtPage.CWSuppressionDeactivate();
});

Then(/^Apply the Products for rooms in the floorplan and Save Flooring take-off amounts for the rooms$/, async function (productTable) {
  await communityMgmtPage.takeOffsSetup(productTable);
});

Then(/^Product Control by Area for floor plan is saved for the Take-Offs$/, async function () {
  await communityMgmtPage.productControl();
});

Then(/^verified the Configured Room (.+) on the Alternate Room Configurations page$/, async function (altRoomTest) {
  await communityMgmtPage.altRoomConfigSaved(altRoomTest)
});

Then(/^the specifications are saved, the Alternate Room has been configured$/, async function () {
  await communityMgmtPage.altRoomSpecsSaved()
});

Then(/^a new homesite is created with the given attributes in datatable$/, async function (dt) {
  await communityMgmtPage.createHomesite(dt)
});

Then(/^a new Buyer is created with given attributes in datatable$/, async function (dt) {
  await communityMgmtPage.createNewBuyer(dt)
});

Then(/^the new Flooring Design Scenario is shown$/, async function () {
  await communityMgmtPage.newDesignScenario()
});

Then(/^Adjustments are applied with reason to the room$/, async function () {
  await communityMgmtPage.addAdjustments()
});

Then(/^an Adjustment of (.+) is applied with a reason of (.+) to the room$/, async function (amt, reason) {
  await communityMgmtPage.addAdjustments(amt, reason)
});

Then(/^Additional Items on the Design Scenario page is confirmed$/, async function () {
  await communityMgmtPage.validateAddlItemsBlock()
});

Then(/^Check the attributes on the downloaded quote: QuoteID, TotalAmount, Additional item attributes$/, async function () {
  await communityMgmtPage.validateDownloadedQuoteValues()
});

Then(/^verify the amount for the rooms are correct in the calculator breakdown$/, async function () {
  const CW_quote = true;
  await communityMgmtPage.downloadAndParseQuotePDF(CW_quote)
  await communityMgmtPage.validateDownloadedQuoteValues(CW_quote)
});

Then(/^Store the data from the Community info page for different Tabs (.+)$/, async function (commTab) {
  await homePage.storeCommData(commTab)
});

Then(/^validate the copied community_C2 (.+) for (.+) tab against the copy from community_C1$/, async function (CommunityPanel, CommunityTab) {
  await homePage.compareStoredCommData(CommunityPanel, CommunityTab);
});

Then(/^disallow CW_Supression and set Community_Ready_for_Buyers status Ready if not set already$/, async function () {
  await communityMgmtPage.CWSuppressionDeactivate();
  await communityMgmtPage.communityReady()
  await communityMgmtPage.cmdSave()
});

Then(/^Store the values for Standard Setup page$/, async () => {
  await homePage.storeStandardSetup()
});

Then(/^Store the values for Floor Plans page$/, async () => {
  await homePage.storeFloorPlans()
});

Then(/^Store the values for Flooring Control page$/, async () => {
  await homePage.storeFlooringControl()
});

Then(/^store CW Structure page areas from the source community$/, async () => {
  await homePage.storeCnWStructureAreas()
});

Then(/^store CW Details page areas from the source community$/, async () => {
  await homePage.storeCnWDetailsAreas()
});

Then(/^store the values for Floor Plans Alternate Room Configurations page$/, async () => {
  await homePage.storeAltRoomConfigurationLists()
});

Then(/^store Flooring Extras Rules List from the source community$/, async () => {
  await homePage.storeFlooringExtrasRulesList()
})
// Then(/^validate Flooring Extras Rules List from the source community$/, async () => {
//   await homePage.compareFlooringExtrasRulesList()
// });

Then(/^compare Copied Community Standard Setup page data$/, async () => {
  await homePage.compareStandardSetup();
});

Then(/^validate Copied Community Floor Plan page data$/, async () => {
  await homePage.compareFloorPlans()
});

Then(/^validate Copied Community Flooring Control page data$/, async () => {
  await homePage.compareFlooringControl()
});

Then(/^validate Copied Community Flooring TakeOff page data$/, async () => {
  await homePage.compareFloorTakeOffData()
});

Then(/^validate Copied Community Floor Plans Alternate Room Configurations page$/, async () => {
  await homePage.compareAltRoomConfigurationLists()
});

Then(/^validate CW Structure page areas from the source community$/, async () => {
  await homePage.compareCnWStructureAreas()
});

Then(/^validate CW Details page areas from the source community$/, async () => {
  await homePage.compareCWDetailsAreas()
});

Then(/^compare Flooring Extras Rules List from the source community$/, async () => {
  await homePage.compareFlooringExtrasRulesList()
});

Then(/^a new Counter & Wall scenario is created with the given attributes in datatable$/, async function (dt) {
  await homePage.createCWDesignScenerio(dt)
});

Then(/^required products are added to CW takeoffs for WT areas given datatable and grout product is added to the takeOffs$/, async (dt) => {
  await homePage.addGroutAndProduct(dt)
});

Then(/^Show Quotability Status button disappears and Create Quote button appears in the CW Scenario Overview page$/, async () => {
  await homePage.expectCreateQuoteBtn()
});

Then(/^an area is added to the design clicking the plus-sign icon, the Incomplete Area button appears and reload the page$/, async function () {
  await homePage.addCWareaWithPlusIconClick();
});

Then(/^the alert appears and (.+) the alert for (.+)$/, async (act, src) => {
  await homePage.alertAction(act)
});

Then(/^the alert appears and (.+) alert in (.+)$/, async (act, service) => {
  await homePage.alertAction(act)
});

Then(/^save the page details clicking Save button$/, async () => {
  await homePage.saveData()
});

Then(/^saving the same ILG_Product_No should throw a validation$/, async () => {
  await homePage.saveProductWithSameILG_No()
});

Then(/^Save the Product Editor page with new ILG_Product_No works fine$/, async () => {
  await homePage.saveProductWithNewILG_No()
});

Then(/^a new Product (.+) is searched and Saved to the standard products in Tile Rectangle category in Flooring$/, async function (product) {
  await homePage.addStandardProductToFlooring(product);
});

Then(/^a new Product (.+) is searched and Saved to the standard products in Tile Rectangle category in CW$/, async function (product) {
  await homePage.addstandardProductToCW(product);
});

Then(/^validate the edited Product is listed in Flooring Standards with New ILG_Product_No$/, async () => {
  await homePage.validateStdEditedProduct(true)  /// true for Flooring
});

Then(/^validate the edited Product is listed in CW Standards with New ILG_Product_No$/, async () => {
  await homePage.validateStdEditedProduct(false) //false for CW
});

Then(/^validate the edited Product name is listed in Entry room in Flooring TakeOffs$/, async () => {
  await homePage.validateFlrTakeOffEditedProduct()
});

Then(/^validate the edited Product name is listed in Bath room in CW TakeOffs$/, async () => {
  await homePage.validateFlrTakeOffEditedProduct()
});

Then(/^validate the replaced Product name is listed in Flooring TakeOffs$/, async () => {
  await homePage.validateFlrTakeOffEditedProduct(false)
});

Then(/^validate the replaced Product name is listed in CW TakeOffs$/, async () => {
  await homePage.validateCWTakeOffEditedProduct(false)
});

Then(/^Search Product modal is opened with Suitability and Category dropdown options are locked$/, async () => {
  await homePage.validateSearchProductsModalIsDisplayed();
  await homePage.validateSuitabilitynCatIsDisabled();
});

Then(/^select a non HDS "Flooring" product Vendor from the dropdown option that is not added as a Standard product$/, async (product) => {
  await homePage.selectNonHDSVendor(product)
});

Then(/^select a non HDS "Counter & Wall" product Vendor from the dropdown that is not added as a Standard product$/, async (product) => {
  await homePage.selectNonHDS_CW_Vendor(product)
});

Then(/^select a product color and enter NSI and Sell prices and Save Standards$/, async () => {
  await homePage.saveFlrProductColorNSIandSell()
});

Then(/^select a (.+) product color and Save Standards$/, async (product) => {
  await homePage.saveCWProductStandard(product)
});

Then(/^open new (.+) community created using hds-api$/, async (community) => {
  await homePage.setValueToCommunitiesSearchBox(community);
});

Then(/^open (.+) community details page$/, async (community) => {
  await homePage.setValueToCommunitiesSearchBox(community);
});

Then(/^validate the details of the modified community$/, async (community = 'apitest') => {
  await homePage.setValueToCommunitiesSearchBox(community);
  // await homePage.validateCommunityDetails()
});

Then(/^open the floor plan details page$/, async () => {
  await homePage.clickfpEditBtn();
});

Then(/^validate Community Ready for Buyers Status is set to Not Ready$/, async () => {
  await homePage.radioButtonChecked()
});

Then(/^validate Community Ready for Buyers Status is Ready$/, async () => {
  await homePage.BuyerReadyRdBtnChecked()
});

Then(/^Builder HDS name field is Disabled$/, async () => {
  await homePage.validateIfDisabled()
});

Then(/^save the flooring design scenerio id from url query params$/, async () => {
  await homePage.clickFlooringDesignScenario()
  await homePage.clickOpenButtonforActive()
  await homePage.getScenarioId()
});

Then(/^save the CW design scenerio id from url query params$/, async () => {
  await homePage.getScenarioId()
});

Then(/^verify the new scenario is created with the same details as the source scenario$/, async () => {
  await homePage.compareDesignScenario()
});

Then(/^validate counter and wall scenario editor page (.+) 'selections cannot be edited' message$/, async (showMsg) => {
  await homePage.clickDCbuyerCounterWallLink();
  await homePage.openActiveModule();
  if (showMsg === 'shows') {
    await homePage.validateErrorMsg(true);
  } else
    await homePage.validateErrorMsg(false);
});

Then(/^validate flooring scenario editor page (.+) 'selections cannot be edited' message$/, async (showMsg) => {
  await homePage.clickFlooringDesignScenario();
  await homePage.clickOpenButtonforActive();
  if (showMsg === 'shows') {
    await homePage.validateErrorMsg(true, "Flooring");
  } else
    await homePage.validateErrorMsg(false, "Flooring");
})

Then(/^flooring design scenario successfully created with the given attributes$/, async () => {
  await communityMgmtPage.newDesignScenario()
});

// Then(/^xxxx$/, async () => {
//   //ZZZZ
// })


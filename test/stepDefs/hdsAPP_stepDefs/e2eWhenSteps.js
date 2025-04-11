import { When } from "@cucumber/cucumber";
import communityMgmtPage from "../../pageObjects/hdsAPP_pageObjects/communityMgmt.page.js"
import homePage from "../../pageObjects/hdsAPP_pageObjects/home.page.js";

When(/^New button clicked to create new community and community information page$/, async function () {
  await communityMgmtPage.clickNewBtn();
});

When(/^create community with (.+), (.+), a Builder HDS Name$/, async function (communityName, communityId) {
  await communityMgmtPage.CreateCommunity(communityName, communityId)
});

When(/^Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'$/, async function () {
  await communityMgmtPage.CWCommService();
  await communityMgmtPage.lifestyleCommService();
});

When(/^Service Offerings page is opened, set 'Counter & Wall' service to 'Required'$/, async function () {
  await communityMgmtPage.CWCommService();
  //await communityMgmtPage.lifestyleCommService();
});

When(/^Contact Setup tab is opened, (.+) Designer and Project Manager are selected$/, async function (designer) {
  await communityMgmtPage.contactSetup(designer);
});

When(/^'Lifestyle' community service option set to 'Required' in service offerings page$/, async function () {
  await communityMgmtPage.lifestyleCommService();
});

When(/^Flooring products with the given attributes in datatable are added as standards$/, async function (productTable) {
  await communityMgmtPage.standardSetup(productTable);
});

When(/^EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected$/, async function () {
  await communityMgmtPage.selectEdgeType()
});

When(/^A pad product with the given attributes in datatable is added as a standard$/, async function (productTable) {
  await communityMgmtPage.padProductSetup(productTable);
});

When(/^New floor plan for the community is created and Save with the given attributes in datatable$/, async function (productTable) {
  await communityMgmtPage.floorPlanSetup(productTable);
});

When(/^Rooms button is clicked and given attributes in datatable are added to the floorplan$/, async function (productTable) {
  await communityMgmtPage.roomsPlanSetup(productTable);
});

When(/^optional rooms for Bathroom and livingroom is selected using checkboxes$/, async function () {
  await communityMgmtPage.roomsOptionSetup();
});

When(/^Alternate Room Configurations clicked and configure the Non Standard Room$/, async function () {
  await communityMgmtPage.AltRoomConfigPage();
});

When(/^make alternate room configuration for bedroom to GuestRoom named (.+)$/, async function (altRoomTest) {
  await communityMgmtPage.AltRoomConfig(altRoomTest);
});

When(/^Structure in Counter and Wall for floor plan is added with the given specifications in datatable$/, async function (dt) {
  await communityMgmtPage.setStructureSpecificationsCW(dt);
});

When(/^Alternate rooms are added to the floor plans$/, async function () {
  await communityMgmtPage.addAltRooms();
});

When(/^the given Allowances for floor plan are added for each Area in the CW details page$/, async function (dt) {
  await communityMgmtPage.addAllowancestoFloorPlan(dt);
});

When(/^Homesite Setup link is clicked in the design center community menu$/, async function () {
  await homePage.clickingOnHomesiteSetupDC();
  await homePage.clickingOnNewButtonInHomesites();
});

When(/^a new flooring design scenario is created with optional and alternate rooms with given attributes in datatable$/, async function (dt) {
  await communityMgmtPage.createFloorDesignScenario(dt);
});

When(/^a new flooring design scenario is created with given attributes in datatable$/, async function (dt) {
  await communityMgmtPage.createFloorDesignScenario(dt);
});

When(/^open Flooring Design Scenario list page of the Buyer$/, async function () {
  await homePage.clickFlooringDesignScenario()
  await homePage.clickOpenButton("Open button")
});

When(/^Color and grout, if Tile rooms present, are added to all rooms per following in datatable$/, async function (dt) {
  await communityMgmtPage.addDSColorGrout(dt);
});

When(/^the Add New Adjustment button is clicked in the Adjustments tab in flooring room editor page$/, async function () {
  await communityMgmtPage.openAddjustmentsTab();
});

When(/^Additional items with price (.+) added to the flooring room editor page$/, async function (price) {
  await communityMgmtPage.addAddlItems(price)
});

When(/^Additional items have been added to the flooring room editor page$/, async function () {
  await communityMgmtPage.addAddlItems()
});

When(/^User clicks on the create quote button to download quote from the flooring selector page for the active design scenario$/, async function () {
  await communityMgmtPage.viewQuoteReport()
});

When(/^Copy Utility link is clicked, Copy Utility page is opened$/, async function () {
  await homePage.clickingOnCopyUtilityCM();
  await homePage.expectPageTitle('Data Management Community Copy - HDS');

});

When(/^A community is copied based on the following specifications in datatable$/, async function (dt) {
  await communityMgmtPage.copyCommunity(dt);
});

When(/^Counter & Wall link under Design Center is open for a new scenario$/, async function () {
  await homePage.clickCWScenarioLink();
})

When(/^the Show Quotability Status button is clicked in the CW Scenario Overview page$/, async function () {
  await homePage.clickshowQuotabilityStatusButton();
});

When(/^the create quote button is clicked in the Scenario overview page$/, async function () {
  await communityMgmtPage.clickCreateQuoteBtn(true);
});

When(/^fill in the required values in the product info fields for the datatable$/, async function (dt) {
  await homePage.createProduct(dt)
});

When(/^a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared$/, async function () {
  await homePage.clickAKeyAttribute();
});

When(/^User clicks CW tab and then 'Add Product' button in the Community standard setup page$/, async function () {
  await homePage.clickCWTab();
  await homePage.clickingOnAddProductBtnInStandardProducts()
});

When(/^Floor Plan link under Community Management menu is clicked and Flooring takeOffs page is opened$/, async function () {
  await communityMgmtPage.clickFloorPlanLink()
  await communityMgmtPage.openfloorTakOff()
});

When(/^Floor Plan link under Community Management menu is clicked and open CW Details takeOffs page$/, async function () {
  await homePage.clickingOnFloorPlansCM()
  await homePage.openCWDetailsPage()
});

When(/^edit products for Flooring TakeOffs for Entry room and Save the product$/, async function () {
  await communityMgmtPage.clickEditProductFlrBtn()
});

When(/^edit products for CW TakeOffs for Bathroom is clicked and Save the product$/, async function () {
  await communityMgmtPage.clickEditProductCWBtn()
});

When(/^Floor Plan link is clicked and CW Details page is opened$/, async function () {
  await homePage.clickingOnFloorPlansCM()
  await homePage.openCWDetailsPage()
  await communityMgmtPage.expand19Bath2Area()
});

When(/^CW Standard Products Tab is clicked$/, async function () {
  await homePage.clickCWTab();
});

When(/^Edit button for a product in Carpet is clicked$/, async function () {
  await homePage.clickFlrProductEditBtn();
});

When(/^CW Standard Products tab is opened and Edit button for a Tile Mesh - SF product is clicked$/, async function () {
  await homePage.clickCWTab();
  await homePage.clickTileMeshEditBtn();
});

When(/^CW tab is clicked and Community Standard setup page opens, click on Edit button of selected product$/, async function () {
  await homePage.clickCWTab();
  await homePage.clickCWProductEditBtn();
});

When(/^CW tab is clicked and Community Standard setup page opens, click Edit button for (.+) product$/, async function (prod) {
  await homePage.clickCWTab();
  await homePage.clickProductEdit1Btn(prod);
});

When(/^user click on the Copy button to create to a new scenario using Copy-Scenario$/, async function () {
  await homePage.clickCWCopyBtn();
});

When(/^User enters the name for new CW scenario$/, async function () {
  await homePage.enterNewCWName();
});

When(/^user selects (.+) Date and Time and choose Active Scenario checkbox$/, async function (current) {
  await homePage.selectActiveScenario(current);
});

When(/^user clicks Copy button to submit page with given options$/, async function () {
  await homePage.copySubmitBtn();
});

When(/^User selects (.+) option in quote status dropdown to update the status in Counter and Wall$/, async function (quoteStatus) {
  await homePage.clickCWquoteStatusDd(quoteStatus);
});

When(/^User selects (.+) option in quote status dropdown to update the status in Flooring$/, async function (quoteStatus) {
  await homePage.clickFlquoteStatusDd(quoteStatus);
});

When(/^User enters current date in the Quote Signed Date field for (.+) and clicks the Save button$/, async function (service) {
  await homePage.enterCurrentDate(service);
  await homePage.cmdSaveSuccess();
});

When(/^User clicks the Save button$/, async function () {
  await homePage.cmdSaveSuccess();
});



import { When } from "@cucumber/cucumber";
import CommunityMgmtPage from "../pageobjects/CommunityMgmt.page";
import HomePage from "../pageobjects/home.page";

When(/^New button clicked to create new community and community information page$/, async function () {
  await CommunityMgmtPage.clickNewBtn();
});

When(/^a Builder HDS Name from the dropdown, (.+), (.+) added to the respective input boxes$/, async function (communityName, communityId) {
  await CommunityMgmtPage.CreateCommunity(communityName, communityId)
});

When(/^Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'$/, async function () {
  await CommunityMgmtPage.CWCommService();
  await CommunityMgmtPage.lifestyleCommService();
});

When(/^Contact Setup tab is opened, Designer and Project Manager are selected$/, async function () {
  await CommunityMgmtPage.contactSetup();
});

When(/^'Lifestyle' community service option set to 'Required' in service offerings page$/, async function () {
  await CommunityMgmtPage.lifestyleCommService();
});

When(/^Flooring products with the given attributes are added as standards$/, async function (productTable) {
  await CommunityMgmtPage.standardSetup(productTable);
});

When(/^EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected$/, async function () {
  await CommunityMgmtPage.selectEdgeType()
})

When(/^A pad product with the given attributes is added as a standard$/, async function (productTable) {
  await CommunityMgmtPage.padProductSetup(productTable);
});

When(/^New floor plan for the community is created and Save with the given attributes$/, async function (productTable) {
  await CommunityMgmtPage.floorPlanSetup(productTable);
});

When(/^Rooms button is clicked and given attributes are added to the floor plan$/, async function (productTable) {
  await CommunityMgmtPage.roomsPlanSetup(productTable);
});

When(/^optional rooms for Bathroom and livingroom is selected using checkboxes$/, async function () {
  await CommunityMgmtPage.roomsOptionSetup();
});

When(/^Alternate Room Configurations clicked and configure the Non Standard Room$/, async function () {
  await CommunityMgmtPage.AltRoomConfigPage();
});

When(/^the Configured Room from bedroom to GuestRoom named (.+)$/, async function (altRoomTest) {
  await CommunityMgmtPage.AltRoomConfig(altRoomTest);
});

When(/^Strucutre in Counter and Wall for floor plan is added with the given specifications$/, async function (dt) {
  await CommunityMgmtPage.setStructureSpecificationsCW(dt);
});

When(/^Alternate rooms are added to the floor plans$/, async function () {
  await CommunityMgmtPage.addAltRooms();
});

When(/^the given Allowances for floor plan are added for each Area in the CW details page$/, async function (dt) {
  await CommunityMgmtPage.addAllowancestoFloorPlan(dt);
});

When(/^Homesite Setup link is clicked in the design center community menu$/, async function () {
  await HomePage.clickingOnHomesiteSetupDC();
  await HomePage.clickingOnNewButtonInHomesites();
})

When(/^a new flooring design scenario is created with optional and alternate rooms with given attributes$/, async function (dt) {
  await CommunityMgmtPage.createFloorDesignScenario(dt);
})
When(/^Color and grout, if Tile rooms present, are added to all rooms per following$/, async function (dt) {
  await CommunityMgmtPage.addDSColorGrout(dt);
})
When(/^the Add New Adjustment button is clicked in the Adjustments tab in flooring room editor page$/, async function () {
  await CommunityMgmtPage.openAddjustmentsTab();
})

When(/^Additional items have been added to the room editor page$/, async function () {
  await CommunityMgmtPage.addAddlItems()
});

When(/^User clicks on the create quote button to download quote from the flooring selector page for the active design scenario$/, async function () {
  await CommunityMgmtPage.viewQuoteReport()
});

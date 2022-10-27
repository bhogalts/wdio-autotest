import { Given, When, Then } from "@cucumber/cucumber";
import { pauseBrowser } from "../helpers/customcommands";
import CommunityMgmtPage from "../pageobjects/CommunityMgmt.page";

Then(/^verify 'Community Status' checkbox to 'Include in Open Communities' is Checked$/, async function () {
  await CommunityMgmtPage.isCommStatusChecked();
});

Then(/^Save button is clicked and verify new community_name in sub-heading$/, async function () {
  await CommunityMgmtPage.saveCommunity();
});

Then(/^Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'$/, async function () {
  await CommunityMgmtPage.openCuttoffInfoPage()
  await CommunityMgmtPage.cuttoffInfo()
});

Then(/^validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'$/, async function () {
  await CommunityMgmtPage.isWHCEfficiencySelect();
});

Then(/^Save the Standard Products to the community$/, async function () {
  await CommunityMgmtPage.saveCommunityStandards()
});

Then(/^Community Flooring Group Setup Page under Communities is opened and Saved$/, async function () {
  await CommunityMgmtPage.clickFlooringGroupSetupLink();
});

Then(/^The Flooring Rooms page is Saved$/, async function () {
  await CommunityMgmtPage.saveRoomStandards();
});

Then(/^Community Ready for Buyers Status - Set to Ready$/, async function () {
  await CommunityMgmtPage.communityReady();
});

Then(/^CW Suppression flag - Set to Inactive if it is not set already$/, async function () {
  await CommunityMgmtPage.CWSuppressionDeactivate();
});

Then(/^Apply the Products for rooms in the floor plan and Save Flooring take-off amounts for the rooms$/, async function (productTable) {
  await CommunityMgmtPage.takeOffsSetup(productTable);
});

Then(/^Product Control by Area for floor plan is saved for the TakeOffs$/, async function () {
  await CommunityMgmtPage.productControl();
});

Then(/^verified the Configured Room (.+) on the Alternate Room Configurations page$/, async function (altRoomTest) {
  await CommunityMgmtPage.altRoomConfigSaved(altRoomTest)
});

Then(/^the specifications are saved, the Alternate Room has been configured$/, async function () {
  await CommunityMgmtPage.altRoomSpecsSaved()
});

Then(/^a new homesite is created with the given attributes$/, async function (dt) {
  await CommunityMgmtPage.createHomesite(dt)
});

Then(/^a new Buyer is created with corresponding attributes$/, async function (dt) {
  await CommunityMgmtPage.createNewBuyer(dt)
});

Then(/^the new Flooring Design Scenario is shown$/, async function () {
  await CommunityMgmtPage.newDesignScenario()
});

Then(/^Adjustments are applied with reason to the room$/, async function () {
  await CommunityMgmtPage.addAdjustments()
});

Then(/^Additional Items on the Design Scenario page is confirmed$/, async function () {
  await CommunityMgmtPage.validateAddlItemsBlock()
});

Then(/^Check the attributes on the downloaded quote: QuoteID, TotalAmount, Additional item attributes$/, async function () {
  await CommunityMgmtPage.validateDownloadedQuoteValues()
});

import { When } from "@cucumber/cucumber";
import CommMgmtPage from "../pageobjects/CommunityMgmt.page";

When(/^New button clicked to create new community and community information page$/, async function () {
  await CommMgmtPage.clickNewBtn();
});

When(/^a Builder HDS Name from the dropdown, (.+), (.+) added to the respective input boxes$/, async function (communityName, communityId) {
  await CommMgmtPage.CreateCommunity(communityName, communityId)
});

When(/^Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'$/, async function () {
  await CommMgmtPage.openCuttoffInfoPage()
  await CommMgmtPage.cuttoffInfo()
});

When(/^Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'$/, async function () {
  await CommMgmtPage.CWCommService();
  await CommMgmtPage.lifestyleCommService();
});

When(/^'Lifestyle' community service option set to 'Required' in service offerings page$/, async function () {
  await CommMgmtPage.lifestyleCommService();
});

When(/^Flooring products with the given attributes are added as standards$/, async function (productTable) {
  await CommMgmtPage.standardSetup(productTable);
});

When(/^EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected$/, async function () {
  await CommMgmtPage.selectEdgeType()
})

When(/^A pad product with the given attributes is added as a standard$/, async function (productTable) {
  await CommMgmtPage.padProductSetup(productTable);
});

When(/^New floor plan for the community is created and Save with the given attributes$/, async function (productTable) {
  await CommMgmtPage.floorPlanSetup(productTable);
});

When(/^Rooms button is clicked and given attributes are added to the floor plan$/, async function (productTable) {
  await CommMgmtPage.roomsPlanSetup(productTable);
});

When(/^optional rooms for Bathroom and livingroom is selected using checkboxes$/, async function () {
  await CommMgmtPage.roomsOptionSetup();
});
When(/^the rooms for floor plan are set with given Flooring take-off amounts$/, async function (productTable) {
  await CommMgmtPage.takeOffsSetup(productTable);
});




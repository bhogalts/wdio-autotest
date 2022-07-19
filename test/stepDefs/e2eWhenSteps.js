import { When } from "@cucumber/cucumber";
import { waitAndClick } from "../helpers/customcommands";
import CommMgmtPage from "../pageobjects/CommunityMgmt.page";

When(/^New button clicked to create new community and community information page$/, async function () {
  await CommMgmtPage.clickNewBtn();
});

When(/^a Builder HDS Name from the dropdown, (.+), (.+) added to the respective input boxes$/, async function (communityName, communityId) {
  await CommMgmtPage.CreateCommunity(communityName, communityId)
});

When(/^Community lifestyle options: Add cuttoff info, display order '1' and select 'Appliances'$/, async function () {
  console.log('cuttoff desc ------------')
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

 

import { Given, When, Then } from "@cucumber/cucumber";
import CommunityMgmtPage from "../pageobjects/CommunityMgmt.page";

Then(/^verify 'Community Status' checkbox to 'Include in Open Communities' is Checked$/, async function () {
  await CommunityMgmtPage.isCommStatusChecked();
});

Then(/^Save button is clicked and verify new community_name in sub-heading$/, async function () {
  console.log('Save button---------------------')
  await CommunityMgmtPage.saveCommunity();
  //  await browser.navigateTo(config.baseUrl + "/communitymanagement/community/edit.aspx?Com__iCommunityID=3562")

});

Then(/^validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'$/, async function () {
  await CommunityMgmtPage.isWHCEfficiencySelect();
});

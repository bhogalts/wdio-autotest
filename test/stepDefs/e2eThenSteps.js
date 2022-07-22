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

Then(/^Save the stadard Products to the community$/, async function () {
  await CommunityMgmtPage.saveCommunitySandards()
});

Then(/^Community Flooring Group Setup Page under Communities is opened and saved$/, async function () {
  await CommunityMgmtPage.clickFlooringGroupSetupLink();
});

Then(/^Rooms page is Saved$/, async function () {
  await CommunityMgmtPage.saveRoomSandards();
});

import { Given } from "@cucumber/cucumber";
import communityMgmtPage from "../../pageObjects/hdsAPP_pageObjects/communityMgmt.page.js";
import homePage from "../../pageObjects/hdsAPP_pageObjects/home.page.js";

Given(/^Open Community_Home_Page by clicking Communities link under Community Management menu$/, async function () {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
});

Given(/^Open (.+) Community using the Search in Communities list page$/, async function (commName) {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
  await homePage.setValueToCommunitiesSearchBox(commName.trim().replace(/^"(.+(?="$))"$/, '$1'))
});

Given(/^open copied Community (.+) using Search in Communities list page$/, async function (commName) {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
  await homePage.setValueToCommunitiesSearchBoxCopy(commName.trim().replace(/^"(.+(?="$))"$/, '$1'))
});

Given(/^set Community name copied (.+)$/, async function (commName) {
  await communityMgmtPage.set_shared_comm(commName);
});

Given(/^(.+) community info page is opened and Standard Setups menu link is clicked$/, async function (commName) {
  await communityMgmtPage.openCommunityEditPage(commName);
});

Given(/^Floor Plans page under the Community Management menu is opened (.+)$/, async function (community_Id) {
  await communityMgmtPage.openFloorPlans(community_Id)
});

Given(/^Open Floor Plans page under the Community Management menu for the Community_Id (.+)$/, async function (community_Id) {
  await communityMgmtPage.openFloorPlansLinkForCommId(community_Id)
});

Given(/^to avoid 'No Default Standard Edge Type Has Been Set' warning, set standard for default edge type for the community$/, async function () {
  await communityMgmtPage.setDefaultEdgeType()

})

Given(/^Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked$/, async function () {
  await homePage.clickingOnBuyersDC();
  await homePage.clickingOnNewButtonInBuyerListPage();
  await homePage.expectPageTitle('HDS (QA) - Buyer Information - HDS')
});

Given(/^Buyers Page link under Design Center Menu is clicked$/, async function () {
  await homePage.clickingOnBuyersDC();
  //  await homePage.openURL("dc__flooring_selector.aspx?FloDesSce__FlooringDesignScenarioID=379353&bResetColorScheme=1");
});

Given(/^open buyer information page for the buyer_id (.+) having a (.+) quote created$/, async function (jobId, service) {
  await homePage.openURL(`/dc__buyer_editor.aspx?Job__iJobID=${jobId}`)
});

Given(/^Flooring Design Scenario page is opened for the Buyer$/, async function () {
  // await homePage.clickingOnBuyersDC();
  await homePage.clickFlooringDesignScenario()
  await homePage.clickDesignScNewbtn()
});

Given(/^New button is clicked in flooring design scenario list page the Buyer Id (.+)$/, async function (buyerId) {
  // click on buyers link in DC
  await homePage.clickingOnBuyersDC();
  // open the buyerName using buyer-search
  await homePage.openURL("dc__buyer_editor.aspx?Job__iJobID=" + buyerId)
  await homePage.clickFlooringDesignScenario()
  await homePage.clickDesignScNewbtn()
});

Given(/^Open the buyer details page of the Buyer Id (.+)$/, async function (buyerId) {
  await homePage.openBuyerEditor(buyerId)

});

Given(/^New button is clicked in CW design scenario list page the Buyer Id (.+)$/, async function (buyerId) {
  // click on buyers link in DC
  await homePage.clickingOnBuyersDC();
  // open the buyerName using buyer-search
  await homePage.openURL("dc__buyer_editor.aspx?Job__iJobID=" + buyerId)
  await homePage.clickCWScenarioLink()
  //await homePage.clickNewCwDesignBtn()

});

Given(/^get the current upgrade cost for the CW Design Scenario of the buyer with JobId (.+)$/, async function (buyerId) {
  // click on buyers link in DC
  await homePage.clickingOnBuyersDC();
  await homePage.openURL("dc__buyer_editor.aspx?Job__iJobID=" + buyerId)
  await homePage.clickCWScenarioLink()
  await homePage.storeCWDesignSceActiveAmt()
});

Given(/^open Product Editor page by clicking New button on Product list page$/, async function () {
  await homePage.clickingOnProductsList();
  await homePage.clickingOnNewButtonInProductList();
  await homePage.expectPageTitle('HDS (QA) - Product Editor - HDS');
})

Given(/^Open the HDS only Product list using search (.+)$/, async function (product) {
  await homePage.clickingOnProductsList();
  await homePage.searchProduct(product)
  await homePage.clickOpenButton('Open product button')

})

Given(/^Open the HDS only Product list$/, async function () {
  // await homePage.clickProductsLink();
  await homePage.clickOpenButton('Open product button')
})

Given(/^open the CW scenario details page for the buyer (.+) and store design details$/, async function (jobId) {
  await homePage.openURL(`/dc__buyer_editor.aspx?Job__iJobID=${jobId}`)
  //await homePage.openURL("/designcenter/buyers/cw/overview.aspx?ScenarioID=123099");
  await homePage.clickCWScenarioLink()
  await homePage.openActiveModule()
  await homePage.storeCWDesignSceDetails()
})
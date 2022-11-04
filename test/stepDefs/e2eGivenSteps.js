import { Given } from "@cucumber/cucumber";
import { pauseBrowser, quitBrowser } from "../helpers/customcommands";
import communityMgmtPage from "../pageobjects/CommunityMgmt.page";
import homePage from "../pageobjects/home.page";

Given(/^Open Community_Home_Page by clicking Communities link under Community Management menu$/, async function () {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
});

Given(/^Open a Community (.+) using Search in Communities list page under Community Management menu$/, async function (commName) {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
  await homePage.setValueToCommunitiesSearchBox(commName.trim().replace(/^"(.+(?="$))"$/, '$1'))
});

Given(/^Open copied Community (.+) using Search in Communities list page$/, async function (commName) {
  await homePage.clickingOnCommunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
  await homePage.setValueToCommunitiesSearchBoxCopy(commName.trim().replace(/^"(.+(?="$))"$/, '$1'))
  await communityMgmtPage.CWSuppressionDeactivate();
});

Given(/^Communities page is opened and Standard Setups menu link is clicked$/, async function () {
  await communityMgmtPage.openCommunityEditPage();
});

Given(/^Floor Plans page in Communities menu under Community Management menu is opened (.+)$/, async function (community_Id) {
  await communityMgmtPage.openFloorPlans(community_Id)
});

// Given(/^Floor plan editor page is opened when Floor plans link under Community Mgmt clicked$/, async function () {

// });

Given(/^Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked$/, async function () {
  await homePage.clickingOnBuyersDC();
  await homePage.clickingOnNewButtonInBuyerListPage();
  await homePage.expectPageTitle('HDS (QA) - Buyer Information - HDS')
});

Given(/^Buyers Page link under Design Center Menu is clicked$/, async function () {
  await homePage.clickingOnBuyersDC();
  //  await homePage.openURL("dc__flooring_selector.aspx?FloDesSce__FlooringDesignScenarioID=379353&bResetColorScheme=1");
  // await pauseBrowser(22222)
});

Given(/^Flooring Design Scenario page is open for the Buyer$/, async function () {
  // await HomePage.clickingOnBuyersDC();
  await homePage.clickFlooringDesignScenario()
  await homePage.clickDesignScNewbtn()
});

Given(/^Buyers Page link under Design Center Menu is clicked and (.+) and Open a Buyer$/, async function (buyerCommunity) {
  //await homePage.searchBuyer(buyerCommunity);
})


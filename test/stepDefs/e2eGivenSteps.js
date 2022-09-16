import { Given } from "@cucumber/cucumber";
import CommunityMgmtPage from "../pageobjects/CommunityMgmt.page";
import homePage from "../pageobjects/home.page";

Given(/^Open Community_Home_Page by clicking Communities link under Cummunity Management menu$/, async function () {
  await homePage.clickingOnCommmunitiesCMLink()
  await homePage.expectPageTitle('HDS (QA) - Communities List - HDS')
});

Given(/^Communities page is opened and Standard Setups menu link is clicked$/, async function () {
  await CommunityMgmtPage.openCommunityEditPage();
});

Given(/^Floor Plans page in Communities menu under Cummunity Management menu is opened (.+)$/, async function (community_Id) {
  await CommunityMgmtPage.openFloorPlans(community_Id)
});

Given(/^Floor plan editor page is opened when Floor plans link under Community Mgmt clicked$/, async function () {

});

Given(/^Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked$/, async function () {
  await homePage.clickingOnBuyersDC();
  await homePage.clickingOnNewButtonInBuyerListPage();
  await homePage.expectPageTitle('HDS (QA) - Buyer Information - HDS')
  
});
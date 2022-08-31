import { Given, When, Then } from "@cucumber/cucumber";
import { expectToHaveTitle, pauseBrowser, waitAndClick } from "../helpers/customcommands";
import CommunityMgmtPage from "../pageobjects/CommunityMgmt.page";
import homePage from "../pageobjects/home.page";

Given(/^Open Community_Home_Page by clicking Communities link under Cummunity Management menu$/, async function () {
  await homePage.clickingOnCommmunitiesCMLink()
  await expectToHaveTitle('HDS (QA) - Communities List - HDS')
});

Given(/^Communities page is opened and Standard Setups menu link is clicked$/, async function () {
  await CommunityMgmtPage.openCommunityEditPage();
});

Given(/^Floor Plans page in Communities menu under Cummunity Management menu is opened (.+)$/, async function (community_Id) {

  await CommunityMgmtPage.openFloorPlans(community_Id)
});

Given(/^Floor plan editor page is opened when Floor plans link under Community Mgmt clicked$/, async function () {

});
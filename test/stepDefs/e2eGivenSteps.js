import { Given, When, Then } from "@cucumber/cucumber";
import { expectToHaveTitle, waitAndClick } from "../helpers/customcommands";
import homePage from "../pageobjects/home.page";

Given(/^Open Community_Home_Page by clicking Communities link under Cummunity Management menu$/, async function () {
  await homePage.clickingOnCommmunitiesCMLink()
  await expectToHaveTitle('HDS (QA) - Communities List - HDS')
});


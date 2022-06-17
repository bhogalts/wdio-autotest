const { When, Then } = require("@cucumber/cucumber");
const { default: manageusersPage } = require("../pageobjects/manageusers.page");

When(/^the New button is clicked in the Manage Users list page$/, async function () {
  await manageusersPage.clickNewUser();
});

Then(/^the User editor page is loaded$/, async function () {
  await manageusersPage.validateUserEditorPageIsloaded();
});


Then(/^Click Link to ERP button - ERP Designer Search Modal opens$/, async function () {
  await manageusersPage.clickLinktoERPbutton()
});

Then(/^Click on the search icon ERP designer result populated$/, async function () {
  await manageusersPage.clickErpDesignerSearchIcon();
});

Then(/^Modal is closed by clicking Close link$/, async function () {
  await manageusersPage.clickModalCloseLink();
});

When(/^the New ERP Linked button is clicked in the Manage Users list page$/, async function () {
  await manageusersPage.clickNewERPLink();
});

Then(/^The ERP Designer Search modal is displayed and Closed$/, async function () {
  await manageusersPage.validateERPsrcpopup();
});

Then(/^The ERP Designer Search modal is displayed and Skipped$/, async function () {
  await manageusersPage.validateERPsrcpopupSkip();
});

When(/^The ERP Designer Search modal is displayed and search button is clicked$/, async function () {
  // await manageusersPage.listsOfERPsrci();
}
);

Then(/^lists of Erp Designer found with search critera$/, async function () {
  await manageusersPage.clickSrcButtonAndDisplay();
  await manageusersPage.validateERPSearchPageIsloaded();
});

Then(/^lists of Erp Designer for Next Page displayed$/, async function () {
  console.log("Erp Designer for Next Page");
});

When(/^the Open button is clicked for the first user listed in the Manage users list page$/, async function () {
  await manageusersPage.clickFirstRecordFromManageUsers();
}
);

When(/^the Next Page button is clicked in the Manage Users list page$/, async function () {
  //await manageusersPage.validateERPSearchPageIsloaded();
  await manageusersPage.clickNextPageButton();
  await manageusersPage.validateNextButton();
}
);

When(/^the back button clicked$/, async function () {
  //manageusersPage.backButton();
  await manageusersPage.validateBackButton();
});

When(/^Next Page button is clicked the page count increases$/, async function () {
  await manageusersPage.clickNextPageButton()
});

Then(/^Prev Page button is clicked the page count descreases$/, async function () {
  await manageusersPage.clickPreviousPageButton()
});


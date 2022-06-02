const { When, Then } = require("@cucumber/cucumber");
const { default: manageusersPage } = require("../pageobjects/manageusers.page");

When(/^the New button is clicked in the Manage Users list page$/, function () {
  manageusersPage.clickNewUser();
});

Then(/^the User editor page is loaded$/, async function () {
  manageusersPage.validateUserEditorPageIsloaded();
});


Then(/^Click Link to ERP button - ERP Designer Search Modal opens$/, function () {
  manageusersPage.clickLinktoERPbutton()
});

Then(/^Click on the search icon ERP designer result populated$/, function () {
  manageusersPage.clickErpDesignerSearchIcon();
});

Then(/^Modal is closed by clicking Close link$/, function () {
  manageusersPage.clickModalCloseLink();
});

When(/^the New ERP Linked button is clicked in the Manage Users list page$/, function () {
    manageusersPage.clickNewERPLink();  
  });

Then(/^The ERP Designer Search modal is displayed and Closed$/, function () {
  manageusersPage.validateERPsrcpopup();
});

Then(/^The ERP Designer Search modal is displayed and Skipped$/, function () {
  manageusersPage.validateERPsrcpopupSkip();
});

When(
  /^The ERP Designer Search modal is displayed and search button is clicked$/,
  function () {
    // manageusersPage.listsOfERPsrci();
  }
);

Then(/^lists of Erp Designer found with search critera$/, function () {
  manageusersPage.clickSrcButtonAndDisplay();
  manageusersPage.validateERPSearchPageIsloaded();
});

Then(/^lists of Erp Designer for Next Page displayed$/, function () {
  console.log("Erp Designer for Next Page");
});

When(
  /^the Open button is clicked for the first user listed in the Manage users list page$/,
  function () {
    manageusersPage.clickFirstRecordFromManageUsers();
  }
);

When(
  /^the Next Page button is clicked in the Manage Users list page$/,
  function () {
    //manageusersPage.validateERPSearchPageIsloaded();
    manageusersPage.clickNextPageButton();
    manageusersPage.validateNextButton();
  }
);

When(/^the back button clicked$/, function () {
  //manageusersPage.backButton();
  manageusersPage.ValidateBackButton();
});

When(/^Next Page button is clicked the page count increases$/, function () {
    manageusersPage.clickNextPageButton()
});

Then(/^Prev Page button is clicked the page count descreases$/, function () {
    manageusersPage.clickPreviousPageButton()
});


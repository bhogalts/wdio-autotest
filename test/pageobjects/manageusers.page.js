const {
  waitAndClick,
  expectToHaveTitle,
  expectToBeDisplayed,
  expectToHaveUrlContaining,
  pauseBrowser,

  assertEquals,
  getTextOfElement,
  isElmDisplayed,
  scrollIntoViewfn,
  moveToElm,
} = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");
const USER_EDITOR_PAGE_TITLE = "User Editor - HDS";

class ManagerUserPage extends BasePage {
  get newUserBtn() {
    return $('//a[text()=" New"]');
  }
  get newERPLinkbtn() {
    return $('//button[text()=" New ERP Linked"]');
  }
  get erpDesignerSearchText() {
    return $("//h4[@class='modal-title']");
  }
  get closeERPsrch() {
    return $('//a[text()="Close"]');
  }
  get skipERPsrch() {
    return $("a[class='btn btn-default']")   // skipp button
    //return $("a[class='btn btn-default']");
  }
  get firstRecordinManageUsersPage() {
    return $('//table[@id="_ctl0_body_grdData"]//tr[3]//td[1]/a');
  }
  get searchButton() {
    return $('#searchERPDesigners'); // #searchERPDesigners
  }
  get ManageUsersPage() {
    return $('//table[@id="_ctl0_body_grdData"]//tr[3]//td[1]/a');
  }
  get ValidateERPList() {
    return $('//*[@id="designerSearchModal"]/div/div/div[2]/table/tbody');
  }
  get nextPageButton() {
    return $("(//a[contains(text(),'Next Page')])[1]");
  }
  get prevPageButton() {
    return $("(//a[contains(text(),'Prev Page')])[1]");
  }

  get pageCountLabel() {
    return $("//tbody/tr[1]/td[1]/a[2]");
  }

  get validateSecondPageButton() {
    return $("//a[@class='btn btn-paging-number btn-md']");
  }
  get backButtonElm() {
    return $("(//a[normalize-space()='Back'])[1]"); //#_ctl0_body_tbrMainToolBar_hypBack_Bootstrap
  }

  get ERPSearchResult() {
    return $('//*[@id="designerSearchModa"]/div/div/div[2]/table/tbody');
  }
  get h2div() { return $("(//h2)[1]"); }

  get linktoERPBtn() { return $("#linkModal") };
  get searchERPDesignersBtn() { return $("#searchERPDesigners") };
  get searchERPDesignersTbl() { return $("(//table[@class='table table-condensed'])[1]") };
  get modalCloseLink() { return $("//a[normalize-space()='Close']") };


  async clickNewUser() {
    //console.log("IN NEWUSER");
    await waitAndClick(await this.newUserBtn, "New User");
  }

  async validateUserEditorPageIsloaded() {
    //console.log("IN PAGETITLE");
    await expectToHaveTitle(USER_EDITOR_PAGE_TITLE);
  }

  async clickNewERPLink() {
    await waitAndClick(await this.newERPLinkbtn, "New ERP Linked");
  }

  async validateERPsrcpopup() {
    //waitForDisplay(await this.erpDesignerSearchText,"ERP Search popup")
    await expectToBeDisplayed(await this.erpDesignerSearchText, "ERP Designer Search");
    await waitAndClick(await this.closeERPsrch, "Close ERP popup");
  }

  async validateERPsrcpopupSkip() {
    //waitForDisplay(await this.erpDesignerSearchText,"ERP Search popup")
    await expectToBeDisplayed(await this.erpDesignerSearchText, "ERP Designer Search");
    await waitAndClick(await this.skipERPsrch, "Skip ERP popup");
  }

  async listsOfERPsrci() {
    await expectToBeDisplayed(await this.erpDesignerSearchText, "ERP Designer Search");
    await waitAndClick(await this.searchButton, "search Q button")
    // await expectToBeDisplayed(await this.ValidateERPList, "ERP Search Lists");
    // await waitAndClick(await this.closeERPsrch, 'Close ERP popup');
  }

  async clickFirstRecordFromManageUsers() {
    await waitAndClick(await this.firstRecordinManageUsersPage, "First Record");
  }

  async clickSearchButton() {
    await waitAndClick(await this.searchButton, "Search Button");
  }

  async clickSrcButtonAndDisplay() {
    await waitAndClick(await this.searchButton, "Search Button");
    // waitForDisplay(await this.erpDesignerSearchText,"ERP Sear popup")
  }
  async validateERPSearchPageIsloaded() {
    await expectToBeDisplayed(await this.ValidateERPList, "ERP Search Lists");
    await waitAndClick(await this.closeERPsrch, 'Close ERP popup');
  }
  async clickSearchButton2() {
    //await expectToBeDisplayed(await this.ERPSearchResult, "design extras Editor  Panel")
    await waitUntilElementIsEnabled(await this.ERPSearchResult, "ko");
  }

  async clickLinktoERPbutton() {
    await waitAndClick(await this.linktoERPBtn, "Link to ERP")
  }

  async clickErpDesignerSearchIcon() {
    await waitAndClick(await this.searchERPDesignersBtn, 'search ERP Designers');
    await expectToBeDisplayed(await this.searchERPDesignersTbl, 'Search result')
  }

  async clickModalCloseLink() {
    await scrollIntoViewfn(await this.modalCloseLink);
    await waitAndClick(await this.modalCloseLink, 'Modal Close')
  }

  async clickNextPageButton() {
    let i;
    for (i = 1; i <= 10; i++) {
      while (await isElmDisplayed(await this.nextPageButton, "nextPage button")) {
        await waitAndClick(await this.nextPageButton, "Next Page");
        assertEquals(await getTextOfElement(await this.pageCountLabel), i + 1);
        break;
      }
    }
  }
  async clickPreviousPageButton() {
    while (await isElmDisplayed(await this.prevPageButton, "prevPage button")) {
      let pageCount = await getTextOfElement(await this.pageCountLabel);
      await pauseBrowser(100);
      await waitAndClick(await this.prevPageButton, "Prev Page");
      assertEquals(await getTextOfElement(await this.pageCountLabel), pageCount - 1);
    }
  }

  async validateNextButton() {
    //await pauseBrowser(5000);
    //waitForDisplay(await this.erpDesignerSearchText,"ERP Search popup")
    await expectToBeDisplayed(await this.validateSecondPageButton, "Second Page Appear");
    //  await waitAndClick(await this.closeERPsrch, 'Close ERP popup');
  }
  async backButton() {
    console.log("IN NEWUSER");
    await expectToHaveTitle("ERP Sear");
  }

  async validateBackButton() {
    await moveToElm(await this.backButtonElm);
    //await pauseBrowser(5000)

    // console.log("IN movetTowebelm 11");
    await waitAndClick(await this.backButtonElm, "Back Page Button");
    await browser.refresh();
    await expectToHaveUrlContaining("user_list");
  }
}

export default new ManagerUserPage();

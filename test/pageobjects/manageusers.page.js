const {
  waitAndClick,
  expectToHaveTitle,
  expectToBeDisplayed,
  expectToHaveUrlContaining,
  pauseBrowser,
  movetTowebelm,
  assertEquals,
  getTextOfElement,
  isElmDispalyed,
  scrollIntoViewfn,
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
    return $("a[class='btn btn-default']");
  }
  get firstRecordinManageUsersPage() {
    return $('//table[@id="_ctl0_body_grdData"]//tr[3]//td[1]/a');
  }
  get searchButton() {
    return $('//*[@id="searchERPDesigners"]');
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
  get h2div() {return $("(//h2)[1]");
  }

  get linktoERPBtn()            { return $("#linkModal")};
  get searchERPDesignersBtn()   { return $("#searchERPDesigners")};
  get searchERPDesignersTbl()   { return $("(//table[@class='table table-condensed'])[1]")};
  get modalCloseLink()          { return $("//a[normalize-space()='Close']")};


  clickNewUser() {
    //console.log("IN NEWUSER");
    waitAndClick(this.newUserBtn, "New User");
  }

  async validateUserEditorPageIsloaded() {
    //console.log("IN PAGETITLE");
    expectToHaveTitle(USER_EDITOR_PAGE_TITLE);
  }

  clickNewERPLink() {
    waitAndClick(this.newERPLinkbtn, "New ERP Linked");
  }

  validateERPsrcpopup() {
    //waitForDisplay(this.erpDesignerSearchText,"ERP Search popup")
    expectToBeDisplayed(this.erpDesignerSearchText, "ERP Search popup");
    waitAndClick(this.closeERPsrch, "Close ERP popup");
  }

  validateERPsrcpopupSkip() {
    //waitForDisplay(this.erpDesignerSearchText,"ERP Search popup")
    expectToBeDisplayed(this.erpDesignerSearchText, "ERP Search popup");
    waitAndClick(this.skipERPsrch, "Skip ERP popup");
  }

  listsOfERPsrci() {
    //waitForDisplay(this.erpDesignerSearchText,"ERP Search popup")
    expectToBeDisplayed(this.ValidateERPList, "ERP Search Lists");
    // waitAndClick(this.closeERPsrch, 'Close ERP popup');
  }

  clickFirstRecordFromManageUsers() {
    waitAndClick(this.firstRecordinManageUsersPage, "First Record");
  }

  clickSearchButton() {
    waitAndClick(this.searchButton, "Search Button");
  }

  clickSrcButtonAndDisplay() {
    waitAndClick(this.searchButton, "Search Button");
    // waitForDisplay(this.erpDesignerSearchText,"ERP Sear popup")
  }
  async validateERPSearchPageIsloaded() {
    // console.log('IN PAGETITLE')
    expectToHaveTitle("ERP Sear");
  }
  async clickSearchButton2() {
    //expectToBeDisplayed(this.ERPSearchResult, "design extras Editor  Panel")
    waitUntilElementIsEnabled(this.ERPSearchResult, "ko");
  }


  clickLinktoERPbutton() {
    waitAndClick(this.linktoERPBtn, "Link to ERP")
  }

  clickErpDesignerSearchIcon() {
    waitAndClick(this.searchERPDesignersBtn, 'search ERP Designers');
    expectToBeDisplayed(this.searchERPDesignersTbl, 'Search result')
  }

  clickModalCloseLink(){
    scrollIntoViewfn(this.modalCloseLink);
    waitAndClick(this.modalCloseLink, 'Modal Close')
  }

  clickNextPageButton() {
    let i; 
      for (i = 1; i <= 10; i++) {
        while (isElmDispalyed(this.nextPageButton)) {
        waitAndClick(this.nextPageButton, "Next Page");
        assertEquals(getTextOfElement(this.pageCountLabel), i + 1);
        break;
      }
    }
  }
  clickPreviousPageButton() {
   

    while (isElmDispalyed(this.prevPageButton)) {
      let pageCount = getTextOfElement(this.pageCountLabel);
      pauseBrowser(100);
      waitAndClick(this.prevPageButton, "Prev Page");      
      assertEquals(getTextOfElement(this.pageCountLabel), pageCount -1);
    }
  }

  validateNextButton() {
    //pauseBrowser(5000);
    //waitForDisplay(this.erpDesignerSearchText,"ERP Search popup")
    expectToBeDisplayed(this.validateSecondPageButton, "Second Page Appear");
    //  waitAndClick(this.closeERPsrch, 'Close ERP popup');
  }
  async backButton() {
    console.log("IN NEWUSER");
    expectToHaveTitle("ERP Sear");
  }

  ValidateBackButton() {
    movetTowebelm(this.backButtonElm);
    //pauseBrowser(5000)

    // console.log("IN movetTowebelm 11");
    waitAndClick(this.backButtonElm, "Back Page Button");
    browser.refresh();
    expectToHaveUrlContaining("user_list");
  }
}

export default new ManagerUserPage();

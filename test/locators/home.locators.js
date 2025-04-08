export default {

    get productList() {
        return $("=Products List");
    },
    get openActiveAnc() {
        return $("//td/span[text()='Active']/parent::td/preceding-sibling::td/a")
    },
    get openActiveButton() {
        return $("//td/span[text()='Active']/parent::td/preceding-sibling::td/button")
    },
    get roomsButtonstr() {
        return ("//td[normalize-space()='xx']/parent::tr//a[@class='btn btn-default btn-xs']")
    },
    get openButtonHyp() {
        return $("//td[normalize-space()='Active']/parent::tr//a[contains(@href,'dc__buyer_editor.aspx')]")   ///  $("#_ctl0_body_grdData__ctl3_hypOpen");
    },
    get bodyGridTbl() {
        return $("#_ctl0_body_grdData")
    },
    get openSpecBtnElStr() {
        return "//td[contains(normalize-space(),'xx')]//parent::td/preceding-sibling::td/a"
    },
    get openButtonActive() {
        return $("//td[normalize-space()='Active']/parent::tr//a")
    },
    get upgradeAmntLbl() {
        return $("//td/span[text()='Active']/parent::td/preceding-sibling::td//span[@data-bind='text: TotalUpgradeAmount']")
    },
    get openButtonHypId() {
        return $("#_ctl0_body_grdData__ctl3_hypOpen")
    },
    get grdData() {
        return $("#_ctl0_body_grdData")
    },
    get cboFloorplanBuilderReference() {
        return $("//select[@name='_ctl0:body:cboFloorplanBuilderReference']");
    },
    get cboBuyerType() {
        return $("select[name='_ctl0:body:cboBuyerTypes']");
    },
    get btnPrintPrelim() {
        return $("#_ctl0_body_btnPrintPrelim");
    },
    get lblCommunity() {
        return $("#_ctl0_body_lblCommunity");
    },
    get signOutOfHDS() {
        return $("=Sign Out");
    },
    get detailsTab() {
        return $("#tabdetails");
    },
    get productTypeDD() {
        return $$('//div/strong[contains(text(),"Flooring Product Type:")]/../following-sibling::div[1]/select');
    },
    get productTypeDD1() {
        return $("#TempID_1 > div.row.product-tab-details-upper > div:nth-child(1) > div:nth-child(1) > div.col-md-6 > select");
    },
    get makeUnsitedbtn() {
        return $("=Make Unsuited");
    },
    get floorGroupDD1() {
        return $("#TempID_1 > div.row.product-tab-details-upper > div:nth-child(1) > div:nth-child(11) > div.col-md-9 > select");
    },
    get floorGroupDD() {
        return $$('//div/strong[contains(text(),"Floor Group:")]/../following-sibling::div[1]/select');
    },
    get floorGroupDDval() {
        return $("//tbody/tr[1]/td[7]/select/option[10]");
    },
    get miscMaterialtxt() {
        return $('//*[@id="TempID_1"]/div[3]/div[1]/div[5]/div[2]/div[1]/input[1]');
    },
    get miscMaterialtxt2() {
        return $('//*[@id="TempID_1"]/div[3]/div[1]/div[5]/div[2]/div[1]/input[2]');
    },
    get redAlert() {
        return $('//strong[text()="YOU HAVE UNSAVED CHANGES!"]');
    },
    get koSaveBtn() {
        return $("#koSave");
    },
    get saveConfirmation() {
        return $('//span[text()="Products Have Been Saved."]');
    },
    get groupChangedMessage() {
        return $(
            '//*[@id="top-nav"]/div[2]/span[text()="The changes that you made caused the total cost to not align with the current Group selected, please confirm the assigned Group."]'
        );
    },
    get productGroupPriceAlert() {
        return $('//div[text()="Total Cost does not align with the currently selected Group."]');
    },
    get homeDashboardText() {
        return $('//span[text()="Dashboard"]');
    },
    get buyersListPage() {
        return $('//a[text()="Buyers"]');
    },
    get managerUsers() {
        return $("//a[text()='Manage Users']");
    },
    get areaTypes() {
        return $("//a[text()='Area Types']");
    },
    get edgeTypes() {
        return $("//a[text()='Edge Types']");
    },
    get logoManagement() {
        return $("//a[text()='Logo Management']");
    },
    get optionFilterRule() {
        return $("//a[text()='Option Filter Rules']");
    },
    get newEdgeTypeButton() {
        return $('//*[@class="btn btn-success btn-xs"]');
    },
    get EdgeTypesEditButton() {
        return $('//*[@class="btn btn-info btn-xs"]');
    },
    get SubscriberSearchGoButton() {
        return $('//*[@id="editSubscribersModal"]/div/div/div[2]/div[2]/div[3]/div[2]/span/a');
    },
    get EdgeTypeSubscribersButton() {
        return $("(//a[@title='Subscribers List'])[1]");
    } //{return $("//*[@title='Subscribers List']") } 
    , get SubscribersSearchBox() {
        return $("//*[@id='SearchSubscriberText']");
    },
    get SubscribersBuilderSearchBox() {
        return $("//input[@id='SearchBuilderText']");
    },
    get SubscribersBuilderGoButton() {
        return $("//body[1]/form[1]/div[3]/div[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[2]/div[2]/div[2]/span[1]/a[1]");
    },
    get newButton() {
        return $("//a[@title='New']");
    },
    get newBuilderListButton() {
        return $("//a[@class='btn btn-success btn-xs']");
    },
    get costTab() {
        return $("//*[@id='tabcost']");
    },
    get summaryTab() {
        return $("//*[@id='tabsummary']");
    },
    get productDetailsTab() {
        return $("//*[@id='tabdetails']");
    },
    get newLogoButton() {
        return $("//*[@title='New Logo']");
    },
    get editLogoButton() {
        return $("//*[@title='Edit']");
    },
    get editBuildersButton() {
        return $("//*[@title='Edit Builders']");
    },
    get deleteLogoButton() {
        return $("(//a[@title='Delete'][normalize-space()='Delete'])[1]");
    },
    get addDefaultArea() {
        return $("//h4[@class='modal-title']");
    },
    get newLogoModaldiv() {
        return $("//div[@id='newLogoModal']//div");
    },
    get editLogoModaldiv() {
        return $("//div[@data-bind='foreach: logoarray']");
    },
    get isProcessingdiv() {
        return $('//div[@data-bind="visible: IsProcessing()"]');
    },
    get loadingTakeOffs() {
        return $("(//span[contains(text(),'Loading Take offs...')])[1]");
    },
    get editAssignedBuildersModaldiv() {
        return $("//div[@id='editBuildersModal']//div[@class='modal-content']");
    },
    get searchedSubscriber() {
        return $("//span[contains(text(),'Taylor Morrison - CA - Sacramento')]");
    },
    get addNewLogo() {
        return $("//h4[contains(text(),'New Logo')]");
    },
    get newEdgeModal() {
        return $("//button[normalize-space()='New Edge Type']");
    },
    get EdgeTypesEditModal() {
        return $("(//a[@title='Edit'][normalize-space()='Edit'])[2]");
    }, //   //*[text='Edit Edge Type']
    get EdgeTypeSubscribersModal() {
        return $("//div[@id='editSubscribersModal']//div");
    },
    get EdgeTypeSubscribersTbl() {
        return $("tbody[data-bind='foreach: subscriberlist']");
    },
    get subscribersSearchResult() {
        return $('//*[@id="editSubscribersModal"]/div/div/div[2]/div[3]/table/tbody/tr[8]/td[2]');
    },
    get editButton() {
        return $('//a[@title="Edit"]');
    },
    get editDefaultArea() {
        return $("//h4[text()='Edit Default Area']");
    },
    get disableButton() {
        return $('//a[@title="Disable"]');
    },
    get disableButton2() {
        return $("//button[text()=' Disable']");
    },
    get patternImg() {
        return $("//img[@id='originalPatternImage']");
    },
    get copyPatternImg() {
        return $("//div[@id='copyPatternModal']//img");
    },
    get disablePatternImg() {
        return $("//div[@id='disablePatternModal']//img");
    },
    get disableDefaultArea() {
        return $("//h4[text()='Disable Default Area']");
    },
    get deleteButton() {
        return $('//a[@title="Delete"]');
    },
    get deleteDefaultArea() {
        return $("//h4[text()='Delete Area Type']");
    },
    get assignTakeOffs() {
        return $("//a[text()='Assign Take Offs']");
    },
    get deleteModalAT() {
        return $("//h4[text()= 'Delete Take Off']");
    },
    get missingQuantitiesReport() {
        return $("//a[text()='Missing Quantities Report']");
    },
    get editTakeOff() {
        return $("//h4[text()='Edit Take Off']");
    },
    get greyFadeinDiv() {
        return $("div[role='dialog']");  /// grey div
    },
    get LoadingGif() {
        return $("div[class='modal-header'] h3");
    },
    get fieldLoading() {
        return $("(//span[contains(@data-bind,'visible: ProductFlooringTypeListLoading()')])[3]")
    },
    get loadingPopup() {
        return $("//h3[normalize-space()='Loading']");   /// 
    },
    get redLoading() {
        return $("#loading");
    },
    get disableTakeOff() {
        return $("//h4[text()='Disable Take Off']");
    },
    get addTakeOffButton() {
        return $('//a[text()=" Add Take Off"]');
    },
    get addNewTakeOffButton() {
        return $('//a[text()=" Add New Take Off"]');
    },
    get addNewTakeOffBtn() {
        return $("(//button[@type='button'][normalize-space()='Add New Take Off'])[1]");
    },
    get addTakeOffPopUp() {
        return $('//h4[text()="Add Take Off"]');
    },
    get patterns() {
        return $("//a[text()='Patterns']");
    },
    get newPattern() {
        return $("//button[text()=' New Pattern']");
    },
    get hideShowEditPattern() {
        return $("//div[@id='editPatternModal']//a[1]");
    },
    get hideShowCopyPattern() {
        return $("//div[@id='copyPatternModal']//a[1]");
    },
    get hideShowDisableaPattern() {
        return $("//div[@id='disablePatternModal']//a[1]");
    },
    get hideCopyImagediv() {
        return $("(//div[@class='well well-sm no-bottom-margin'])[10]");
    },
    get hideCopyImage() {
        return $("(//div[@class='well well-sm no-bottom-margin'])[10]/img");
    },
    get hideEditImage() {
        return $("//img[@id='originalPatternImage']");
    },
    get hideDisableImage() {
        return $("//div[@id='disablePatternModal']//img");
    },
    get hideEditImagediv() {
        return $("//div[@id='editPatternModal']//div[@class='modal-body']/div[1]");
    },
    get expandIcon() {
        return $("(//span[@title='Expand'])[1]")
    },
    get areasModal() {
        return $("div[class= 'modal in'] div[class= 'modal-dialog modal-lg']");
    },
    get hideDisableImagediv() {
        return $("//div[@id='disablePatternModal']//div[@class='modal-body']//div[2]");
    },
    get closeEditPatModalBtn() {
        return $("div[id='editPatternModal'] a[class='btn']");
    },
    get closeDisableModalBtn() {
        return $("div[id='disablePatternModal'] a[class='btn']");
    },
    get closeBuyersUpdateCostsModalBtn() {
        return $("(//button[@class='btn btn-default pull-left'])[1]");
    },
    get closeProModalBtn() {
        return $("(//*[@class='btn btn-default pull-left'])[1]");
    },
    get closeLayoutModalBtn() {
        return $("(//button[normalize-space()='Close'])[2]");
    },
    get floorImage() {
        return $("//img[@class='output-image']");
    },
    get cancelCopyModalBtn() {
        return $("div[class='modal-dialog modal-lg'] a[class='btn']");
    },
    get editPatternModaldiv() {
        return $("#editPatternModal");
    },
    get copyPatternModal() {
        return $("#copyPatternModal");
    },
    get disablePatternModal() {
        return $("#disablePatternModal");
    },
    get nextPageButton() {
        return $("(//a[contains(text(),'Next Page')])[1]");
    },
    get prevPageButton() {
        return $("(//a[contains(text(),'Prev Page')])[1]");
    },
    get pageCountLabel() {
        return $("//tbody/tr[1]/td[2]/a[1]");
    },
    get patternUpdateImg() {
        return $("//img[@id='originalPatternImage']");
    },
    get fileUploadTxtBox() {
        return $("//input[@id='fileEditUpload']");
    },
    get disablePatternModal() {
        return $("//h4[text()= 'Disable Pattern']");
    },
    get addPatternPopUp() {
        return $("//h4[text()='Add Pattern']");
    },
    get taggingProductCategories() {
        return $("//a[text()='Tagging Product Categories']");
    },
    get buyerTypes() {
        return $("//a[text()='Buyer Types']");
    },
    get editHomesiteTitle() {
        return $("#editorType");
    },
    get openButton() {
        return $("(//button[@title='Open'][normalize-space()='Open'])[1]");
    },
    get openButtonBCW() {
        return $("//a[@class='btn btn-info btn-xs']");
    },
    get openButton_DS() {
        return $("(//a[@class='btn btn-info btn-xs'][normalize-space()='Open'])[1]");
    },
    get openProdBtn() {
        return $("(//a[normalize-space()='Open'])[1]");
    },
    get openProdBtnLoc() {
        return ("(//a[normalize-space()='Open'])[xx]");
    },
    get openProdBtnCount() {
        return $$("(//a[normalize-space()='Open'])");
    },
    get openButton3() {
        /// returns locator string not web element
        return "(//td[text()='Westford 3s PH 2'])[1]/preceding-sibling::td/a";
    },
    get newFlooringButton() {
        return $('//a[@class="btn btn-success btn-xs"]');
    },
    get openViewButton() {
        return $("//a[@id='popoverFlooringLaborRate']");
    },
    get newButton() {
        return $('//a[@class="btn btn-success btn-xs"]');
    },
    get newButton2() {
        return $("(//a[normalize-space()='New'])[1]");
    },
    get categoryServiceOffering() {
        return $("//a[text()='Category Service Offering']");
    },
    get CatSrvOfferingAddNewBtn() {
        return $("#_ctl0_body_lnkAddNew");
    },
    get subscriberSettings() {
        return $("//a[text()='Subscriber Settings']");
    },
    get companySetupPage() {
        return $("//th[text()='Company Information:']");
    },
    get globalSettingsPage() {
        return $("//*[text()='Global Settings']");
    },
    get globalSettingsPage2() {
        return $("//*[text()='Global Settings']");
    },
    get erpSettingsPage() {
        return $("//*[text()='ERP']");
    },
    get erpEditNew() {
        return $("//*[@id='lnkHDSBranchEdit']");
    },
    get erpModalSearchbttn() {
        return $("//*[@class='glyphicon glyphicon-search']");
    },
    get modalSearchBtn() {
        return $(".glyphicon.glyphicon-search");
    },
    get erpModalSearchtable() {
        return $("(//tbody)[21]");
    },
    get erpModalCloselink() {
        return $("a[class='btn']");
    },
    get validateERPModalSearch() {
        return $("//*['/html[1]/body[1]/form[1]/div[3]/div[1]/div[2]/div[4]/div[1]/div[1]/div[2]/table[1]/tbody']");
    },
    get ErpImportMessageModal() {
        return $("//*[text()='Available Branches']");
    },
    get flrgInstallWasteFactor() {
        return $("//span[@id='toggleFLInstallMethodWaste']");
    },
    get cwInstallWasteFactor() {
        return $("//span[@id='toggleCWInstallMethodWaste']");
    },
    get globalSettingsPage3() {
        return $("//*[@id='toggleFLInstallMethodWaste']");
    },
    get reportSetUpPage() {
        return $("//th[text()='Report Setup - Default Disclosure Statements:']");
    },
    get featuresPage() {
        return $("//th[text()='Extras']");
    },
    get erpPage() {
        return $("//th[text()='Integration']");
    },
    get patternAvailability() {
        return $("//a[text()='Pattern Availability']");
    },
    get flooringGroups() {
        return $("//a[text()='Flooring Groups']");
    },
    get viewButton() {
        //return $("(//a[@title='Click to view this quote'][normalize-space()='View'])[1]");
        return $("(//a[normalize-space()='View'])[1]")
    },
    get diagramColors() {
        return $("//a[text()='Diagram Colors']");
    },
    get aboutLink() {
        return $("//a[text()='About']");
    },
    get DECounterWall() {
        return $("//a[@href='/Administration/SubscriberDesignExtras.aspx']");
    },
    get DEFlooring() {
        return $("//a[@href='/Administration/FlooringDesignExtras.aspx']");
    },
    get openButton2west() {
        return $("//td[normalize-space()='Westford3sPH2']/..//a[text()='Open']");
        // return $("//a[text()='Open']");
    },
    get openButton2() {
        return $("//a[text()='Open']");
    },
    get openButton2Loc() {
        return ("(//a[text()='Open'])[xx]");
    },
    get openButton2Count() {
        return $$("//a[text()='Open']");  /// $$ here
    },
    get DEeditorPanel() {
        return $("#PageLabel");
    },
    get DEeditorPanel2() {
        return $("//span[text()='Edit Counter & Wall Design Extra']");
    },
    get NewDesignExtra() {
        return $("//a[@id='NewDesignExtra']");
    },
    get deleteDesignExtra() {
        return $("(//a[@class='btn btn-danger btn-xs de-edit-button'])[1]");
    },
    get tableDesignExtra() {
        return $("#de-list-table");
    },
    get deletedDesignExtraName() {
        return ("//td[normalize-space()='xx']");  /// //td[normalize-space()='autoTest CW_DE_rqem']
    },
    get deleteCWDesignExtraName() {
        return $("(//td[contains(text(),'CW_DE')])[1]");
    },
    get deleteFlrDesignExtraName() {
        return $("(//td[contains(text(),'Flooring_DE')])[1]");
    },
    get deleteCWDesignExtra() {
        return $("(//td[contains(text(),'CW_DE')])[1]/following-sibling::td/a");
    },
    get deleteFlrDesignExtra() {
        return $("(//td[contains(text(),'Flooring_DE')])[1]/following-sibling::td/a");
    },
    get loadingSpaceTree() {
        return $("strong[data-bind='visible: $root.spaceTreeUpdating()']");
    },
    get spaceTreeDiv() {
        return $("(//div[@data-bind='visible: IsExpanded()'])[2]");
    },
    get spacesExpandDE() {
        return $("(//i[@class='glyphicon chevron-icon glyphicon-menu-right'])[1]");
    },
    get spacesCollapseDE() {
        return $("(//i[@class='glyphicon chevron-icon glyphicon-menu-down'])[2]");
    },
    get spacesCollapseDEChk() {
        return $("(//i[@class='glyphicon checkbox-item glyphicon-unchecked'])[1]");
    },
    get unitPriceDropdown() {
        return $("#uomDrop"); // accpt alert on SF selection
    },
    get areaTypesChk1() {
        return $("(//span[normalize-space()='Custom Area'])[1]/preceding-sibling::input");
    },
    get areaTypesChk2() {
        return $("(//span[normalize-space()='Fireplaces'])[1]/preceding-sibling::input");
    },
    get concreteSubfloorCarpetChk() {
        return $("(//span[normalize-space()='Carpet'])[1]/preceding-sibling::input");
    },
    get concreteSubfloorTileChk() {
        return $("(//span[normalize-space()='Tile'])[1]/preceding-sibling::input");
    },
    get concreteSubfloorTileSqrChk() {
        return $("(//span[normalize-space()='Tile Square/Geometric'])[1]/preceding-sibling::input");
    },
    get woodenSubfloorCarpetChk() {
        return $("(//span[normalize-space()='Carpet'])[2]/preceding-sibling::input");
    },
    get woodenSubfloorTileChk() {
        return $("(//span[normalize-space()='Tile'])[2]/preceding-sibling::input");
    },
    get woodenSubfloorTileSqrChk() {
        return $("(//span[normalize-space()='Tile Square/Geometric'])[2]/preceding-sibling::input");
    },
    get edgeTypeLbl() {
        return $("(//label[normalize-space()='Edge Detail Types:'])[1]");  /// click and tab 1
    },
    get edgeTypeddTxt() {
        return $("(//option[normalize-space()='SF'])[1]");
    },
    get productCatTileChk() {
        return $("(//span[normalize-space()='Tile'])[1]/preceding-sibling::input");
    },
    get productCatTileSqrChk() {
        return $("(//span[normalize-space()='Tile Square/Geometric'])[1]/preceding-sibling::input");
    },
    get materialCostTxt() {
        return $('//input[contains(@data-bind,"value: MaterialCost")]'); // floor and cw
    },
    get laborCostTxt() {
        return $('//input[contains(@data-bind,"value: LaborCost")]'); // floor and cw
    },
    get taxCostTxt() {
        return $('//input[contains(@data-bind,"value: TaxCost")]'); // floor and cw
    },
    get marginPercentTxt() {
        return $('//input[contains(@data-bind,"value: MarginPercent")]'); // floor and cw
    },
    get allowanceImpactTxt() {
        return $('//input[contains(@data-bind,"value: AllowanceImpact")]'); // floor and cw
    },
    get NSISellPriceTxt() {
        return $('//input[contains(@data-bind,"value: NSISellPrice")]'); // floor and cw
    },
    get actualMaterialCostTxt() {
        return $('//input[contains(@data-bind,"value: ActualMaterialCost")]');
    },
    get actualTaxCost() {
        return $('//input[contains(@data-bind,"value: ActualTaxCost")]');
    },
    get actualLaborCostTxt() {
        return $('//input[contains(@data-bind,"value: ActualLaborCost")]');
    },
    get buttonSaveDesignExtra() {
        return $("#buttonSaveDesignExtra");
    },
    get buttonCancelDesignExtra() {
        return $("button[data-bind='click: $root.cancelCreateDesignExtra']");
    },
    get greenSuccessDiv() {
        return $("div[role='alert']");
    },
    get greenSuccessAlertDiv() {
        return $("//div[contains(@class,'alert-success')]");
    },
    get redMessageDiv() {
        return $("//span[@data-notify='message']");
    },
    get cancelButton() {
        return $("//button[contains(text(), 'Cancel')]");
    },
    get taggingInstallMethods() {
        return $("//a[text()='Tagging Install Methods']");
    },
    get auditReports() {
        return $("//a[text()='Audit Reports']");
    },
    get completeQuotesBuyers() {
        return $("//a[text()='Complete Quotes/Buyers']");
    },
    get GobuttonOnCompleteQuotePage() {
        return $("//button[@id='search-button']");
    },
    get CompleteQuoteDisplayed() {
        return $("//*[@id='searchResults']/div[2]/table[1]/tbody/tr[2]");
    },
    get ddlQuoteStatusCW() {
        return $("#_ctl0_body_ctlCounterWallQuoteInfo_ddlQuoteStatus");
    },
    get ddlQuoteStatusFl() {
        return $("#_ctl0_body_ctlFlooringQuoteInfo_ddlQuoteStatus");
    },
    get txtEffectiveDateCW() {
        return $("#_ctl0_body_ctlCounterWallQuoteInfo_txtStatusDate");
    },
    get txtEffectiveDateFl() {
        return $("#_ctl0_body_ctlFlooringQuoteInfo_txtStatusDate");
    },
    get CompleteQuoteDiv() {
        return $("div[class='grid']");
    },
    get setCutoffDate() {
        return $("//a[text()='Set Cut-off Date']");
    },
    get commissionForms() {
        return $("//a[text()='Commission Forms']");
    },
    get catalogs() {
        return $("//a[text()='Catalogs']");
    },
    get editButton2() {
        return $('//a[text()=" Edit"]');
    },
    get editBtn3() {
        return $('//button[text()=" Edit"]');
    },
    get editBtn4() {
        return $('//a[text()="Edit"]');
    },
    get editpatternModal() {
        return $("//h4[text()= 'Edit Pattern']");
    },
    get excludedOffering() {
        return $("#filtersLabel");
    },
    get showProducts() {
        return $("//a[text()=' Show Products']");
    },
    get catalogDD() {
        return $("//select[@id='_ctl0_body_ddlCatalogNames']");
    },
    get productsList() {
        return $("//a[text()='Products List']");
    },
    get productsLink() {  /// products Link in bread-crums
        return $("(//a[normalize-space()='Products'])[1]");
    },
    get importButton() {
        return $("//a[text()=' Import']");
    },
    get catalogImportPage() {
        return $("#_ctl0_body_lblHeading");
    },
    get summaryDataTable() {
        return $("//*[@id='summarytable']/tbody");
    },
    get costDataTable() {
        return $("//*[@id='costtable']/tbody");
    },
    get detailsDataTable() {
        return $("//*[@id='TempID_1']");
    },
    // get detailsTabInProductInfo() {
    //   return $("//a[text()='Details']");
    //  } 
    get openCommunitiesInDetailsTab() {
        return $(`//div[contains(@data-bind,'foreach: ProductColors()')]//div[@data-bind="visible: Active() || (!Active() && !$root.showActive()), attr: { id: 'TempID_' + TemporaryID() }"][not(contains(@style,'display: none'))]//a[text()='Open Communities']`);
    },
    // get openCommunitiesInDetailsTab() {
    //     return $("//a[text()='Open Communities']");
    // },
    get anyOpenBuyerScenariosInDetailsTab() {
        return $(`//div[contains(@data-bind,'foreach: ProductColors()')]//div[@data-bind="visible: Active() || (!Active() && !$root.showActive()), attr: { id: 'TempID_' + TemporaryID() }"][not(contains(@style,'display: none'))]//a[@title='Any Open Buyer Scenarios'][normalize-space()='Any Open Buyer Scenarios']`)
        //return $("//a[text()='Any Open Buyer Scenarios']");
    },
    get openBuyerActiveScenariosInDetailsTab() {
        //return $("//a[text()='Open Buyer Active Scenarios']");
        return $(`//div[contains(@data-bind,'foreach: ProductColors()')]//div[@data-bind="visible: Active() || (!Active() && !$root.showActive()), attr: { id: 'TempID_' + TemporaryID() }"][not(contains(@style,'display: none'))]//a[@title='Open Buyer Active Scenarios'][normalize-space()='Open Buyer Active Scenarios']`);
    },
    get globalHDSCatalogSearch() {
        return $("//a[text()='Global HDS Catalog Search']");
    },
    get styleNumberTextBox() {
        return $("//input[@id='txtStyleNumber']");
    },
    get globalSearchButton() {
        return $("//a[@id='globalSearchButton']");
    },
    get styleNumberColumnInTable() {
        return $("//tbody/tr[1]/td[2]/span[1]");
    },
    get styleTypeTextBox() {
        return $("//input[@id='txtStyleType']");
    },
    get commercialLevelCutLoop() {
        return $("//span[text()='COMMERCIAL LEVEL CUT LOOP']");
    },
    get styleNameTextBox() {
        return $("//input[@id='txtStyleName']");
    },
    get styleNameCoumnInTable() {
        return $("//tbody/tr[2]/td[1]/span[1]");
    },
    get vendorTextBox() {
        return $("//input[@id='txtVendor']");
    },
    get arizonaTileLLC() {
        return $("//span[text()='ARIZONA TILE LLC (11067)']");
    },
    get ILGNumber() {
        return $("//input[@id='txtILGNumber']");
    },
    get ILGNumberColumnInTable() {
        return $("//tbody/tr[1]/td[8]/span");
    },
    get productCategory() {
        return $("//input[@id='txtProductCategory']");
    },
    get hardwood() {
        return $("//span[text()='Hardwood']");
    },
    get colorNameTextBox() {
        return $("//input[@id='txtColorName']");
    },
    get colorColumnInTable() {
        return $("//tbody/tr[1]/td[6]");
    },
    get productTypes() {
        return $("//a[text()='Product Types']");
    },
    get productReports() {
        return $("//a[text()='Product Reports']");
    },
    get installMethods() {
        return $("//a[text()='Install Methods']");
    },
    get importExportButton() {
        return $("//li[@id='grpIE']");
    },
    get importFromXLS() {
        return $("//a[contains(text(),'Import from xls')]");
    },
    get exportToXLS() {
        return $("//li[@id='liIEexport']");
    },
    get IMCounterAndWall() {
        return $("//a[@href='/ProductManagement/CWInstallMethodGroups.aspx']");
    },
    get IMFlooring() {
        return $("//a[@href='/ProductManagement/FlooringInstallMethodGroups.aspx']");
    },
    get editButton2() {
        return $('//a[text()=" Edit"]');
    },
    get updateButton() {
        return $("//a[text()=' Update']");
    },
    get verifyViewHistoryButton() {
        return $("//h3");
    },
    get verifyImportExportModal() {
        return $("//h4[contains(text(),'Import Install Methods')]");
    },
    get deleteButton2() {
        return $('//a[text()=" Delete"]');
    },
    get DCCommunities() {
        return $("//a[@href='/dc__community_list.aspx']");
    },
    get commissionFormDC() {
        return $('//a[@href="/dc__commission_form.aspx"]');
    },
    get homesiteSetupDC() {
        return $("//a[text()='Homesite Setup']");
    },
    get unsavedChangesDiv() {
        return $("//strong[text()='YOU HAVE UNSAVED CHANGES!']");
    },
    get buyersDC() {
        return $('//a[@href="/dc__buyer_list.aspx"]');
    },
    get searchBox() {
        return $("#txtSearchPhrase");
    },
    get buyerStatusDD() {
        return $("#_ctl0_body_cboJobStatus");
    },
    get flooringScenarioListLink() {
        return $('#hypFloorinhScenarioList');
    },
    get DesignScNewbtn() {
        return $('#_ctl0_body_hypNew');
    },
    get startDateBox() {
        return $("//input[@name='_ctl0:body:txtStartDate']");
    },
    get searchGo() {
        return $("//a[@id='cmdSearch']");
    },
    get downloadReportButton() {
        return $('//a[@class="btn btn-success btn-sm audit-report-button"]');
    },
    get monthlyPaymentButton() {
        return $("//a[@id='_ctl0_MS_hypLoanParameters']");
    },
    get monthlyPaymentWindow() {
        return $("//span[@id='lblHeading']");
    },
    get addAdditionalBuyerButton() {
        return $("//a[@id='_ctl0_body_cmdAddContact']");
    },
    get updateCostsButton() {
        return $("//input[@id='_ctl0_body_ctlCounterWallQuoteInfo_btnViewCostUpdates']");
    },
    get updateCostsPopUp() {
        return $("//h4[text()='Update Costs']");
    },
    get viewQuoteButtonCW() {
        return $("//input[@id='_ctl0_body_ctlCounterWallQuoteInfo_btnViewQuote']");
    },
    get viewQuoteButtonFlooring() {
        return $("//input[@id='_ctl0_body_ctlFlooringQuoteInfo_btnViewQuote']");
    },
    get viewQuoteButtonLo() {
        return $("//input[@id='_ctl0_body_ctlLifeOptsQuoteInfo_btnViewQuote']");
    },
    get firstTracerDiagram() {
        return $("(//a[normalize-space()='First Floor'])[1]");
        //return $("//a[@id='_ctl0_body_repTracerDiagrams__ctl0_lnkEditTracing']");
    },
    get CWQuoteLink() {
        return $("//a[@id='_ctl0_MS_hypCounterWallQuote']");
    },
    get flooringQuoteLink() {
        return $("//a[@id='_ctl0_MS_hypFlooringQuote']");
    },
    get LOQuotedLink() {
        return $("//a[@id='_ctl0_MS_hypLifestyleOptionsQuote']");
    },
    get scenarioListCW() {
        return $("//a[@id='hypCWScenarioList']");
    },
    get cmdNewCwDesignBtn() {
        return $("#cmdNewCwDesign");
    },
    get txtScenarioName() {
        return $("#txtScenarioName");
    },
    get cboDesigner() {
        return $("#cboDesigner");  /// katharine
    },
    get chkActive() {
        return $("#chkActive");
    },
    get insertNewBtn() {
        return $("#_ctl0_body_btInsertNew");
    },
    get h2StrongSpan() {
        return $("h2 strong span");
    },
    get h2Smallspan() {
        return $("span[data-bind='with: scenario']");
    },
    get cboCommunity() {
        return $("#_ctl0_body_cboCommunity");
    },
    get h2ReportViewer() {
        return $("//h2//span[normalize-space()='Report Viewer']");
    },
    get roomValuesComputedTotal() {
        return $("h3[class='roomComputed value-content-area pull-right'] span[data-bind='text: roomValuesComputed']");
    },
    get btnCreateQuote() {
        return $("#btnCreateQuote")
    },
    get btnLSOCreateQuote() {
        return $("#_ctl0__ctl0_body_body_btnCreateQuote")
    },
    get answerYes() {
        return $("#answerYes")
    },
    get iframeViewPDF() {
        return $("#_ctl0_body_iframeViewPDF")
    },
    get modalHeaderh3() {
        return $("div[class='modal-header'] h3")
    },
    get scenarioListFl() {
        return $("//a[@id='hypFloorinhScenarioList']");
    },
    get scenarioListLo() {
        return $("//a[@id='hypOptionList']");
    },
    get FlSelectorPageHeading() {
        return $("//span[@id='_ctl0_body_lblHeadingDetail']");
    },
    get selectionsFl() {
        return $("//a[@id='hypFlooringSelections']");
    },
    get printPriliminaryQuoteBtn() {
        return $('//input[@value="Print Preliminary Quote"]');
    },
    get printPriliminaryQuoteBtnCW() {
        return $("//button[text()='Print Preliminary Quote']");
    },
    get calculatorBreakdownReportButton() {
        return $("//a[text()=' Calculator Breakdown Report']");
    },
    get wholeHouseCarpet() {
        return $("//a[text()='Whole House Carpet']");
    },
    get diningroomLink() {
        return $("//a[text()='33 Dining ']");
    },
    get addNewItemBtn() {
        return $("//a[text()=' Add New Item']");
    },
    get addlItemsEditorField() {
        return $("//h4[text()='Additional Item Editor:']/following-sibling::div[1]");
    },
    get cancelButton2() {
        return $("//a[text()='Cancel']");
    },
    get copyButton2() {
        return $("//button[text()=' Copy']");
    },
    get copyPatternModal() {
        return $("//h4[text()= 'Copy Pattern']");
    },
    get tracerBtn() {
        return $("//button[text()=' Tracer ']");
    },
    get modifyFlooringSelectionTab() {
        return $("//img[@id='imgTab__Mod']");
    },
    get addlItemsTab() {
        return $("//img[@id='imgTab__Add']");
    },
    get roomStandardsTab() {
        return $("//img[@id='imgTab__Std']");
    },
    get flooringExtrsaTab() {
        return $("//img[@id='imgTab__Extras']");
    },
    get adjustmentsTab() {
        return $("//img[@id='imgTab__Adj']");
    },
    get addNewAdjustmentBtn() {
        return $("//a[text()=' Add New Adjustment']");
    },
    get adjustmentEditorField() {
        return $("//h4[text()='Adjustment Editor:']/following-sibling::table");
    },
    get modifyFlooringSelectionPanel() {
        return $("#pnlModifyFlooringSelections");
    },
    get flooringExtrasPanel() {
        return $("#pnlFlooringExtras");
    },
    get roomStandardsPanel() {
        return $("#pnlRoomStandards");
    },
    get adjustmentListPanel() {
        return $("#pnlAdjustmentsList");
    },
    get addlItemsPanel() {
        return $("#pnlAdditionalItemsList");
    },
    get selectFromProductListButton() {
        return $("//button[@id='product-list-button']");
    },
    get productSearchModal() {
        return $('//div[@class="modal-body"]');
    },
    get goButton() {
        return $("//a[@id='quick-search-button']");
    },
    get productInProductSearchModal() {
        return $('//span[@class="select-product-link"]');
    },
    get applyBtn() {
        return $("#buttonApplySearch");
    },
    get selectedProductLabel() {
        return $("#lblProduct");
    },
    get copyButton() {
        return $("#cmdCopyCwDesign");
    },
    get copyDesignScenario() {
        return $("//h4[text()='Copy Counter & Wall Scenario']");
    },
    get NewBtn3() {
        return $("//button[contains(text(),'New')]");
    },
    get createNewScenario() {
        return $("//h4[text()= 'Create New Scenario']");
    },
    get viewLatestQuoteBtn() {
        return $("//input[@id='_ctl0_body_viewLatestQuote']");
    },
    get viewLatestQuoteBtnInLO() {
        return $("//input[@id='_ctl0__ctl0_body_body_viewLatestQuote']");
    },
    get viewQuoteHistoryCW() {
        return $("#_ctl0_body_ctlCounterWallQuoteInfo_btnViewQuoteHistory");
    },
    get viewQuoteHistoryFl() {
        return $("#_ctl0_body_ctlFlooringQuoteInfo_btnViewQuoteHistory");
    },
    get viewQuoteHistoryLO() {
        return $("#_ctl0_body_ctlLifeOptsQuoteInfo_btnViewQuoteHistory");
    },
    get CWQuoteHistory() {
        return $("//span[text()='Counter & Wall Quote History']");
    },
    get flooringQuoteHistory() {
        return $("//span[text()='Flooring Quote History']");
    },
    get LOQuoteHistory() {
        return $("//span[text()='Lifestyle Options Quote History']");
    },
    get areaTypeDD() {
        return $("//select[@id='areaTypeFilter']");
    },
    get searchGoBtn() {
        return $("//select[@id='areaTypeFilter']/following-sibling::span");
    },
    get standardArea() {
        return $("//span[text()= 'Gourmet Kitchen Backsplash']");
    },
    get changeLayoutBtn() {
        return $("//button[text()='Change Layout']");
    },
    get changeLayoutModal() {
        return $("//h4[text()='Change Layout']");
    },
    get selectGroutBtn() {
        return $("//button[text()='Select Grout']");
    },
    get selectGroutModal() {
        return $("//h4[text()='Select Grout']");
    },
    get optionalDesignFeatureBtn() {
        return $("//button[@id='buttonOptionalTakeoffs']");
    },
    get optionalDesignFeaturesModal() {
        return $("//h4[text()='Features']");
    },
    get specialityItemsBtn() {
        return $("//button[@id='buttonAdditionalItems']");
    },
    get specialityItemsModal() {
        return $("//h4[text()='Specialty Items']");
    },
    get extrasBtn() {
        return $("//button[@id='buttonOptionalExtras']");
    },
    get extrasModal() {
        return $("//h4[text()='Extras']");
    },
    get adjustmentsBtn() {
        return $("//button[@id='buttonAdjustments']");
    },
    get adjustmentsModal() {
        return $("//h4[text()='Adjustments']");
    },
    get requiredDesignFeaturesSearch() {
        return $("//button[@class='btn btn-info btn-sm cw_detail_search']");
    },
    get searchProductsModal() {
        return $("//h4[text()='Search Products']");
    },
    get communitiesCM() {
        return $("//a[@href='/communitymanagement/community/list.aspx']");
    },
    get communitySetupPanel() {
        return $("//h4[text()='Community Information:']");
    },
    get addNewContact() {
        return $("//a[text()='Add New Contact']");
    },
    get newContactRow() {
        return $("//select[@id='_ctl0_body_grdContacts__ctl5_cboContact']");
    },
    get buildersCM() {
        return $("//a[@href='/communitymanagement/builder/list.aspx']");
    },
    get addNewCutOff() {
        return $("//a[text()=' Add New Cutoff']");
    },
    get LSOCutOffPageHeading() {
        return $("//span[text()='Lifestyle Options Cutoff Date Information - ']");
    },
    get LSOOpenBtn() {
        return $("//a[@id='_ctl0_body_grdCutoffDates__ctl2_hypOpen']");
    },
    get productSetup() {
        return $("//a[text()='Product Setup']");
    },
    get standardSetup() {
        return $("//a[text()='Standards Setup']");
    },
    get addProductBtn() {
        return $("//button[text()='Add Product']");
    },
    get FlooringProdCatgry() {
        return $("#flooring_products");
    },
    get CWProdCatgry() {
        return $("#cw_products");
    },
    get standardEdgeTypesCategory() {
        return $("#edge_types");
    },
    get floorPlansCM() {
        return $('//a[@href="/dm__floorplan_list.aspx"]');
    },
    get copyFloorplanBtn() {
        return $('#_ctl0_body_hypCopy');
    },
    get editFloorplanBtnTxt() {
        return (`//td[normalize-space()='xx']/parent::tr//a[contains(@href,"dm__floorplan")]`);
    },
    get deleteFloorplanBtn() {
        return $(`//td[normalize-space()='Copy of Copy of Eastwood']/parent::tr//a[normalize-space()='Delete']`);
    },
    get deleteFloorplanBtnStr() {
        return (`//td[normalize-space()='xx']/parent::tr//td/a[2]`); /// //td[normalize-space()='151 Copy of Eastwood']/parent::tr//td/a[2]
    },
    get deleteAncBtnInYellowDiv() {
        return $(`tr[class='yellow-highlight'] a[class='btn btn-xs btn-danger']`);
    },
    get CWStructureLinkTxt() {
        return (`(//td[normalize-space()='xx']/parent::tr//button)[1]`);  //281 Copy of Eastwood
    },
    get body_lnkCopyBtn() {
        return $(`#_ctl0_body_lnkCopy`);
    },
    get txtFloorPlanNumber() {
        return $(`#_ctl0_body_txtPlanNumber`);
    },
    get txtFloorPlanName() {
        return $(`#_ctl0_body_txtPlanName`);
    },
    get txtBaseHomePrice() {
        return $(`#_ctl0_body_txtBaseHomePrice`);
    },
    get CW_structureBtnTxt() {
        return (`//td[normalize-space()='Copy of Copy of Eastwood']/parent::tr//button[1]`);
    },
    get cboFloorPlan() {
        return $('#_ctl0_body_cboFloorPlan');
    },
    get chkIncludeCW() {
        return $('#_ctl0_body_chkIncludeCW');
    },
    get flooringGroupLinkCM() {
        return $('//a[@href="/dm__group_editor.aspx?Is_Proposal=0"]');
    },
    get lifestyleOptionsCM() {
        return $('//a[@href="/dm__option_list.aspx"]');
    },
    get lifestyleOptionsByr() {
        return $('#hypOptionList');
    },
    get lifestyleOptionQuoteMsg() {
        return $("#_ctl0__ctl0_body_body_pnlHasNewLifestyleOptions");
    },
    get viewOptionsBtn() {
        return $('//input[@value="View Options"]');
    },
    get homesiteSetup() {
        return $('//a[@href="/dm__lot_list.aspx"]');
    },
    get copyUtilityCM() {
        return $('//a[@href="/CommunityManagement/Community/Copy.aspx"]');
    },
    get flooringExtraRules() {
        return $('//a[@href="/FlooringExtrasRulesList.aspx"]');
    },
    get extraRulesSubFloorOpenBtn() {
        return $('#_ctl0_body_grdRules__ctl3_lnkOpen');
    },
    get extraRulesSubFloorOpen2Btn() {
        return $('#_ctl0_body_grdRules__ctl4_lnkOpen');
    },
    get extraRulesSubFloorOpen3Btn() {
        return $('#_ctl0_body_grdRules__ctl5_lnkOpen');
    },
    get extraRulesSubFloorTableRows() { /// count no of rows using OPEN button count
        return $$("(//a[@class='btn btn-info btn-xs'][normalize-space()='Open'])");
    },

    /// get the css selector part only--- NOT WEB element
    get subFloorRulePriceColm() {
        return (`tbody tr:nth-child(xx) td:nth-child(3)`);   /// tr:nth-child(3) to tr:nth-child(20)
    },
    get subFloorRuleNameTxt() {
        return $('#txtName');
    },
    get ddlUnitOfMeasure() {
        return $('#ddlUnitOfMeasure');
    },
    get subFloorIsActive() {
        return $('#rblActive_0');
    },   /// checked
    get subFloorIsRequired() {
        return $('#rblSelectOnDesign_0');
    },
    get ddlUnitOfMeasure() {
        return $("select[name='_ctl0:body:ddlUnitOfMeasure']");
    },
    /// checked
    get txtLaborCost() {
        return $('#txtLaborCost');
    },
    get txtTaxCost() {
        return $('#txtTaxCost');
    },
    get totalRuleCost() {
        return $('#totalRuleCost');
    },
    get txtPriceFactorPercentage() {
        return $('#txtPriceFactorPercentage');
    },
    get lblTotalCost() {
        return $('#lblTotalCost');
    },
    get totalActualRuleCost() {
        return $('#totalActualRuleCost');
    },
    get txtAllowanceImpactCost() {
        return $('#txtAllowanceImpactCost');
    },
    get txtNSISellPrice() {
        return $('#txtNSISellPrice');
    },
    get plan_lblAreas() {
        return $('#lblAreas');
    },
    get txtMaterialCost() {
        return $('#txtMaterialCost');
    },
    get changeplansTakeoffsModal() {
        return $("//h4[text()='Change Plans and Takeoffs']");
    },
    get changeplansTakeoffsBtn() {
        return $("//input[@id='btnChangeAreaButton']");
    },
    get uploadNewLink() {
        return $("//a[text()='Upload New']");
    },
    get uploadNewFPText() {
        return $("//strong[text()=' Upload New Floor Plan Image']");
    },
    get updateDiagramLink() {
        return $("//a[@id='_ctl0_body_repTracerDiagrams__ctl1_lnkUpdateDiagram']");
    },
    get importDiagrams() {
        return $("//a[text()='Import Diagrams']");
    },
    get createDiagramLink() {
        return $("//a[text()='Create Diagram']");
    },
    get copyBtn3() {
        return $("//a[text()=' Copy']");
    },
    get roomsLink() {
        return $("//a[contains(text(), 'Rooms')]");
    },
    get addNewRoomBtn() {
        return $("//a[text()=' Add New Room']");
    },
    get roomsTr() {
        return $$('//table[@class="table"]//tr');
    },
    get flooringDDCM() {
        return $("//a[@class='btn btn-orange btn-default btn-xs dropdown-toggle']");
    },
    get takeOffOption() {
        return $("//a[text()='Take-Off']");
    },
    get allowanceComaparisonBtn() {
        return $("//button[text()='Allowance Comparison']");
    },
    get allowanceComparisonModal() {
        return $("//h4[text()='Allowance Comparison']");
    },
    get allowanceTotalLbl1() {
        return $("(//td[@class='total'][normalize-space()='Total'])[1]");
    },

    get editRuleBtn() {
        return $('//button[@title="Edit Rules"]');
    },
    get editRulesMoadl() {
        return $("//h4[text()='Edit Takeoff Extras Rules']");
    },
    get addTakeOffBtn2() {
        return $('//a[text()=" Add Takeoff"]');
    },
    get takeOffTable() {
        return $$('//tr[@class="takeoffRow"]');
    },
    get alterntRmconfigBtn() {
        return $("//a[text()='Alternate Room Configurations']");
    },
    get controlOption() {
        return $("//a[text()='Control']");
    },
    get windowTreatementsDD() {
        return $("//button[text()='Window Treatments ']");
    },
    get importTemplateOption() {
        return $("//a[text()='Import Template']");
    },
    get importWindowTreatementTemplateModal() {
        return $("//h4[text()='Import Window Treatment Template']");
    },
    get CWDD() {
        return $("//button[text()='Counter & Wall ']");
    },
    get structureOption() {
        return $("//a[text()='Structure']");
    },
    get expandAllRooms() {
        return $("//span[@id='showHideRooms']");
    },
    get copyCWArea() {
        return $('//button[@class="btn btn-xs btn-default"]');
    },
    get copyAreaModal() {
        return $("//h4[text()='Select A Room To Copy To']");
    },
    get roomExpandIcon() {
        return $("//span[@class='glyphicon glyphicon-chevron-down']");
    },
    get roomCollapseIcon() {
        return $('//span[@class="glyphicon glyphicon-chevron-right"]');
    },
    get collapseRoomBtn() {
        return $("//span[text()='Collapse All Rooms']");
    },
    get addNewRoomModal() {
        return $("//h4[text()='Select A Room Name']");
    },
    get addNewRoomBtnCW() {
        return $("//a[contains(text(),  'Add New Room')]");
    },
    get detailsOption() {
        return $("//a[contains(text(),'Details')]");
    },
    get applyProductsBtn() {
        return $("//button[text()='Apply Products']");
    },
    get modalApplyBtn() {
        return $("//button[text()='Apply']");
    },
    get roomCollapseIcon2() {
        return $("//div[@class='col-md-6 pull-left']//div[2]//div[1]//div[1]//span[1]//span[1]");
    },
    get lsoEXportTable() {
        return $('//td[@style="vertical-align:top;"]');
    },
    get closeXBtn() {
        return $("//span[text()='×']");
    },
    get greenXBtn() {
        return $(`button[aria-hidden='true']`);
    },
    get historyBtn() {
        return $("//a[text()=' History']");
    },
    get goBackbutton() {
        return $("(//a[normalize-space()='Back'])[1]");
    },
    get historyModal() {
        return $('//table[@class="table dataTable no-footer"]');
    },
    get validateFWasteFactorTable() {
        return $("//*[@id='collapse_fl_install_waste']/div/table/tbody");
    },
    get validateCWWasteFactorTable() {
        return $("//*[@id='collapse_cw_install_waste']/div/table/tbody");
    },
    get gladesViewbtn() {
        return $("//*[@id='searchResults']/div[2]/table[1]/tbody/tr[2]/td[2]/a");
    },
    get takeOffModalCloseBtn() {
        return $("(//button[@data-bind='click: $root.closeApplyDialog'][normalize-space()='Close'])[1]");
    },
    get closeModalBtn() {
        return $("//button[@id='btnCloseHistoryDlg']");
    },
    get closeNewModalBtn() {
        return $("//div[@id='newEdgeModal']//a[normalize-space()='Close']");
    },
    get closeBtn() {
        return $("//button[normalize-space()='Close']");
    },
    get closeSecBtn() {
        return $("(//button[normalize-space()='Close'])[2]");
    },
    get ancBtn() {
        return $("//a[@type='button']");
    },
    get cCloseBtn() {
        return $("//button[@class='btn btn-default']");
    },
    get allowCloseBtn() {
        return $("//button[@data-bind='click: $root.closeDialog']");
    },
    get extrasModalCloseBtn() {
        return $("//div[@id='modalOptionalExtras']//a[normalize-space()='Close']");
    },
    get adjModalCloseBtn() {
        return $("//a[@class='btn btn-default pull-left cw_modal_adjustment_close']");
    },
    get prodSearchModalCloseBtn() {
        return $("(//a[@class='btn btn-default pull-left'][normalize-space()='Close'])[1]");
    },
    get closeEditModalBtn() {
        return $("//div[@id='editEdgeModal']//a[normalize-space()='Close']")
    },
    get closeEditSubsModalBtn() {
        return $("//div[@id='editSubscribersModal']//a[normalize-space()='Close']");
    },
    get closeNewLogoBtn() {
        return $("//div[@id='newLogoModal']//a[normalize-space()='Close']");
    },
    get closeEditLogoBtn() {
        return $("//div[@data-bind='foreach: logoarray']//a[normalize-space()='Close']");
    },
    get closeEditBuildersBtn() {
        return $("//div[@id='editBuildersModal']//a[normalize-space()='Close']");
    },
    get disableEdgeTypeBtn() {
        return $("(//a[@title='Disable'][normalize-space()='Disable'])[1]");
    },
    get confirmAlert() {
        return $("//div[@class='jconfirm-buttons']");
    },
    get disableEdgeTypeNoBtn() {
        return $("//button[normalize-space()='No']");
    },
    get closeNewAreaModalLink() {
        return $("//div/a[normalize-space()='Close'][1]");
    },
    get closeEditAreaModalLink() {
        return $("//div[@id='editModal']//a[normalize-space()='Close']");
    },
    get closeDisableAreaModalLink() {
        return $("//*[@id='disableModal']//div[3]/a[1]");
    },
    get cancelModalBtn() {
        return $("(//a[normalize-space()='Cancel'])[1]");
    },
    get closeNewPattrenModalBtn() {
        return $("//div[@id='newPatternModal']//a[normalize-space()='Close']");
    },
    get closeNewTakeOffModalBtn() {
        return $("//div[@id='newTakeOffModal']//a[@class='btn'][normalize-space()='Close']");
    },
    get closeAddNewTakeOffModalBtn() {
        return $("//div[@id='newTakeOffModal']//a[normalize-space()='Close']");
    },
    get closeEditPattrenModalBtn() {
        return $("//div[@data-bind='foreach: patternarray']//a[normalize-space()='Close']");
    },
    get closefeaturesModalBtn() {
        return $("//div[@id='modalOptionalTakeoffs']//a[@data-dismiss='modal'][normalize-space()='Close']");
    },
    get closeCommonModalBtn() {
        return $("//a[normalize-space()='Close']");
    },
    get closePlansTakeOffsModalBtn() {
        return $("//button[@id='btnCloseAreaButton']");
    },
    get closeCopyPattrenModalBtn() {
        return $("//*[@id='copyPatternModal']/div/div/div[3]/a[1]");
    },
    get closeEditTakeoffExtraRuleModalBtn() {
        return $("//button[@data-bind='click: $root.closeRulesDialog']");
    },
    get expandAllPattrenAvailBtn() {
        return $("//a[@id='expandAll']");
    },
    get expandAllPattrenImages() {
        return $("//tr[contains(@id, 'expanded')]//img[@class='img-responsive']");
    },
    get collapseAllPattrenAvailBtn() {
        return $("//a[@id='collapseAll']");
    },
    get embedPlayerLocator() {
        return $("embed[type='application/pdf']");
    },
    get PDFiFrame() {
        return $('#iframeViewPDF')
    },
    get PDFiFrameHeading() {
        return $('h1')
    },
    get PDFEmbedPlayer() {
        return $('body > embed')
    },
    get searchingloading() {
        return $(`.search-loading`)
    },
    get loadingData() {
        return $(`#LoadingData`)
    },
    get loadingDataCnt() {
        return $$(`#LoadingData`)
    },
    get loadingProducts() {
        return $(`//span[contains(@data-bind,'Loading()')]`)
    },
    get autoVendorNameTxt() {
        return $('#autoVendorName')
    },
    get productCatDd() {
        return $("(//select[contains(@data-bind,'disable: ProductCategoryID.Disabled,')])[1]")
    },
    get productVendorTxt() {
        return $('//input[contains(@data-bind,"value: Vendor")]')
    },
    get productLengthTxt() {
        return $('//input[contains(@data-bind,"value: ProductLength")]')
    },
    get productWidthTxt() {
        return $('//input[contains(@data-bind,"value: ProductWidth")]')
    },
    get productLineTxt() {
        return $('//input[contains(@data-bind,"value: ProductLine")]')
    },
    get ILG_ProdNumberTxt() {
        return $('//input[contains(@data-bind,"value: ILGProductNumber")]')
    },
    get productStyleNumberTxt() {
        return $('//input[contains(@data-bind,"value: StyleNumber")]')
    },
    get productStyleNameTxt() {
        return $('//input[contains(@data-bind,"value: StyleName")]')
    },
    get privateLabelStyleNameTxt() {
        return $('//input[contains(@data-bind,"value: PrivateLabelStyleName")]')
    },
    get productMaterialTypeTxt() {
        return $('//input[contains(@data-bind,"value: MaterialType")]')
    },
    get productStyleTypeTxt() {
        return $('//input[contains(@data-bind,"value: StyleType")]')
    },
    get Flooring_SuitabilityChkbx() {
        return $(`//td[@data-bind="css: { 'imported-product': IsFlooringProductImported }"]/following-sibling::td/input`)  // click
    },
    get IsFlooringSuitedClassDd() {
        return $(`//select[@class='form-control form-control-inline product-type-unsuited-confirm IsFlooringSuitedClass ko-jq-error']`)
    },
    get Flooring_ProductTypeChkbx() {  /// select the first from the list
        return $(`div[data-bind='visible: IsFlooringSuitable()'] option:nth-child(1)`)
    },
    get CW_SuitabilityChkbx() {
        return $(`//td[contains(@data-bind,"css: { 'imported-product': IsCounterAndWallProductImported }")]/following-sibling::td//input`) /// click
    },
    get CW_ProductTypeDd() {  /// select the first from the list
        return $(`//select[@class='form-control form-control-inline product-type-unsuited-confirm IsCounterAndWallSuitedClass']`)
    },
    get productColorNameTxt() {
        return $('//input[contains(@data-bind,"value: ColorName")]')
    },
    get productColorNumberTxt() {
        return $('//input[contains(@data-bind,"value: ColorNumber")]')
    },
    get ProductPatternNameTxt() {
        return $('//input[contains(@data-bind,"value: ProductPatternName")]')
    },
    get ProductMaterialCostTxt() {
        return $('(//input[contains(@data-bind,"value: ProductMaterialCost")])[3]')
    },
    get FreightCostTxt() {
        return $('(//input[contains(@data-bind,"value: Freight")])[3]')
    },
    get MiscMaterialCostTxt() {
        return $('(//input[contains(@data-bind,"value: MiscMaterialCost")])[6]')
    },
    get miscMaterialCostInput() {
        return $("//tbody/tr[2]/td[4]/div[2]/input[1]")
    },

    // save button #koSave

    // get productLineKeyTxt() {
    //     return $(`(//input[@data-bind="value: ProductLine, valueUpdate: 'afterkeydown', disable: ProductLine.Disabled"])[1]`)
    // },
    get confirmAlert() {
        return $('.jconfirm-box.jconfirm-hilight-shake.jconfirm-type-default.jconfirm-type-animated')
    },
    get confirmAlertNo() {
        return $("(//button[normalize-space()='No'])[1]")
    },
    get confirmAlertYes() {
        return $("(//button[normalize-space()='Yes'])[1]")
    },
    get ILGProductNumberTxt() {
        return $('//input[contains(@data-bind,"value: ILGProductNumber")]')
    },
    get cboFlooringCategories() {
        return $('#cboFlooringCategories')
    },
    get cboCWCategories() {
        return $('#cboCWCategories')
    },
    get flooringVendorDd() {
        return $("//strong[normalize-space()='Vendor']/following-sibling::select")
    },
    get flooringVendorOptionDd() {
        return $("(//strong[normalize-space()='Vendor']/following-sibling::select/option[not(normalize-space()='NO PRODUCT')][not(normalize-space()='All Vendors')])[1]")
    },
    get showNoItemsFoundLbl() {
        return $(`//div[@data-bind='visible: ShowNoItemsFound']`)
    },
    get tan_teakPrdRd() {
        return ("(//table[@id='search-results-table']//span[contains(text(),'xx')])[1]/preceding-sibling::input")
        //return ("//span[contains(text(),'xx')]/preceding-sibling::input")
    },
    get tan_teakPrdLbl() {
        return $("(//table[@id='search-results-table']//span[contains(text(),'tan_teak')])[1]")
    },
    get NSI_SellPriceTxt() {
        return $("//div[@class='added-product dirty-product']//input[@title='The NSI Sell Price should include any appropriate margin']")
    },
    get SellPriceTxt() {
        return $(`(//input[contains(@data-bind,"}, css: { 'ko-jq-error': InvalidPricePoint() }")])[2]`)
    },
    get NSI_SellPrice5() {
        return $("(//input[@title='The NSI Sell Price should include any appropriate margin'])[5]")
    },
    get NSI_SellPriceTxtCount() {
        return $$("(//input[@title='The NSI Sell Price should include any appropriate margin'])")
    },
    get NSI_SellPriceElPart() {
        return ("(//input[@title='The NSI Sell Price should include any appropriate margin'])[xx]")
    },
    get SellPrice5() {
        return $(`(//input[contains(@data-bind,"}, css: { 'ko-jq-error': InvalidPricePoint() }")])[5]`)
    },
    get SellPriceTxtCount() {
        return $$(`(//input[contains(@data-bind,"}, css: { 'ko-jq-error': InvalidPricePoint() }")])`)
    },
    get SellPriceElPart() {
        return (`(//input[contains(@data-bind,"}, css: { 'ko-jq-error': InvalidPricePoint() }")])[xx]`)
    },
    get productsfirstRd() {
        return $(`(//input[@name='optSearchRadio'])[1]`)
    },
    get productNamefirstSpn() {
        return $(`//span[@data-bind='visible: (Available || SPOverride), text: ProductName']`)
    },
    get tileGeomEditBtnRd() {
        return $(`(//a[@title='Edit'])[14]`)
    },
    get tileMeshEditBtn() {
        return $(`//div[@id='2-ILG-1040-10859-560844']//a[@title='Edit']`)
    },
    get allColoursfirstChk() {
        return $(`(//div[contains(@class,'added-product')]//div[@class='col-md-4']//input[@type='checkbox'])[1]`)
    },
    get prodColorsfirstRd() {
        return $(`(//div[contains(@class,'added-product')]//div[@class='col-md-4']//input[(@type='radio')])[1]`)
    },
    get CWfirstColoursRd() {
        return $(`(//input[@class='radioWarning'])[1]`)
    },
    get firstColoursrd() {
        return $(`(//input[@type='radio'])[34]`)
    },
    get productdColorRd() {
        return $(`(//input[contains(@class,'radioWarning')])[1]`)
    },
    get CW_productColorRd() {
        return $(`(//div[@class='added-product']//input[contains(@class,'radioWarning')])[1]`)
    },
    get saveStandardsBtn() {
        return $(`#btn-save-standards`)
    },
    get searchLoading() {
        return $(`.search-loading`)
    },
    get cw_tab() {
        return $(`#cw_tab`)
    },
    get chkShowNoProductsChosen_CW() {
        return $(`//div[@id='cw_products']//label[@class='toggle-checkbox']//input[@type='checkbox']`)
    },
    get chkShowNoProductsChosen_flr() {
        return $(`//div[@id='flooring_products']//label[@class='toggle-checkbox']//input[@type='checkbox']`)
    },
    get noProductsChosenLbl() {
        return $(`//span[contains(text(),'No products chosen.')][not(contains(@style,'display: none'))]`)
    },
    get CW_noProductsChosenLbl() {
        return $(`//div[@id='cw_products']//span[contains(text(),'No products chosen.')][not(contains(@style,'display: none'))]`)
    },
    get editProductsFlrTakeOffBtn() {
        return $(`(//a[@title='Edit Products'])[2]`)
    },
    get CW_edit1Btn() {
        return $(`(//div[@id='cw_products']//a[@title='Edit'])[1]`)
    },
    get CW_editLastBtn() {
        return $(`(//div[@id='cw_products']//a[@title='Edit'])[last()-1]`)
    },
    get CW_venderSpn() {
        return $(`(//div[@id='cw_products']//span[contains(text(),'Vendor:')])[1]/following-sibling::span`)
    },
    get tileRecTan_TeakChk() {
        return $(`(//table[@class='applyproductstable']//span[contains(normalize-space(),'tan_teak')])/preceding-sibling::input`)
    },
    get tileRecTakeOffTypeChkLoc() {
        return (`(//span[@data-bind="text: Name, css: { 'standard-bold': Selected() == true, 'modal-disabled-text' : IsDisabled() == true}"][contains(normalize-space(),'Zone')])[xx]/parent::td/preceding-sibling::td/input`)
    },
    get tileRecTakeOffTypeZoneChkCount() {
        return $$(`(//span[@data-bind="text: Name, css: { 'standard-bold': Selected() == true, 'modal-disabled-text' : IsDisabled() == true}"][contains(normalize-space(),'Zone')])/parent::td/preceding-sibling::td/input`)
    },
    get tileRecTakeOffTypeZoneChk() {
        return $(`(//span[@data-bind="text: Name, css: { 'standard-bold': Selected() == true, 'modal-disabled-text' : IsDisabled() == true}"][contains(normalize-space(),'Zone 01')])[1]/parent::td/preceding-sibling::td/input`)
    },
    get buyerActiv() {
        return $(`(//td[contains(text(),'Active')])[25]`)
    },
    get overrideExistingChk() {
        return $(`//div[@class='pull-right']/child::input`)
    },
    get productNameLbl() {
        return $(`(//span[contains(normalize-space(),'tan_teak')])[1]`)
    },
    get commTitleSmall() {
        return $(`//span[@id='_ctl0_body_lblHeading']//small`)
    },
    get ILG_PrdNoDivLoc() {
        return$(`(//div[contains(@id,'xx')])[1]`)  ////  `(//div[contains(@id,'ILG-1122-3344-55890')])[1]`
    },
    get StdProductsEditBtn() {
        return $(`((//div[@data-bind='foreach: { data: StdProducts }'])[1]//a[@title='Edit'])[1]`)
    },
    get vendorProductSpn() {
        return $(`(//span[contains(text(),'Vendor:')])[1]/following-sibling::span`)
    },
    get vendorProductLoc() {
        return (`(//span[@data-bind='text: VendorName'][normalize-space()='xx'])[1]`)  // xx to be replaced
    },
    get notReadyforBuyersRadioButton2() {
        return $(`#_ctl0_body_ReadyforBuyersRadioButton2`)
    },
    get readyforBuyersRadioButton1() {
        return $(`#_ctl0_body_ReadyforBuyersRadioButton1`)
    },
    get cboBuilder() {
        return $(`#cboBuilder`)
    },
    get reversePlanChkBox() {
        return $(`(//input[@type='checkbox'])[1]`)
    },
    get designSceAmtTxt() {
        return $(`(//input[@type='checkbox'])[1]`)
    },
    get copyCWAreaBtn() {
        return $("(//button[@title='Copy Counter & Wall Area'])[1]")
    },
    get unSavedChanges() {
        return $("div[class='unsavedChanges'] div strong")
    },
    get viewDetailsBtn() {
        return $(`(//a[normalize-space()='View Details'])[1]`)
    },
    get saveButton() {
        return $(`//button[normalize-space()='Save']`)
    },
    get cmdSave() {
        return $("#cmdSave")
    },
    get cmdSaveBtn() {
        return $("#_ctl0_body_cmdSave")
    },
    get btnBG_chevron() {
        return $("#btnBG_chevron")
    },
    get btnBG_basketweavemosaic() {
        return $("#btnBG_basketweavemosaic")
    },
    get dmBGPatternBtn() {
        return $("#dmBGPatternBtn")
    },
    get cboSuitability() {
        return $("#_ctl0_body_cboSuitability")
    },
    get cboViewsdd() {
        return $("#_ctl0_body_cboViews")
    },
    get installMethodOpenBtnStr() {
        return ("(//td[normalize-space()='xx']/parent::tr//td/a)[1]")
    },
    get installMethodDeleteBtnStr() {
        return ("(//td[normalize-space()='xx']/parent::tr//td/a)[2]")
    },
    get installMethodGridTxtStr() {
        return ("(//td[normalize-space()='xx']/parent::tr//td)[12]")
    },
    get cboProductCategory() {
        return $("#cboProductCategory")
    },
    get stdProductNameLbl() {
        return $("(//span[@class='EditorLabel'][normalize-space()='Product:'])[last()]/..//span[2]")
    },
    get roomValuesComputedLbl() {
        return $("h3[class='roomComputed value-content-area pull-right'] span[data-bind='text: roomValuesComputed']")
    },
    get hypCWScenarioList() {
        return $("#hypCWScenarioList")
    },
    get uRedmsg() {
        return $("#umsg")
    },
    get redUserMessage() {
        return $("#_ctl0_body_userMessage")
    },

    get dc_buyerEditorLnk() {
        return $("#_ctl0_body_lnk_dc__buyer_editor")
    },
    get floorPlansLink() {
        return $("//a[normalize-space()='Floor Plans']")
    },
    get vendorNameStr() {
        return ("//span[text()='xx']");
    },
    get formPost1() {
        return $("(//form[@method='post'])[1]")
    },
    get hypFlooringSelections() {
        return $("#hypFlooringSelections")
    },
    get hypCWSelections() {
        return $("#hypCWSelections")
    },
    get fpImgSrc() {
        return $("(//img[@class='output-image'][contains(@src,'data:image/png;base64')])[1]")
    },
    get fpImgSrcArr() {
        return $$("//img[@class='output-image'][contains(@src,'data:image/png;base64')]")
    },
    get alertSuccessDiv() {
        return $(".alert.alert-success");
    }

    //  , get cw_tab() {
    //     return $("asdas")
    // },

}
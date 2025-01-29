export default {

    get NewCommBtn() {
        return $("(//span[@class='glyphicon glyphicon-plus'])[1]");
    },
    get comNewBtn() {
        return $("//a[@id='_ctl0_body_hypNew']");
    },
    get floorPlanNoTxtBx() {
        return $("//input[@id='_ctl0_body_txtPlanNumber']");
    },
    get floorPlanNameTxtBx() {
        return $("//input[@id='_ctl0_body_txtPlanName']");
    },
    get floorPlanSqrFootTxtBx() {
        return $("//input[@id='_ctl0_body_txtSquareFootage']");
    },
    get floorPlanBasePrceTxtBx() {
        return $("//input[@id='_ctl0_body_txtBaseHomePrice']");
    },
    get builderNameDD() {
        return $("//select[@id='cboBuilder']");
    },
    get commNameTxtbox() {
        return $("//input[@id='txtCommunityName']");
    },
    get commIdTxtbox() {
        return $("//input[@id='txtCommunityID']");
    },
    get commStatusChkbox() {
        return $("//input[@name='_ctl0:body:chkIncludeInOpenList']");
    },
    get commCitytxbox() {
        return $("#txtCommunityCity");
    },

    get warningMissingBuilderReferenceNumber() {
        return $("#divWarningMissingBuilderReferenceNumber");
    },

    get BuilderReferenceNumberTxtBox() {
        return $("#txtBuilderReferenceNumber");
    },

    get commSaveBtn() {
        return $("//button[@title='Save']");
    },
    get saveBtn() {
        return $("(//button[normalize-space()='Save'])[1]");
    },
    get aSaveBtn() {
        return $("(//*[normalize-space()='Save'])[1]");
    },
    get cmdSaveBtn() {
        return $("#cmdSave");
    },
    get cmdSaveAnc() {
        return $("#_ctl0_body_cmdSave");
    },
    get gpSetupDescTxtbx() {
        return $("#_ctl0_body_txtCommunityGroupLabel");
    },
    get commContenth2() {
        return $("//div[@id='content']//h2");
    },
    get commContenth2span() {
        return $("span[id='_ctl0_body_lblHeading'] small");
    },
    get h2smallspan() {
        return ("//small[normalize-space()='xx']");
    },
    get WHCEfficiencyRdBtn() {
        return $("//input[@id='_ctl0_body_WHCEfficiencyRadioButton1']");  // WHCEfficiencyRadioButton yes option
    },
    get commReadyRdBtn() {
        return $("#_ctl0_body_ReadyforBuyersRadioButton1");
    },
    get CWSuppressionDiv() {
        return $("#_ctl0_body_divWarningCommunityCWSuppression");
    },
    get CWSuppressionDeactivateBtn() {
        return $("//button[@id='_ctl0_body_btnCWSuppressionDeactivate']");
    },
    get CWSuppressionActivateBtn() {
        return $("//button[@id='_ctl0_body_btnCWSuppressionActivate']");
    },
    get AddNewCutoffBtn() {
        return $("(//a[normalize-space()='Add New Cutoff'])[1]");
    },
    get CutoffDesctxtBox() {
        return $("//input[@id='_ctl0_body_txtCutoffDateDescription']");
    },
    get CutoffDispOrdertxtBox() {
        return $("//input[@id='_ctl0_body_txtDisplayOrder']");
    },
    get AppliancesChkbox() {
        return $("//span[normalize-space()='Appliances']/preceding::input[@type='checkbox']");
    },
    get CWSelectDD() {
        return $("//select[@id='_ctl0_body_serviceOfferingList__ctl1_ddlServiceOfferingIsRequired']");
    },
    get lifestyleSelectDD() {
        return $("//select[@id='_ctl0_body_serviceOfferingList__ctl3_ddlServiceOfferingIsRequired']");
    },
    get tabcommunitysetup() {
        return $("//a[@id='tabcommunitysetup']");
    },
    // get selectedDDAdjReason() {
    //     return $("select[id='_ctl0_body_ddlAdjReason'] option[selected='selected']")
    // },
    //span[normalize-space()='Appliances']/preceding::input[@type="checkbox"]
    get LoadingGif() { return $("div[class='modal-header'] h3"); },

    get ProcessingLoader() {
        return $("(//td//div[@data-bind='visible: IsExpanded()']//div[1])[1]");
    },
    get greenDismissX() {
        return $("button[data-notify='dismiss']");
    },
    get greeSuccessMsgAlert() {
        return $("//span[@data-notify='message']");
    },
    get commServiceOfferTab() {
        return $("//a[@id='tabserviceofferings']");
    },
    //////////
    get contactSetupTab() {
        return $("#tabcontactsetup");
    },
    get contactSetupDDd() {
        return $("#_ctl0_body_grdContacts__ctl2_cboContact"); /// Katherine Hill
    },
    get addNewContactLink() {
        return $("#_ctl0_body_btnAddNewContact");
    },
    get contactJobtitleDd() {
        return $("#_ctl0_body_grdContacts__ctl3_cboJobTitle"); /// Project Manager
    },
    get contactSetupPMDd() {
        return $("#_ctl0_body_grdContacts__ctl3_cboContact"); /// Andrea Urch
    },

    //////////


    get searchPhraseTxt() {
        return $("//input[@id='txtSearchPhrase']");
    },
    get searchGoBtn() {
        return $("//a[@id='cmdSearch']");
    },
    get openCommBtn() {
        return $("(//a[normalize-space()='Open'])[1]");
    },
    get communitiesCM() {
        return $("//a[@href='/communitymanagement/community/list.aspx']");
    },
    get addProductBtn() {
        return $("//button[@id='btn-product-list']")
    },
    get modalSearchBtn() {
        return $("//a[@id='search-button']")
    },
    get standardsSetupLink() {
        return $("//a[normalize-space()='Standards Setup']")
    },
    get flooringCarpetCatDD() {
        return $("//select[@id='cboFlooringCategories']")
    },
    get searchLoading() {
        return $("//div[@class='search-loading']")
    },
    get floorProductRdBtn() {
        return $("(//input[@name='optSearchRadio'])[3]")  // select third radio btn
    },
    get prodApplyBtn() {
        return $("//button[@id='buttonApplySearch']")
    },
    get prodColorRadBtn() {
        return $("(//input[@type='radio'])[1]") // click second radio btn
    },
    get prodColorRadBtn2() {
        return $("((//table[@data-bind='visible: ShowFlooringColors'])[2]//input[@type='radio'])[1]") // click second radio btn
    },
    get NSISellPricetxtBox() {
        return $("//input[contains(@title,'The NSI Sell Price')]")
    },
    get NSISellPricetxtBox2() {
        return $("(//input[contains(@title,'The NSI Sell Price')])[2]")
    },
    get padbackoutPriceTxtBox() {
        return $("//input[@class='back-out-price form-control form-control-inline ko-jq-error']");
    },
    get sellPricetxtBox() {
        return $("//span[normalize-space()='Sell Price:']/following::input[1]")
    },
    get sellPricetxtBox2() {
        return $("(//span[normalize-space()='Sell Price:']/following::input[1])[2]")
    },

    get standardEdgeTypeWarning() {
        return $("#StandardEdgeTypeWarning")
    },

    get edgeTypeTab() {
        return $("//a[@id='edge_tab']")
    },
    get edgeTypeDefaultRd3() {
        return $("//input[@value='3']")
    },
    get edgeTypeDefaultRd2() {
        return $("//input[@value='2']")
    },
    get edgeTypePremRd4() {
        return $("//input[@value='4']")
    },
    get flooringGroupSetupLink() {
        return $("//a[normalize-space()='Flooring Group Setup']")
    },
    get flooringBtn() {
        return $("//a[@id='_ctl0_body_lvData_ctrl0_btnFlooring']") //
    },
    get flooringTakeOffLnk() {
        return $("//div[@class='btn-group-single open']//ul[@class='dropdown-menu']//a[1]")
        // return $("#_ctl0_body_lvData_ctrl0_lnkFlooringTakeOff")
        // return $("//a[@id='_ctl0_body_lvData_ctrl0_lnkFlooringTakeOff']")
    },
    get flooringTakeOffStr() {
        return ("//a[@id='_ctl0_body_lvData_ctrlxx_lnkFlooringTakeOff']")
    },
    get flooringControlLnk() {
        return $("//a[@id='_ctl0_body_lvData_ctrl0_lnkFlooringControl']")
    },
    get flooringControlChecked() {
        return $$("input[checked='true']") // check the count for checked
    },
    get flooringControlCheckedDISABLED() {
        return $$("input[checked='true'][Disabled='DISABLED']") // check the count for checked and disabled
    },

    get floorPlansLink() {
        return $("a[href='/dm__floorplan_list.aspx']")
    },
    get roomsBtn() {
        return $("//td[@id='_ctl0_body_lvData_ctrl0_tdRooms']//a[1]")
    },
    get rooms2TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl2_txtRoomName']")
    },
    get rooms3TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl3_txtRoomName']")
    },
    get rooms4TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl4_txtRoomName']")
    },
    get rooms5TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_txtRoomName']")
    },
    get rooms6TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_txtRoomName']")
    },
    get roomsSF2TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl2_txtRoomSF']")
    },
    get roomsSF3TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl3_txtRoomSF']")
    },
    get roomsSF4TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl4_txtRoomSF']")
    },
    get roomsSF5TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_txtRoomSF']")
    },
    get roomsSF6TxtBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_txtRoomSF']")
    },
    get roomsOp5ChkBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl5_chkOptional']")
    },
    get roomsOp6ChkBx() {
        return $("//input[@id='_ctl0_body_grdData__ctl6_chkOptional']")
    },
    get tilesProductsChkBx() {
        return $("(//input[@type='checkbox'])[7]")
    },
    get carpetProductsChkBx() {
        return $("(//input[@type='checkbox'])[6]")
    },
    get allroomsChkBx() {
        return $("//input[@title='All Rooms']")
    },
    get applyProductsBtn() {
        return $("//button[normalize-space()='Apply']")
    },
    get closeProductsModalBtn() {
        return $("//button[@data-bind='click: $root.closeApplyDialog'][normalize-space()='Close']")
    },
    get applyProductstoRoomsBtn() {
        return $("//button[normalize-space()='Apply Products to Rooms']")
    },
    get applyWHCtoRoomsBtn() {
        return $("//a[contains(@data-bind, 'WHC')]")
    },
    get carpetProductsWHCChkBx() {
        return $("(//input[@type='checkbox'])[5]")
    },

    /////////////

    get WHCtakeOfftxtBx() {
        return $("//input[@id='WH_Cpt12']")
    },
    get sectakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl0_Cpt12']")
    },
    get thrtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl1_Cpt12']")
    },
    get fvtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl3_Cpt12']")
    },
    get sxtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl4_Cpt12']")
    },
    get frtakeOfftxtBx() {
        return $("//input[@id='_ctl0_body_List__ctl2_Cpt12']")
    },
    get altRoomConfigBtn() {
        return $("#_ctl0_body_cmdDefSecAssoc")
    },
    get altRoomConfigtxtbx() {
        return $("#_ctl0_body_txtName");
    },
    get altRoomPageTitle() {
        return $("#_ctl0_body_lblHeading");
    },


    ///////
    get altRoomtxtbx5() {
        return $("#_ctl0_body_List__ctl5_txtRoom");
    },
    get altRoomtxtbx6() {
        return $("#_ctl0_body_List__ctl6_txtRoom");
    },
    get altRoomtxtbx7() {
        return $("#_ctl0_body_List__ctl7_txtRoom");
    },
    get altRoomDD5() {
        return $("#_ctl0_body_List__ctl5_ddlTakeoffType");
    },
    get altRoormProductBtn5() {
        return $("#editButtonID--5");
    },
    get altRoomDD6() {
        return $("#_ctl0_body_List__ctl6_ddlTakeoffType");
    },
    get altRoormProductBtn6() {
        return $("#editButtonID--6");
    },
    get altRoomDD7() {
        return $("#_ctl0_body_List__ctl7_ddlTakeoffType");
    },
    get altRoormProductBtn7() {
        return $("#editButtonID--7");
    },
    get altRoormSFtb5() {
        return $("#_ctl0_body_List__ctl5_NetSF");
    },
    get altRoormSFtb6() {
        return $("#_ctl0_body_List__ctl6_NetSF");
    },
    get altRoormSFtb7() {
        return $("#_ctl0_body_List__ctl7_NetSF");
    },
    get altRoormCpttx5() {
        return $("#_ctl0_body_List__ctl5_Cpt12");
    },
    get altRoormCpttx6() {
        return $("#_ctl0_body_List__ctl6_Cpt12");
    },
    get altRoormCpttx7() {
        return $("#_ctl0_body_List__ctl7_Cpt12");
    },
    get altRoomAssnLeftDD() {
        return $("#_ctl0_body_usercontrols_sectionAssociation_0_leftList_ddlSelector_0");
    },
    get altRoomAssnRightDD() {
        return $("#_ctl0_body_usercontrols_sectionAssociation_0_rightList_ddlSelector_0");
    },
    get altRoormPnlDiv() {
        return $("#_ctl0_body_pnlConfigurationList");
    },
    get altRoormPnltext() {
        return $("#_ctl0_body_configurationList_usercontrols_associationGroup_0_btnGroupName");
    },
    get CWDD() {
        return $("//button[text()='Counter & Wall ']");
    },
    get structureOption() {
        return $("//a[text()='Structure']");
    },
    get structureBtn() {
        return $("//button[normalize-space()='Structure']");
    },
    get expandAllRooms() {
        return $("//span[@id='showHideRooms']");
    },
    get AddCounterWallArea2Btn() {
        return $("(//a[@class='btn btn-success btn-xs'])[2]");  /// AddCounterandWallArea Btn
    },
    get roomName1Txtbx() {
        return $("(//input[@placeholder='Name'])[1]");
    },
    get roomName2Txtbx() {
        return $("(//input[@placeholder='Name'])[2]");
    },
    get roomName3Txtbx() {
        return $("(//input[@placeholder='Name'])[3]");
    },
    get roomName4Txtbx() {
        return $("(//input[@placeholder='Name'])[4]");
    },
    get roomName5Txtbx() {
        return $("(//input[@placeholder='Name'])[5]");
    },
    get roomName6Txtbx() {
        return $("(//input[@placeholder='Name'])[6]");
    },
    get CWAreaType1Dd() {
        return $("(//select[@id='dplcwareatype'])[1]");
    },
    get CWAreaType2Dd() {
        return $("(//select[@id='dplcwareatype'])[2]");
    },
    get CWAreaType3Dd() {
        return $("(//select[@id='dplcwareatype'])[3]");
    },
    get CWAreaType4Dd() {
        return $("(//select[@id='dplcwareatype'])[4]");
    },
    get CWAreaType5Dd() {
        return $("(//select[@id='dplcwareatype'])[5]");
    },
    get CWAreaType6Dd() {
        return $("(//select[@id='dplcwareatype'])[6]");
    },
    get CWAreaType7Dd() {
        return $("(//select[@id='dplcwareatype'])[7]");
    },
    get CWAreaType7Dd() {
        return $("(//select[@id='dplcwareatype'])[8]");
    },
    get roomNameDesc1Txtbx() {
        return $("(//input[@placeholder='Description'])[1]");
    },
    get roomNameDesc2Txtbx() {
        return $("(//input[@placeholder='Description'])[2]");
    },
    get roomNameDesc3Txtbx() {
        return $("(//input[@placeholder='Description'])[3]");
    },
    get roomNameDesc4Txtbx() {
        return $("(//input[@placeholder='Description'])[4]");
    },
    get roomNameDesc5Txtbx() {
        return $("(//input[@placeholder='Description'])[5]");
    },
    get roomNameDesc6Txtbx() {
        return $("(//input[@placeholder='Description'])[6]");
    },
    get altAreaType1Dd() {
        return $("(//select[@id='dplalternateareatypes'])[1]")
    },
    get altAreaType2Dd() {
        return $("(//select[@id='dplalternateareatypes'])[2]")
    },
    get altAreaType3Dd() {
        return $("(//select[@id='dplalternateareatypes'])[3]")
    },
    get altAreaType4Dd() {
        return $("(//select[@id='dplalternateareatypes'])[4]")
    },
    get altAreaType5Dd() {
        return $("(//select[@id='dplalternateareatypes'])[5]")
    },
    get altAreaType6Dd() {
        return $("(//select[@id='dplalternateareatypes'])[6]")
    },
    get CWDetailsDd() {
        return $("(//a[normalize-space()='Details'])[1]")
    },
    get whc_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[2]");
    },
    get bathroom_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[5]");
    },
    get bathroom_allownceExtraTxtbx() {
        return $("(//input[@type='text'])[6]");
    },
    get bedroom_allownceBaseTxtbx() {
        return $("(//input[@type='text'])[34]");
    },
    get bedroom_allownceExtraTxtbx() {
        return $("(//input[@type='text'])[35]");
    },

    ///homesite locators

    get homesiteUnitTxtbx() {
        return $("#unlinked-unit");
    },
    get homesiteAddTxtbx() {
        return $("#requiredAddress");
    },
    get homesiteAdd2Txtbx() {
        return $("#unlinked-address2");
    },
    get homesiteCityTxtbx() {
        return $("#unlinked-city");
    },
    get homesiteLotNoTxtbx() {
        return $("#requiredNumber1");
    },
    get homesiteLotSuffixTxtbx() {
        return $("#unlinked-suffix");
    },
    get greenMessageDiv() {
        return $("#_ctl0_body_pnlMessage");
    },

    get buyerFirstNameTxtbx() {
        return $("#_ctl0_body_txtBuyerFirstName");
    },
    get buyerLastNameTxtbx() {
        return $("#_ctl0_body_txtBuyerLastName");
    },
    get buyerAddressTxtbx() {
        return $("#_ctl0_body_txtBuyerAddress");
    },
    get buyerAddCityTxtbx() {
        return $("#_ctl0_body_txtBuyerCity");
    },
    get buyerAddStateTxtbx() {
        return $("#_ctl0_body_txtBuyerState");
    },
    get buyerAddZipTxtbx() {
        return $("#_ctl0_body_txtBuyerZip");
    },
    get buyerCommunityDd() {
        return $("#_ctl0_body_cboCommunity");
    },
    get buyerCommDesignerDd() {
        return $("#_ctl0_body_cboDesigner");
    },
    get buyerLotNumberDd() {
        return $("#_ctl0_body_cboLotNumber");   // 2nd
    },
    get buyerTypesDd() {
        return $("#_ctl0_body_cboBuyerTypes"); // 3rd
    },
    get buyerFlrPlanDd() {
        return $("#_ctl0_body_cboPlanName"); // 3rd
    },
    get buyerFlrPlanLbl() {
        return $("#_ctl0_body_lblPlanName"); // 3rd
    },
    get buyerWorkPhoneTxtbx() {
        return $("#_ctl0_body_txtBuyerWorkPhone"); /// 2342342342
    },
    get buyerDesignCompleteByDateTxtBx() {
        return $("#_ctl0_body_txtFinalizeBy");  //  12-13-2022
    },
    get buyerBaseHomePriceTxtBx() {
        return $("#_ctl0_body_txtBaseHomePrice");
    },
    get desgScnNameTxtbx() {
        return $("#_ctl0_body_txtDesignScenarioName");
    },
    get desgScnNotesTxtarea() {
        return $("#_ctl0_body_txtDesignScenarioNotes");
    },
    get activeScenarioChk() {
        return $("#_ctl0_body_chkActiveScenario");
    },
    get desgScnNextFinishBtn() {
        return $("#_ctl0_body_cmdNext");
    },
    get h4WizardStep2Title() {
        return $("//h4[contains(text(),'Step 2 of 2 - Advanced Configuration')]");
    },
    get desgScnAltRoomsCheckbx() {
        return $("#_ctl0_body_configurationList_usercontrols_associationGroup_0_cbSelect");
    },
    get desgScnOptRooms1Checkbx() {
        return $("#_ctl0_body_cblOptionalRooms_0");
    },
    get desgScnOptRooms2Checkbx() {
        return $("#_ctl0_body_cblOptionalRooms_1");
    },
    get h2DSTitle() {
        return $("h2 span:nth-child(2)");
    },
    get dsWHCLink() {
        return $("//a[normalize-space()='Whole House Carpet']");
    },
    get dsRedColorLbl() {
        return $("//span[normalize-space()='Color Required']");
    },
    get selectColorDd() {
        return $("#_ctl0_body_cboColor");   // CORNMEAL
    },
    get selectedColorDd() {
        $("select[id='_ctl0_body_cboColor'] option[selected='selected']")
    },
    get dsGuestroomLink() {
        return $("(//a[normalize-space()='Guestroom'])[1]");
    },
    get totalPriceLbl() {
        return $("tr[class='totalRow'] td[class='total']")
    },

    get ckbAvailableProducts() { return $("#ckbAvailableProducts") },
    get cbxFloorplans() { return $("#cbxFloorplans") },
    get cbxlFPServiceOfferings() { return $("#_ctl0_body_cbxlFPServiceOfferings_0") }, /// Floorplans (including floorplan-specific Flooring Extras Rules)
    get chkCopyAllAreasFlooringExtrasRules() { return $("#chkCopyAllAreasFlooringExtrasRules") }, /// Counter & Wall
    get chkFlooringGroupSetup() { return $("label[for= 'chkFlooringGroupSetup']") },
    get ckbCreateNewComm() { return $("#ckbCreateNew") },
    get chkStandardProducts() { return $("#chkStandardProducts") },
    get lblCommunityName() { return $("#lblCommunityName") }, // copy data from community
    get txtNewCommunityName() { return $("#txtNewCommunityName") }, // sendkey WESTFORD_3S_Copy
    get txtNewCommunityId() { return $("#txtNewCommunityId") }, /// W3S_Copy
    get cmdCopy() { return $("#_ctl0_body_cmdCopy") },  // copy button 
    get lblConfirmMessage() { return $("#lblConfirmMessage") }, /// green copy confirm message
    get txtCommunityName() { return $("#txtCommunityName") }, // comm name info page 
    get txtDateOpened() { return $("#_ctl0_body_txtDateOpened") },
    get txtFlooringSelectorDisclosure() { return $("textarea[name='_ctl0:body:txtFlooringSelectorDisclosure']") },  /// reports setup
    get txtEmailSubjectForBuyerReports() { return $("#_ctl0_body_txtEmailSubjectForBuyerReports") },  // email setup - should not be blank - copy scenario
    get txtEmailTemplateForBuyerReports() { return $("#_ctl0_body_txtEmailTemplateForBuyerReports") }, // should not be blank
    get txtFlooringMargin() { return $("#_ctl0_body_txtFlooringMargin") }, // should not be blank
    get optCWCalculationType__GrossProfit() { return $("label[for='_ctl0_body_optCWCalculationType__GrossProfit']") }, ///chkbox to be checked
    get txtCWMargin() { return $("#_ctl0_body_txtCWMargin") }, // equate the value C1 and C2
    get txtFlooringBP() { return $("#_ctl0_body_txtFlooringBP") }, // equate the value
    get grdContactscboContact() { return $("#_ctl0_body_grdContacts__ctl2_cboContact") }, //-select- should nt be there
    get ddlServiceOfferingIsRequired_CW() { return $("#_ctl0_body_serviceOfferingList__ctl1_ddlServiceOfferingIsRequired") }, //  ServiceOffering  be there
    get ddlServiceOfferingIsRequired_Fl() { return $("select[name='_ctl0:body:serviceOfferingList:_ctl2:ddlServiceOfferingIsRequired']") }, // Required be there
    get ddlServiceOfferingIsRequired_LO() { return $("select[name='_ctl0:body:serviceOfferingList:_ctl3:ddlServiceOfferingIsRequired']") }, // Required be there
    get chkUseHDS_CW() { return $("input[name='_ctl0:body:serviceOfferingList:_ctl1:chkUseHDS']") }, // checkbox be checked
    get chkUseHDS_Fl() { return $("input[name='_ctl0:body:serviceOfferingList:_ctl2:chkUseHDS']") }, // checkbox be checked and disabled

    get NSISellPricetxt1() { return $("(//input[@title='The NSI Sell Price should include any appropriate margin'])[1]") }, //NSI Sell Price txt box 1
    get NSISellPricetxt2() { return $("(//input[@title='The NSI Sell Price should include any appropriate margin'])[2]") },
    get NSISellPricetxt3() { return $("(//input[@title='The NSI Sell Price should include any appropriate margin'])[3]") },
    get NSISellPricetxt4() { return $("(//input[@title='The NSI Sell Price should include any appropriate margin'])[4]") },

    get SellPriceTxt() { return $("(//input[contains(@class,'price-point form-control form-control-inline')])[2]") }, // Sell Price txtbox 1
    get SellPriceTxt2() { return $("(//input[contains(@class,'price-point form-control form-control-inline')])[4]") }, // Sell Price txtbox 2
    get SellPriceTxt3() { return $("(//input[contains(@class,'price-point form-control form-control-inline')])[6]") }, // Sell Price txtbox 3
    get SellPriceTxt4() { return $("(//input[contains(@class,'price-point form-control form-control-inline')])[8]") }, // Sell Price txtbox 3
    /// (//input[contains(@class,'price-point form-control form-control-inline')])[4]
    get backoutPricetxt() { return $(".back-out-price.form-control.form-control-inline") },
    get cw_tab() { return $("#cw_tab") },
    get flooring_tab() { return $("#flooring_tab") },
    get edge_tab() { return $("#edge_tab") },

    get CWtileTotalInstallCostlbl() { return "(//span[@class='install-cost'])" },  // without $ - the web element not returned
    //// (//span[@class='install-cost'])[6]   /// [6] to [13]
    get defaultEdgeRad() { return $("(//input[@class='watch-for-change'])[2]") },  // validate is checked

    get floorPlansTrs() { return $$(".panel.panel-default tr") },  /// retuns 4 tr's length
    ///floor plan page
    get lblAllowanceTotal() { return $("#lblAllowanceTotal") }, // allowncetotal 
    get spanAllowanceTotal() { return $("#_ctl0_body_List__ctl0_spanAllowanceTotal") },  // allowncetotal2
    get spanAllowanceTotal3() { return $("(//span[@class='spanAllowanceTotal'])[3]") }, // allowncetotal2
    get spanAllowanceTotal5() { return $("(//span[@class='spanAllowanceTotal'])[5]") },
    get spanAllowanceTotal6() { return $("(//span[@class='spanAllowanceTotal'])[6]") },
    get spanAllowanceTotal9() { return $("(//span[@class='spanAllowanceTotal'])[9]") },
    get spanAllowanceTotal12() { return $("(//span[@class='spanAllowanceTotal'])[12]") },
    get spanAllowanceTotal15() { return $("(//span[@class='spanAllowanceTotal'])[15]") },

    get NetSF1() { return $("#_ctl0_body_WH_NetSF") }, ///  NetSF1 values
    get NetSF2() { return $("#_ctl0_body_List__ctl0_NetSF") },
    get NetSF3() { return $("#_ctl0_body_List__ctl39_NetSF") },

    get WH_Cpt12() { return $("#WH_Cpt12") },  // takeoff1
    get Cpt124() { return $("#_ctl0_body_List__ctl2_Cpt12") },  // takeoff4
    get Cpt125() { return $("#_ctl0_body_List__ctl3_Cpt12") },  // takeoff5
    get Cpt126() { return $("#_ctl0_body_List__ctl32_Cpt12") },  // takeoff6

    get ctl5_Vyl6() { return $("#_ctl0_body_List__ctl5_Vyl6") },  // takeoff5 vynl6_1
    get ctl5_Vyl12() { return $("#_ctl0_body_List__ctl8_Vyl12") },  // takeoff5 vynl12_1

    get altRoomConfigurationLists() { return $$("#_ctl0_body_configurationList_pnlConfigList div a") },  // Alternate Room Configurations // get the length
    get flrPlnCnWbtn() { return $("div[id='_ctl0_body_lvData_ctrl0_grpCW'] button[type='button']") },
    get CWStructurebtn() { return $("(//a[contains(text(),'Structure')])[1]") },
    get CWStructureKitchenbtn() { return $("(//span[@class='glyphicon glyphicon-chevron-right'])[3]") },
    get CWStructure2ndbtn() { return $("(//span[@class='glyphicon glyphicon-chevron-right'])[2]") },
    get CWStructureBathBtn() { return $("(//span[@class='glyphicon glyphicon-chevron-right'])[9]") },


    get CWstructureAreaName() { return ("(//input[@placeholder='Name'])[xx]") }, // no $
    get CWstructureAreaName3() { return $("(//input[@placeholder='Name'])[3]") },  // last kitchen area

    // get CWstructureAreaName() { return $$("(//input[@placeholder='Name'])") }, /// length 47 (//input[@placeholder='Take off type description'])
    get CW_Takeofftypedescription() { return $$("(//input[@placeholder='Take off type description'])") },  // 99 for kitchen



    // get CWstructureAreaNameDesc6() { return $("(//tbody)[6]/tr") }, /// 6th tr length 33
    // get CWstructureAreaNameDesc39() { return $("(//tbody)[39]/tr") }, //39th tr LENTH 56
    // get CWstructureAreaNameDesc36() { return $("(//tbody)[36]/tr") }, //39th tr LENTH 49
    // get CWstructureAreaNameDesc45() { return $("(//tbody)[45]/tr") }, //39th tr LENTH 25
    // get CWstructureAreaNameDesc54() { return $("(//tbody)[54]/tr") }, //39th tr LENTH 51
    // get CWstructureAreaNameDesc87() { return $("(//tbody)[87]/tr") }, //39th tr LENTH 58

    // get cssSelectorContains() { return $("a[href*='facebook']") },  // txtcontains attribute
    // get cssSelectorStratwith() { return $("input[name^='prefix']") },  // txt start-with attribute
    // get cssSelectorEndswith() { return $("input[name^='suffix']") },  // txt ends-with attribute
    get btnQuotability() { return $("#btnQuotability") }, //btnQuotability
    get btnIncompleteAreas() { return $("#btnIncomplete") }, //btnQuotability

    get GatheringKitchenLink() { return $("//span[@data-bind='text: Name'][normalize-space()='GatheringKitchen']") },
    get GatheringKitchenLinkAnc() { return $("//span[@data-bind='text: Name'][normalize-space()='GatheringKitchen']/parent::a") },

    get KitchenBacksplashStd() { return $("//span[normalize-space()='Kitchen Backsplash (standard)']") },
    get KitchenBacksplashStdAnc() { return $("//span[normalize-space()='Kitchen Backsplash (standard)']/parent::a") },

    get Bath2TubSurroundsto7AFF() { return $("//span[@data-bind='text: Name'][normalize-space()='Bath 2 Tub Surrounds to 7 AFF']") },
    get Bath2TubSurroundsto7AFFAnc() { return $("//span[normalize-space()='Bath 2 Tub Surrounds to 7 AFF']/parent::a") },
    get Bath2TubSurroundsto7AFFIcon() { return $("//span[normalize-space()='Bath 2 Tub Surrounds to 7 AFF']/preceding-sibling::button") },

    get GourmetKitchenBacksplash() { return $("(//span[normalize-space()='Gourmet Kitchen Backsplash'])[1]") },
    get GourmetKitchenBacksplashAnc() { return $("(//span[normalize-space()='Gourmet Kitchen Backsplash'])[1]/parent::a") },
    get GourmetKitchenBacksplashIcon() { return $("//span[normalize-space()='Gourmet Kitchen Backsplash']/preceding-sibling::button") },

    get roomValuesComputed0() { return $("(//span[@data-bind='text: roomValuesComputed'][normalize-space()='$0'])[2]") },
    get quotabilityMessageRed() { return $("//div[@class='row grayed']//ul[@class='quotability-message']//li[1]") },
    get prodColorDD() { return $("(//select[@class='form-control-inline input-sm'])[1]") },


    get prodZone01dd() { return $("(//select[contains(@data-bind,'')])[6]") },
    get prodZone03dd() { return $("(//select[contains(@data-bind,'')])[3]") },
    get prodMissingLbl() { return $("//span[normalize-space()='Product: Selection is missing']") },
    
    get selectGroutBtn() { return $("//button[normalize-space()='Select Grout']") },
    get groutSearchButton() { return $("#grout-search-button") },
    get GroutSelection() { return $("div[id='modalGroutSelection'] div[class='modal-body'] button:nth-child(1)") },  // click second grout colour   
    get searchGroutBtn() { return $("a[id='grout-search-button'] span[class='glyphicon glyphicon-search']") },
    get selectsearchedGroutOption() { return $("div[id='modalGroutSelection'] div[class='modal-body'] button:nth-child(1)") },
    get searchTrimBtn() { return $("(//button[@title='Search'])[1]") },
    get searchZoneBtn() { return $("(//button[@title='Search'])[2]") },
    get searchProductsBtn() { return $("a[id='tabSearchProducts'] span[class='glyphicon glyphicon-search']") }, // Q search btn, click
    get product2RdBtn() { return $("(//input[@name='optSearchRadio'])[7]") },  /// [2]
    get product2ndRdBtn() { return $(`(//span[@data-bind="text: StyleName, style: { fontWeight: IsUsedInDesignArea() ? 'bold' : '' }"])[2]`) },
    get product2ndColorDrp() { return $(`(//select[contains(@data-bind,'visible: ShowColorDropdown(),')])[2]`) }, // dropdown for color select

    get productColor9dd() { return $("(//select[@class='form-control-inline input-sm'])[9]") },
    get product7RdBtn() { return $("(//input[@name='optSearchRadio'])[3]") },
    get product7Select() { return $("(//select[@class='form-control-inline input-sm'])[5]") },

    get searchLoadingDiv() { return $("div[id='modalDetailSearch'] div[class='search-loading']") }, /// div[id='modalDetailSearch'] span[class='glyphicon glyphicon-refresh glyphicon-refresh-animate']
    get buttonApplySearch() { return $("//button[@id='buttonApplySearch']//span[@class='glyphicon glyphicon-ok']") },
    get SC_overviewLink() { return $("#_ctl0_body_lnk_overview") },
    get trimInchesTxt() { return $("(//input[@placeholder='inches'])[1]") },
    get trimInchesBlankInput() { return $("(//span[normalize-space()='Trim']/../../../td/input)[1]") },
    
    get trimInches2Txt() { return $("(//input[@placeholder='inches'])[3]") },
    get CWDetailsLink() { return $("//li[@id='_ctl0_body_lvData_ctrl0_liCWDetails']//a") },

    get CW19Bath2Areas() { return $("(//span[@data-bind='text: AreaCount()'])[33]") },  /// areas label to be stored
    get CW19Bath2SumAllowance() { return $("(//span[@data-bind='text: SumAllowance'])[33]") },
    get CW19Bath2StdProducts() { return $("//body[1]/form[1]/div[3]/div[1]/div[2]/div[2]/div[1]/div[2]/div[2]/div[9]/div[1]/div[2]/div[1]/div[2]/div[2]/span[2]") },
    get CW19Bath2TakeOffs() { return $("//body[1]/form[1]/div[3]/div[1]/div[2]/div[2]/div[1]/div[2]/div[2]/div[9]/div[1]/div[2]/div[1]/div[2]/div[3]/span[2]") },
    get CW19Bath2AllowanceProgress() { return $("//div[@class='col-md-6 pull-left']//div[9]//div[1]//div[2]//div[1]//div[2]//div[1]//div[1]//div[1]") },
    get CW19Bath2ProdProgress() { return $("//div[9]//div[1]//div[2]//div[1]//div[2]//div[2]//div[1]//div[1]") },  ////100% 
    get CW19Bath2takeOffProgress() { return $("//div[9]//div[1]//div[2]//div[1]//div[2]//div[3]//div[1]//div[1]") },

    get CW19Bath2() { return $("//span[normalize-space()='19 Bath 2']/preceding-sibling::span") },
    get CW19Bath2Area_xx() { return ("(//strong[@data-bind='text: Name'])[xx]") },  /// WITHOUT $xx 1-3
    //  get CW19Bath2Area1() { return $("(//strong[@data-bind='text: Name'])[2]") },
    // get CW19Bath2Area1() { return $("(//strong[@data-bind='text: Name'])[3]") },
    get CW19Bath2Values_xx() { return ("(//input[@type='text'])[xx]") }, //xx= 2-22, no $ second area 43-60, 84 - 102

    get CWEntryExpandIcon() { return $("//span[normalize-space()='1 Entry']/preceding-sibling::span") },
    get CW1EntryExpandAllowancesTextbox() { return $("//tbody/tr/td[2]/div[1]/child::input") },


    get lnkDSFlooring() { return $("#_ctl0_body_lnk_dc__flooring_selector") },
    get quotesViewBtn() { return $("((//th[normalize-space()='Westford 3s PH 2'])[1]/parent::tr/following-sibling::tr/td/a)[1]") },
    get backButton() { return $("#backButton") },
    get searchIsLoadingDiv() { return $("div[data-bind='visible: IsLoading()']") },
    get inputDescTxtBox() { return $("input[placeholder='Description']") },

    get cmdCopyBtn() { return $("#cmdCopyCwDesign") },  // copy cw button  
    get copySubmitBtn() { return $("#btInsertCopy") },  // copy button on modal
    get scenarioNameTxt() { return $("#txtScenarioName") },  // ScenarioName txtbox
    get scenarioNameLbl() { return $("small[data-bind=' text: Name']") },  // ScenarioName Label
    get newEffectiveDateChk() { return $("label[for='chkNewEffectiveDate']") },  // NewEffectiveDate chkbox
    get selectDateTimeDrp() { return $("#drpSelectDateTime") },  // #drpSelectDateTime  : Current Date and Time | Job Effective Date and Time | Set Date and Time |
    get activeScenarioChk() { return $("label[for='chkActive']") },  // label[for='chkActive']
    get txtEffectiveDate() { return $("#txtEffectiveDate") },

    get zone01SearchBtn() { return $(`//span[@data-bind="text: TakeoffName, attr: { 'data-takeoffid': TakeoffTypeID, 'data-productcategoryControl': ProductCategoryControl }"][normalize-space()='Zone 01 Full Field']/../../../td/button`) },
    get tabSearchProducts() { return $("#tabSearchProducts") }, /// zone01Search modal

}
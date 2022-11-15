export default {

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
}
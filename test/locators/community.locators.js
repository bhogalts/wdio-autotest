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

}
Feature: HDS Buyer Reports Test Suite

	Feature Description "This feature validates the Business Functionality the buyer Reports in HDS"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@reports @102 @bvt @wip1
	Scenario Outline: CR02_Check_CalcBreakDown_Report_For_an_Active_Design_in_Flooring_and_CW
		Given HDS Home page is displayed
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User navigates to the buyer's scenario options selector Page for <Service_offering> Service Offering
		And User navigates to the Buyer report page for <Service_offering>
		When User Clicks on the Calculator Breakdown Report Link for <Service_offering>
		Then A Calculator breakdown report for the <Service_offering> design scenario is successfully generated
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Flooring         | byr        | Westford 3s PH 2 |
			| Counter & Wall   | byr        | Westford 3s PH 2 |

	@reports @103 @bvt @wip
	Scenario Outline: CR03_Check_Preliminary_Design_Summary_Reports_For_Service_Offerings(3)
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User Navigates to The Buyer's Report page for <Service_offering>
		And User navigates to the report configuration page for Preliminary Design summary report for <Service_offering>
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Preliminary Design summary report
		When User clicks recalculate button to generate a report for <Service_offering>
		Then a Preliminary design summary report is successfully generated for <Service_offering>
		Examples:
			| Service_offering  | Buyer_Name | Community_Name   |
			| Flooring          | byr        | Westford 3s PH 2 |
			| LifeStyle Options | byr        | Westford 3s PH 2 |
			| Counter & Wall    | byr        | Westford 3s PH 2 |

	@reports @104 @bvt
	Scenario Outline: CR04_Check_Flooring_Quote_Calculator_Breakdown_Reports
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User Navigates to The Buyer's Report page
		When User clicks on Flooring Quote Calculator Breakdown Link in the Buyer's Report list page
		Then A Flooring Calculator Breakdown Quote report is successfully generated
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Flooring         | byr        | Westford 3s PH 2 |

	@reports @105 @bvt
	Scenario Outline: CR05_Check_Job_Report_Material_and_Labor_Breakdown
		Given I am on Buyer list page
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User Navigates to The Buyer's Report page
		And User navigates to the report configuration page for the Job detail report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for the Job detail report
		When User clicks recalculate button to generate a pdf report
		Then A material and Labor breakdown report Cost Breakdown report is successfully generated for <Service_offering>
		Examples:
			| Service_offering      | Buyer_Name | Community_Name   |
			| All Service Offerings | byr        | Westford 3s PH 2 |

	@reports @106 @bvt
	Scenario Outline: CR06_Check_Quote_Report_Design_Summary_Participant
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User Navigates to The Buyer's Report page
		And User navigates to the report configuration page for the Design Summary - Participant report
		When User clicks recalculate button to generate a report
		Then A Design Summary - Participant report is successfully generated
		Examples:
			| Service_offering      | Buyer_Name | Community_Name   |
			| All Service Offerings | byr        | Westford 3s PH 2 |

	@reports @107 @bvt
	Scenario Outline: CR07_Check_Design_Summary_Buyer_Quote_Report
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User Navigates to The Buyer's Report page
		And User navigates to the report configuration page for Design Summary Buyer - Quote Report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Design Summary Buyer - Quote Report
		When User clicks recalculate button to generate a report
		Then a Design Summary Buyer Quote Report for <Service_offering> is successfully generated
		Examples:
			| Service_offering      | Buyer_Name | Community_Name   |
			| All Service Offerings | byr        | Westford 3s PH 2 |

	@reports @tier1 @101 @bvt @wip1
	Scenario Outline: CR01.1_Check_Quote_Reports_Generated_For_FL_Active_Designs
		Given HDS Home page is displayed
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User navigates to the buyer's scenario options selector Page for <Service_offering> Service Offering
		And User navigates to the Buyer report page for <Service_offering>
		When The create quote button is clicked in the Buyer Report page for <Service_offering>
		Then a quote should be successfully created for the <Service_offering>
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Flooring         | Spec       | Westford 3s PH 2 |

	@reports @tier1 @101 @bvt @wip1
	Scenario Outline: CR01.2_Check_Quote_Reports_Generated_For_LSO_Selections
		Given HDS Home page is displayed
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User navigates to the buyer's scenario options selector Page for <Service_offering> Service Offering
		And User navigates to the Buyer report page for <Service_offering>
		When The create quote button is clicked in the Buyer Report page for <Service_offering>
		Then a quote should be successfully created for the <Service_offering>
		Examples:
			| Service_offering  | Buyer_Name | Community_Name   |
			| Lifestyle Options | Spec       | Westford 3s PH 2 |

	@reports @tier1 @101 @bvt @wip1
	Scenario Outline: CR01.3_Check_Quote_Reports_Generated_For_CW_Active_Designs
		Given I am on Buyer list page for <Service_offering>
		And a buyer <Buyer_Name> with <Community_Name> for <Service_offering> service is opened
		And User navigates to the buyer's scenario options selector Page for <Service_offering> Service Offering
		And User navigates to the Buyer report page for <Service_offering>
		When The create quote button is clicked in the Buyer Report page for <Service_offering>
		Then a quote should be successfully created for the <Service_offering>
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | Spec       | Westford 3s PH 2 |
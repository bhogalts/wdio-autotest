@test
Feature: HDS Design_Center_II Test-Suite

	Feature Description "This Feature validates the critical functionalities in Design Center section"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# # Buyers - Open - CW - Open
	# # Buyers - Open - Flooring - Open
	@tc:2163 @clickthrough @bvt @designCenter @wip
	Scenario Outline: DC_II_17_Verify_DC_ServiceOffering(2)_Open_a_Design_Scenario
		Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked to <Service_Offering>
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		When The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		Then The active <Service_Offering> design scenario page is opened

		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |
	#  #143
	@tc:2164 @clickthrough @bvt @designCenter @wip
	Scenario Outline: DC_II_18_Verify_DC_Buyers_Open_CW_overviewPage_Copy_modal
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		#And The active <Service_Offering> design scenario is opened
		And the 'Copy' button is clicked in the CW scenario overview page
		Then a modal for copying the design scenario is displayed in the CW scenario overview page
		And  Close <Modal_Name> modal pop-up
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | Modal_Name |
			| Counter & Wall   | Pending      | Westford 3s PH 2 | CW_Copy    |


	# #  Buyers - Open - CW- New
	# #Note: has an order 0 Afterscenario step associated in 'BVT_tests'
	@tc:2165 @clickthrough @bvt @designCenter @wip1
	Scenario Outline: DC_II_19_Verify_DC_Buyers_Open_CW_NewScenario
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And the 'New' button is clicked in the Counter and Wall scenario list page
		Then the 'Create New Scenario' modal is displayed in the Counter and Wall Scenario list page
		And Close "ScenarioName" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	# # Buyers - Open - CW- view latest quote
	# # Buyers - Open - Lifestyle Options - View latest quote
	# # Buyers - Open - Flooring - View Latest Quote
	@tc:2166 @clickthrough @designCenter @wip1
	Scenario Outline: DC_II_20_Verify_DC_Buyers_Open_ServiceOffering(2)_ViewLatestQuote
		#Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked to <Service_Offering>
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And the 'View Latest Quote' button is clicked in the <Service_Offering> scenario list or option selector page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	# | Lifestyle Options | Pending   | Westford 3s PH 2 |
	# #Buyers - Open - View Quote History (flooring)
	# #Buyers - Open - View Quote History (cw)
	# #Buyers - Open - View Quote History (lifestyle options)
	@tc:2167 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_21_Verify_DC_Buyers_Open_ServiceOffering(3)_ViewQuoteHistory
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked to <Service_Offering>
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the 'View Quote History' button is clicked in the buyer info page for <Service_Offering> service offering
		Then the Quote History modal for <Service_Offering> service offering is displayed in the Buyer info page
		Then Close <Service_Offering> modal pop-up
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Flooring          | Pending      | Westford 3s PH 2 |
			| Counter & Wall    | Pending      | Westford 3s PH 2 |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |


	#Buyers - Open - Flooring - New
	#207
	@tc:2147 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_22_Verify_DC_Buyers_Open_New_Button_for_Flooring_Scnenario
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And the 'New' button is clicked in the Flooring scenario list page
		Then the flooring selector page is displayed
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |

	@tc:2148 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_23_Verify_DC_Buyers_Open_Flooring_selection_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened
		And User Navigates to The Buyer's Report page in Design Center
		And user clicks on the Selections link under the Flooring link in the Design Center Menu
		Then the flooring selector page is displayed in the design center
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |

	#  Buyers - Open - Flooring - Open -  Print prelim Quote
	#215
	#  Buyers - Open - CW - Open -  Print prelim Quote
	#  Buyers - Open - LifestyleOptions -  Print prelim Quote
	@tc:2149 @clickthrough @designCenter
	Scenario Outline: DC_II_24_Verify_DC_Buyers_Open_ServiceOffering(3)_Page_PrintPrelim
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked to <Service_Offering>
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened
		When the Print preliminary Quote button in the design scenario or option selector page is clicked for <Service_Offering>
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Flooring          | Pending      | Westford 3s PH 2 |
			| Counter & Wall    | Pending      | Westford 3s PH 2 |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |


	#Buyers - Open - Flooring - Open - Print
	#209
	@tc:2150 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_25_Verify_DC_Buyers_Flooring_Open_CW_CalcBreakdownReport
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		# And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page for Flooring
		#  Then the <Service_Offering> Selector Reports page is loaded
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |

	# #Buyers - Open - Flooring - Open - Print - calc. brkdn rprt
	#212
	@tc:2151 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_26_Verify_DC_Buyers_Flooring_Open_CalcBreakddownReport_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		# And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page for Flooring
		#  Then User Clicks on the Calculator Breakdown Report Link for <Service_Offering>
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |


	#Buyers - Open - Flooring - Open - Print - room by room selctor report
	#210
	# @tc:2152 @clickthrough @bvt @designCenter

	# Scenario Outline: DC_II_27_Verify_DC_Buyers_Open_CW_Open_Print_room by room Slctr report
	# 	# Given HDS Home page is displayed
	# 		And Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 		And the link for the <Service_Offering> scenario list or Options selector page is clicked
	# 		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
	# 		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page
	# When User Clicks on the Room by Room Selector Report link
	# Then the Report Viewer page of the buyer is loaded
	# Examples:
	# 	| Service_Offering | Buyer_Status | Community_Name   |
	# 	| Counter          | Pending  | Westford 3s PH 2 |

	@tc:2153 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_28_Verify_DC_Buyers_Flooring_Open_TracerDiagram_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the Flooring scenario list or Options selector page is clicked
		#And The active Flooring design scenario is opened if Svc Offering is Flooring or CW
		And The active Flooring design scenario is opened
		And the link for the first diagram listed is clicked in the Buyer's flooring selector page
		Then A new window for displaying tracer diagram selected from Buyer's flooring selector page: <Page_Title> is loaded
		#	And Close <Page_Title> window
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | Page_Title                |
			| Flooring         | Pending      | Westford 3s PH 2 | Floor Plan Diagram Tracer |





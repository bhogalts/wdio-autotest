@test
Feature: HDS Design_Center_II Test-Suite

	Feature Description "This Feature validates the critical functionalities in Design Center section"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# @tc:2131 @clickthrough @designCenter
	# Scenario: DC_I_01_Verify_DC_Communities_page
	# 	# Given HDS Home page is displayed
	# 	When Communities page link under Design Center Menu is clicked
	# 	Then Communities page of the Design Center Menu is loaded

	# @tc:2132 @clickthrough @bvt @designCenter
	# #Communities - Open
	# Scenario: DC_I_02_Verify_DC_Communities_page_Open
	# 	# Given HDS Home page is displayed
	# 	Given Communities page link under Design Center Menu is clicked
	# 	When the open button is clicked for the first Community in the Design Center Communities list page
	# 	Then the design center community home page is loaded

	# @tc:2133 @clickthrough @bvt @designCenter
	# #Commission Forms  18
	# Scenario: DC_I_03_Verify_DC_CommissionForm page
	# 	Given HDS Home page is displayed
	# 	When Commission Forms page link under Design Center Menu is clicked
	# 	Then the design center Commission Form page is loaded

	# @tc:2134 @clickthrough @designCenter
	# #Communities - Open - Home Sites
	# Scenario: DC_I_04_Verify_DC_Communities_page_Open_Homesites_list_page
	# 	# Given HDS Home page is displayed
	# 	Given Communities page link under Design Center Menu is clicked
	# 	And the open button is clicked for the first Community in the Design Center Communities list page
	# 	When the Homesite setup link is clicked in the design center community home page
	# 	Then the Homesite list page for the design center community is loaded


	# #Communities - Open - Home Sites - New
	# @tc:2135 @clickthrough @bvt @designCenter
	# Scenario: DC_I_05_Verify_DC_Communities_page_Open_Homesites_New_Button
	# 	# Given HDS Home page is displayed
	# 	Given Communities page link under Design Center Menu is clicked
	# 	And the open button is clicked for the first Community in the Design Center Communities list page
	# 	And the Homesite setup link is clicked in the design center community home page
	# 	When the New button is clicked in the design center Community Homesite list page
	# 	Then the Homesite editor or information page for the design center community homesite is loaded
	# 	Then ignore Homesite unsaved alert message and go back

	# @tc:2136 @clickthrough @designCenter
	# #Communities - Open - Home Sites - Open
	# Scenario: DC_I_06_Verify_DC_Communities_page_Open_Homesites_editor_page
	# 	# Given HDS Home page is displayed
	# 	Given Communities page link under Design Center Menu is clicked
	# 	And the open button is clicked for the first Community in the Design Center Communities list page
	# 	And the Homesite setup link is clicked in the design center community home page
	# 	When the Edit button is clicked for a randomly selected homesite in the design center Community Homesite list page
	# 	Then the Homesite editor or information page for the design center community homesite is loaded
	# 	Then ignore Homesite unsaved alert message and go back

	# @tc:2137 @clickthrough @bvt @designCenter
	# Scenario: DC_I_07_Verify_DC_Buyers_page
	# 	# Given HDS Home page is displayed
	# 	When Buyers page link under Design Center Menu is clicked
	# 	Then the Buyers list page is loaded


	# #Buyers -  New
	# #190
	# @tc:2138 @clickthrough @designCenter
	# Scenario: DC_I_08_Verify_DC_Buyers_page_New_Button
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When the New button is clicked in the Buyers List Page
	# 	Then The buyers info page loaded

	# @tc:2139 @clickthrough @bvt @designCenter
	# Scenario Outline: DC_I_09_Verify_DC_Buyers_Info_Page
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	Then The buyers info page loaded
	# 	Examples:
	# 		| Buyer_Status | Community_Name   |
	# 		| Pending      | Westford 3s PH 2 |

	# @tc:2140 @clickthrough @designCenter
	# Scenario Outline: DC_I_10_Verify_DC_Buyers_Info_Page_Estimate_Monthly_Payment_button
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the Estimate Monthly Payment button is clicked in the Buyer's Info page
	# 	Then a new window for displaying the buyer's monthly payment is loaded
	# 	Examples:
	# 		| Buyer_Status | Community_Name   |
	# 		| Pending      | Westford 3s PH 2 |


	# @tc:2141 @clickthrough @bvt @designCenter
	# Scenario Outline: DC_I_11_Verify_DC_Buyers_Info_Page_Additional_Buyer_info_Button
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the Add Additional Buyer button is clicked in the Buyer info Page
	# 	Then the Additional Buyer Info page is loaded
	# 	Examples:
	# 		| Buyer_Status | Community_Name   |
	# 		| Pending      | Westford 3s PH 2 |


	# #Buyers - Open - Update Costs
	# #206
	# @tc:2142 @clickthrough @designCenter
	# Scenario Outline: DC_I_12_Verify_DC_Buyers_UpdateCost
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the Update Costs button under Counter and Wall Serivce offering is clicked in the Buyer's info page
	# 	Then the Update Costs modal is dislayed in the buyer's info page
	# 	And Close "BuyersUpdateCosts" Modal
	# 	Examples:
	# 		| Buyer_Status | Community_Name   |
	# 		| Pending      | Westford 3s PH 2 |

	# #Buyers - Open - View Quote (flooring)
	# #Buyers - Open - View Quote (CW)
	# #Buyers - Open - View Quote (LSO)
	# @tc:2143 @clickthrough @designCenter
	# Scenario Outline: DC_I_13_Verify_DC_BuyerInfo_ViewQuote_For_Service_Offerings(3)
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
	# 	Then The Buyers Report page is loaded for <Service_Offering>
	# 	Examples:
	# 		| Service_Offering  | Buyer_Status | Community_Name   |
	# 		| Flooring          | Pending      | Westford 3s PH 2 |
	# 		| Counter & Wall    | Pending      | Westford 3s PH 2 |
	# 		| Lifestyle Options | Pending      | Westford 3s PH 2 |

	# @tc:2144 @clickthrough @bvt @designCenter
	# Scenario Outline: DC_I_14_Verify_DC_Buyers_Open_viewQuote_flooring_Tracer_Diagram_Link
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the view Quote Button is clicked for Flooring service offering in the buyer info page
	# 	And the link for the first tracer diagram listed is clicked in the Buyer Report page
	# 	Then A new window for displaying tracer diagram selected from Buyer Report page is loaded
	# 	Examples:
	# 		| Buyer_Status | Community_Name   |
	# 		| Pending      | Westford 3s PH 2 |

	# #Buyers - Open - (Current Quote) - [Flooring] 200
	# #Buyers - Open - (Current Quote) - CW  137
	# #Buyers - Open - (Current Quote) - LSO  170
	# @tc:2145 @clickthrough @designCenter
	# Scenario Outline: DC_II_15_Verify_DC_BuyerInfo_CurrentQuotes_For_ServiceOfferings(3)
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the Current Quote link for <Service_Offering> service offering is clicked in the buyer info page
	# 	Then The Buyers Report page is loaded for <Service_Offering>
	# 	Examples:
	# 		| Service_Offering  | Buyer_Status | Community_Name   |
	# 		| Flooring          | Pending      | Westford 3s PH 2 |
	# 		| Counter & Wall    | Pending      | Westford 3s PH 2 |
	# 		| Lifestyle Options | Pending      | Westford 3s PH 2 |

	# # #Buyers - Open - Flooring -
	# # #  Buyers - Open - CW
	# # #  Buyers - Open - Lifestyle Options
	# @tc:2146 @clickthrough @bvt @designCenter
	# Scenario Outline: DC_II_16_Verify_DC_Buyers_Open_ServiceOffering(3)_Page
	# 	# Given HDS Home page is displayed
	# 	Given Buyers page link under Design Center Menu is clicked
	# 	When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
	# 	And the link for the <Service_Offering> scenario list or Options selector page is clicked
	# 	Then the <Service_Offering> scenario list or Options selector page loaded
	# 	Examples:
	# 		| Service_Offering  | Buyer_Status | Community_Name   |
	# 		| Flooring          | Pending      | Westford 3s PH 2 |
	# 		| Counter & Wall    | Pending      | Westford 3s PH 2 |
	# 		| Lifestyle Options | Pending      | Westford 3s PH 2 |


# # Buyers - Open - CW - Open
	# # Buyers - Open - Flooring - Open
	@tc:2163 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_17_Verify_DC_ServiceOffering(2)_Open_a_Design_Scenario
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		When The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		Then The active <Service_Offering> design scenario page is opened

		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |
	#  #143
	@tc:2164 @clickthrough @bvt @designCenter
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
	@tc:2165 @clickthrough @bvt @designCenter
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
	@tc:2166 @clickthrough @designCenter
	Scenario Outline: DC_II_20_Verify_DC_Buyers_Open_ServiceOffering(2)_ViewLatestQuote
		#Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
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
		Given Buyers page link under Design Center Menu is clicked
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
		Given Buyers page link under Design Center Menu is clicked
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

	



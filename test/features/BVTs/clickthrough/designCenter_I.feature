@test
Feature: HDS Design_Center_I

	Feature Description "This Feature validates the critical functionalities in Design Center section"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# #=====================DESIGN CENTER=======================================
	## All tests pass- tanvir
	@tc:2131 @clickthrough @designCenter
	Scenario: DC_I_01_Verify_DC_Communities_page
		# Given HDS Home page is displayed
		When  Communities page link under Design Center Menu is clicked
		Then  Communities page of the Design Center Menu is loaded

	@tc:2132 @clickthrough @bvt @designCenter
	#Communities - Open
	Scenario: DC_I_02_Verify_DC_Communities_page_Open
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		When the open button is clicked for the first Community in the Design Center Communities list page
		Then the design center community home page is loaded

	@tc:2133 @clickthrough @bvt @designCenter
	#Commission Forms  18
	Scenario: DC_I_03_Verify_DC_CommissionForm page
		Given HDS Home page is displayed
		When  Commission Forms page link under Design Center Menu is clicked
		Then  the design center Commission Form page is loaded

	@tc:2134 @clickthrough @designCenter
	#Communities - Open - Home Sites
	Scenario: DC_I_04_Verify_DC_Communities_page_Open_Homesites_list_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		When the Homesite setup link is clicked in the design center community home page
		Then the Homesite list page for the  design center community is loaded


	#Communities - Open - Home Sites - New
	@tc:2135 @clickthrough @bvt @designCenter
	Scenario: DC_I_05_Verify_DC_Communities_page_Open_Homesites_New_Button
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		And the Homesite setup link is clicked in the design center community home page
		When the New button is clicked in the design center Community Homesite list page
		Then the Homesite editor or information page for the design center community homesite is loaded
		Then ignore Homesite unsaved alert message and go back

	@tc:2136 @clickthrough @designCenter06
	#Communities - Open - Home Sites - Open
	Scenario: DC_I_06_Verify_DC_Communities_page_Open_Homesites_editor_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		And the Homesite setup link is clicked in the design center community home page
		When the Edit button is clicked for a randomly selected homesite in the design center Community Homesite list page
		Then the Homesite editor or information page for the design center community homesite is loaded

	@tc:2137 @clickthrough @bvt @designCenter
	Scenario: DC_I_07_Verify_DC_Buyers_page
		# Given HDS Home page is displayed
		When  Buyers page link under Design Center Menu is clicked
		Then  the Buyers list page is loaded


	#Buyers -  New
	#190
	@tc:2138 @clickthrough @designCenter
	Scenario: DC_I_08_Verify_DC_Buyers_page_New_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When the New button is clicked in the Buyers List Page
		Then  The buyers info page loaded

	@tc:2139 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_09_Verify_DC_Buyers_Info_Page
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		Then  The buyers info page loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	@tc:2140 @clickthrough @designCenter
	Scenario Outline: DC_I_10_Verify_DC_Buyers_Info_Page_Estimate_Monthly_Payment_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the Estimate Monthly Payment button is clicked in the Buyer's Info page
		Then a new window for displaying the buyer's monthly payment is loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	## tested all pass- 29-06

	@tc:2141 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_11_Verify_DC_Buyers_Info_Page_Additional_Buyer_info_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When  a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the Add Additional Buyer button is clicked in the Buyer info Page
		Then the Additional Buyer Info page is loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |


	#Buyers - Open - Update Costs
	#206
	@tc:2142 @clickthrough @designCenter
	Scenario Outline: DC_I_12_Verify_DC_Buyers_UpdateCost
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the Update Costs button under Counter and Wall Serivce offering is clicked in the Buyer's info page
		Then the Update Costs modal is dislayed in the buyer's info page
		And Close "BuyersUpdateCosts" Modal
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	#Buyers - Open - View Quote (flooring)
	#Buyers - Open - View Quote (CW)
	#Buyers - Open - View Quote (LSO)
	@tc:2143 @clickthrough @designCenter
	Scenario Outline: DC_I_13_Verify_DC_BuyerInfo_viewQuote_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Flooring          | Pending      | Westford 3s PH 2 |
			| Counter & Wall    | Pending      | Westford 3s PH 2 |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |

	@tc:2144 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_14_Verify_DC_Buyers_Open_viewQoute_flooring_Tracer_Diagram_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for Flooring service offering in the buyer info page
		And the link for the first tracer diagram listed is clicked in the Buyer Report page
		Then A new window for displaying tracer diagram selected from Buyer Report page is loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	#Buyers - Open - (Current Quote) - [Flooring] 200
	#Buyers - Open - (Current Quote) - CW  137
	#Buyers - Open - (Current Quote) - LSO  170
	@tc:2145 @clickthrough @designCenter
	Scenario Outline: DC_I_15_Verify_DC_BuyerInfo_current_Quotes
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the Current Quote link for <Service_Offering> service offering is clicked in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Flooring          | Pending      | Westford 3s PH 2 |
			| Counter & Wall    | Pending      | Westford 3s PH 2 |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |

	# #Buyers - Open - Flooring -
	# #  Buyers - Open - CW
	# #  Buyers - Open - Lifestyle Options
	@tc:2146 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_16_Verify_DC_Buyers_Open_ServiceOfferingPage
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		Then the <Service_Offering> scenario list or Options selector page loaded
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Flooring          | Pending      | Westford 3s PH 2 |
			| Counter & Wall    | Pending      | Westford 3s PH 2 |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |

	#Buyers - Open - Flooring - New
	#207
	@tc:2147 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_17_Verify_DC_Buyers_Open_Flooring_New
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
	Scenario Outline: DC_I_18_Verify_DC_Buyers_Open_Flooring_selection_link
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
	Scenario Outline: DC_I_19_Verify_DC_Buyers_Open_ServiceOfferingPage_PrintPrelim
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
	Scenario Outline: DC_I_20_Verify_DC_Buyers_Open_Flooring_Open_CW_CalcBreakdownReport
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
	Scenario Outline: DC_I_21_Verify_DC_Buyers_Open_Flooring_Open_CalcBreakddownReport_link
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

	# Scenario Outline: DC_I_22_Verify_DC_Buyers_Open_CW_Open_Print_room by room Slctr report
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
	Scenario Outline: DC_I_23_Verify_DC_Buyers_Open_Flooring_Open_TracerDiagram_link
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


	#Buyers - Open - Flooring - Open - Open (Room)
	@tc:2154 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_24_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor
		Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		When the link for the room named <RoomName> is clicked in the Flooring Selector page
		Then the flooring room editor page is displayed
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

	#Buyers - Open - Flooring - Open - Open (Room) - Modify Flooring Selection
	#Buyers - Open - Flooring - Open - Open (Room) - Additional Items
	#Buyers - Open - Flooring - Open - Open (Room) - Room Standards
	#Buyers - Open - Flooring - Open - Open (Room) - Adjustments
	#Buyers - Open - Flooring - Open - Open (Room) - Flooring Extras
	@tc:2155 @clickthrough @designCenter @wip
	Scenario Outline: DC_I_25_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Tabs
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		#And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		Then the panel for the <Tab> is displayed in the flooring room editor page
		Examples:
			| Tab                       | Service_Offering | Buyer_Status | Community_Name   | RoomName   |
			| Modify Flooring Selection | Flooring         | Pending      | Westford 3s PH 2 | diningroom |
			| Additional Items          | Flooring         | Pending      | Westford 3s PH 2 | diningroom |
			| Room Standards            | Flooring         | Pending      | Westford 3s PH 2 | diningroom |
			| Adjustments               | Flooring         | Pending      | Westford 3s PH 2 | diningroom |
			| Flooring Extras           | Flooring         | Pending      | Westford 3s PH 2 | diningroom |

	@tc:2156 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_26_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_Items_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Item button is clicked in the Additional Items tab of the flooring room editor page
		Then the Additional Items Editor field is displayed in the flooring room editor page
		Examples:
			| Tab              | Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Additional Items | Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |


	@tc:2157 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_27_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_Items_Cancel_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Item button is clicked in the Additional Items tab of the flooring room editor page
		And the Cancel button is clicked in the Additional Items tab of the flooring room editor page
		Then the Additional Items Editor field is not displayed in the flooring room editor page
		Examples:
			| Tab              | Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Additional Items | Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

	@tc:2158 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_28_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_Adjustments_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Adjustment button is clicked in the Adjustments tab of the flooring room editor page
		Then the Adjustment Editor field is displayed in the flooring room editor page

		Examples:
			| Tab         | Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Adjustments | Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

	@tc:2159 @clickthrough @designCenter
	Scenario Outline: DC_I_29_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add New Adjustment_Cancel_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Adjustment button is clicked in the Adjustments tab of the flooring room editor page
		And the Cancel button is clicked in the Adjustments tab of the flooring room editor page
		Then the Adjustments Editor field is not displayed in the flooring room editor page

		Examples:
			| Tab         | Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Adjustments | Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

	#Buyers - Open - Flooring - Open - Open (Room) - - Select From Prod List (prod search)
	@tc:2160 @clickthrough @designCenter
	Scenario Outline: DC_I_30_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_SelectFromProdlist
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		When the 'Select From Product List' button is clicked in the flooring room editor page
		Then the Product search modal in the flooring room editor page is displayed
		Then Close "ProductSearch" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |


	###Buyers - Open - Flooring - Open - Open (Room) - - search product (go button)
	@tc:2161 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_31_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickProdSearch_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		#And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the 'Go' button for quick product search is clicked in the flooring room editor page
		Then the Product search modal in the flooring room editor page is displayed
		And Close "ProductSearch" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |


	# Buyers - Open - Flooring - Open - Open (Room) - - search product (go button) - select product
	@tc:2162 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_32_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickPrdSearch_addProd
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the 'Go' button for quick product search is clicked in the flooring room editor page
		And A product is randmoly selected for upgrade in the the flooring room editor product search modal
		#  Then the product for the room is changed to the selected product in the flooring room editor page
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

# #AllAbovepass
# #----------------- continued to DC_II


@test
Feature: HDS Design_Center_I

	Feature Description "This Feature validates the critical functionalities in Design Center section"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# #=====================DESIGN CENTER=======================================
	## All tests pass- tanvir
	@tc:2131 @clickthrough @designCenter
	Scenario: DC01_Verify_DC_Communities_page
		# Given HDS Home page is displayed
		When  Communities page link under Design Center Menu is clicked
		Then  Communities page of the Design Center Menu is loaded

	@tc:2132 @clickthrough @bvt @designCenter
	#Communities - Open
	Scenario: DC02_Verify_DC_Communities_page_Open
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		When the open button is clicked for the first Community in the Design Center Communities list page
		Then the design center community home page is loaded

	@tc:2133 @clickthrough @bvt @designCenter
	#Commission Forms  18
	Scenario: DC03_Verify_DC_CommissionForm page
		Given HDS Home page is displayed
		When  Commission Forms page link under Design Center Menu is clicked
		Then  the design center Commission Form page is loaded

	@tc:2134 @clickthrough @designCenter
	#Communities - Open - Home Sites
	Scenario: DC04_Verify_DC_Communities_page_Open_Homesites_list_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		When the Homesite setup link is clikced in the design center community home page
		Then the Homesite list page for the  design center community is loaded


	#Communities - Open - Home Sites - New
	@tc:2135 @clickthrough @bvt @designCenter
	Scenario: DC05_Verify_DC_Communities_page_Open_Homesites_New_bttn
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		And the Homesite setup link is clikced in the design center community home page
		When the New button is clikced in the design center Community Homesite list page
		Then the Homesite editor or information page for the design center community homesite is loaded
		Then ignore Homesite unsaved alert message and go back

	@tc:2136 @clickthrough @designCenter
	#Communities - Open - Home Sites - Open
	Scenario: DC06_Verify_DC_Communities_page_Open_Homesites_editor_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		And the Homesite setup link is clikced in the design center community home page
		When the Edit button is clikced for a randomly selected homesite in the design center Community Homesite list page
		Then the Homesite editor or information page for the design center community homesite is loaded

	@tc:2137 @clickthrough @bvt @designCenter
	Scenario: DC07_Verify_DC_Buyers_page
		# Given HDS Home page is displayed
		When  Buyers page link under Design Center Menu is clicked
		Then  the Buyers list page is loaded


	#Buyers -  New
	#190
	@tc:2138 @clickthrough @designCenter
	Scenario: DC08_Verify_DC_Buyers_page_New_bttn
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When the New button is clicked in the Buyers List Page
		Then  The buyers info page loaded

	@tc:2139 @clickthrough @bvt @designCenter
	Scenario Outline: DC09_Verify_DC_Buyers_Info_Page
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		Then  The buyers info page loaded
		Examples:
			| Buyer_Name | Community_Name   |
			| autotest   | Westford 3s PH 2 |

	@tc:2140 @clickthrough 
	Scenario Outline: DC10_Verify_DC_Buyers_Info_Page_EstMoPmt_bttn
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the Estimate Monthly Payment button is clicked in the Buyer's Info page
		Then a new window for displaying the buyer's monthly payment is loaded
		Examples:
			| Buyer_Name | Community_Name   |
			| autotest   | Westford 3s PH 2 |

	## tested all pass- 29-06

	@tc:2141 @clickthrough @bvt @designCenter
	Scenario Outline: DC11_Verify_DC_Buyers_Info_Page_Additional_Buyer_info_Bttn
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the Add Additional Buyer button is clicked in the Buyer info Page
		Then the Additional Buyer Info page is loaded
		Examples:
			| Buyer_Name | Community_Name   |
			| autotest   | Westford 3s PH 2 |


	#Buyers - Open - Update Costs
	#206
	@tc:2142 @clickthrough @designCenter
	Scenario Outline: DC12_Verify_DC_Buyers_UPdateCost
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the Update Costs button under Counter and Wall Serivce offering is clicked in the Buyer's info page
		Then the Update Costs modal is dislayed in the buyer's info page
		And Close "BuyersUpdateCosts" Modal
		Examples:
			| Buyer_Name | Community_Name   |
			| autotest   | Westford 3s PH 2 |


	#Buyers - Open - View Quote (flooring)
	#Buyers - Open - View Quote (CW)
	#Buyers - Open - View Quote (LSO)
	@tc:2143 @clickthrough @designCenter
	Scenario Outline: DC13_Verify_DC_BuyerInfo_viewQuote_btn
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Name | Community_Name   |
			| Flooring          | autotest   | Westford 3s PH 2 |
			| Counter & Wall    | autotest   | Westford 3s PH 2 |
			| Lifestyle Options | autotest   | Westford 3s PH 2 |

	@tc:2144 @clickthrough @bvt @designCenter
	Scenario Outline: DC14_Verify_DC_Buyers_Open_viewQoute_flooring_Tracer_Diagram_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the view Quote Button is clicked for Flooring service offering in the buyer info page
		And the link for the first tracer diagram listed is clicked in the Buyer Report page
		Then A new window for displaying tracer diagram selected from Buyer Report page is loaded
		Examples:
			| Buyer_Name | Community_Name   |
			| autotest   | Westford 3s PH 2 |

	#Buyers - Open - (Current Quote) - [Flooring] 200
	#Buyers - Open - (Current Quote) - CW  137
	#Buyers - Open - (Current Quote) - LSO  170
	@tc:2145 @clickthrough @designCenter
	Scenario Outline: DC15_Verify_DC_BuyerInfo_current Quotes
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the Current Quote link for <Service_Offering> service offering is clicked in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Name | Community_Name   |
			| Flooring          | autotest   | Westford 3s PH 2 |
			| Counter & Wall    | autotest   | Westford 3s PH 2 |
			| Lifestyle Options | autotest   | Westford 3s PH 2 |

	# #Buyers - Open - Flooring -
	# #  Buyers - Open - CW
	# #  Buyers - Open - Lifestyle Options
	@tc:2146 @clickthrough @bvt @designCenter
	Scenario Outline: DC16_Verify_DC_Buyers_Open_ServiceOfferingPage
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		Then the <Service_Offering> scenario list or Options selector page loaded
		Examples:
			| Service_Offering  | Buyer_Name | Community_Name   |
			| Flooring          | autotest   | Westford 3s PH 2 |
			| Counter & Wall    | autotest   | Westford 3s PH 2 |
			| Lifestyle Options | autotest   | Westford 3s PH 2 |

	#Buyers - Open - Flooring - New
	#207
	@tc:2147 @clickthrough @bvt @designCenter
	Scenario Outline: DC17_Verify_DC_Buyers_Open_Flooring_New
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And the 'New' button is clicked in the Flooring scenario list page
		Then the flooring selector page is displayed
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   |
			| Flooring         | autotest   | Westford 3s PH 2 |

	@tc:2148 @clickthrough @bvt @designCenter
	Scenario Outline: DC18_Verify_DC_Buyers_Open_Flooring_selection_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened
		And User Navigates to The Buyer's Report page in Design Center
		And user clicks on the Selections link under the Flooring link in the Design Center Menu
		Then the flooring selector page is displayed in the design center
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   |
			| Flooring         | autotest   | Westford 3s PH 2 |

	#  Buyers - Open - Flooring - Open -  Print prelim Quote
	#215
	#  Buyers - Open - CW - Open -  Print prelim Quote
	#  Buyers - Open - LifestyleOptions -  Print prelim Quote
	@tc:2149 @clickthrough @designCenter
	Scenario Outline: DC19_Verify_DC_Buyers_Open_ServiceOfferingPg_PrintPrelim
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened
		When the Print preliminary Quote button in the design scenario or option selector page is clicked for <Service_Offering>
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Name | Community_Name   |
			| Flooring          | autotest   | Westford 3s PH 2 |
			| Counter & Wall    | autotest   | Westford 3s PH 2 |
			| Lifestyle Options | autotest   | Westford 3s PH 2 |


	#Buyers - Open - Flooring - Open - Print
	#209
	@tc:2150 @clickthrough @bvt  @wip @designCenter
	Scenario Outline: DC20_Verify_DC_Buyers_Open_Flooring_Open_CW_CalcBrdReport
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		# And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page for Flooring
		#  Then the <Service_Offering> Selector Reports page is loaded
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   |
			| Flooring         | autotest   | Westford 3s PH 2 |

	# #Buyers - Open - Flooring - Open - Print - calc. brkdn rprt
	#212
	@tc:2151 @clickthrough @bvt  @wip @q @designCenter
	Scenario Outline: DC21_Verify_DC_Buyers_Open_Flooring_Open_CalcBrkdReport_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		# And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page for Flooring
		#  Then User Clicks on the Calculator Breakdown Report Link for <Service_Offering>
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   |
			| Flooring         | autotest   | Westford 3s PH 2 |


	#Buyers - Open - Flooring - Open - Print - room by room selctor report
	#210
	# @tc:2152 @clickthrough @bvt @q

	# Scenario Outline: DC22_Verify_DC_Buyers_Open_CW_Open_Print_room by room Slctr report
	# 	# Given HDS Home page is displayed
	# 		And Buyers page link under Design Center Menu is clicked
	# 	When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
	# 		And the link for the <Service_Offering> scenario list or Options selector page is clicked
	# 		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
	# 		And the Calculator Breakdown Report button is clicked in the Buyer's flooring selector page
	# When User Clicks on the Room by Room Selector Report link
	# Then the Report Viewer page of the buyer is loaded
	# Examples:
	# 	| Service_Offering | Buyer_Name | Community_Name   |
	# 	| Counter          | autotest   | Westford 3s PH 2 |

	@tc:2153 @clickthrough @bvt @designCenter
	Scenario Outline: DC23_Verify_DC_Buyers_Open_Flooring_Open_TracerDiagram_link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the Flooring scenario list or Options selector page is clicked
		#And The active Flooring design scenario is opened if Svc Offering is Flooring or CW
		And The active Flooring design scenario is opened
		And the link for the first diagram listed is clicked in the Buyer's flooring selector page
		Then A new window for displaying tracer diagram selected from Buyer's flooring selector page: <Page_Title> is loaded
	#	And Close <Page_Title> window
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | Page_Title                |
			| Flooring         | autotest   | Westford 3s PH 2 | Floor Plan Diagram Tracer |


	#Buyers - Open - Flooring - Open - Open (Room)
	@tc:2154 @clickthrough @bvt @designCenter
	Scenario Outline: DC24_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor
		Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		When the link for the room named <RoomName> is clicked in the Flooring Selector page
		Then the flooring room editor page is displayed
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |

	#Buyers - Open - Flooring - Open - Open (Room) - Modify Flooring Selection
	#Buyers - Open - Flooring - Open - Open (Room) - Additional Items
	#Buyers - Open - Flooring - Open - Open (Room) - Room Standards
	#Buyers - Open - Flooring - Open - Open (Room) - Adjustments
	#Buyers - Open - Flooring - Open - Open (Room) - Flooring Extras
	@tc:2155 @clickthrough @designCenter
	Scenario Outline: DC25_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Tabs
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		Then the panel for the <Tab> is displayed in the flooring room editor page
		Examples:
			| Tab                       | Service_Offering | Buyer_Name | Community_Name   | RoomName   |
			| Modify Flooring Selection | Flooring         | autotest   | Westford 3s PH 2 | diningroom |
			| Additional Items          | Flooring         | autotest   | Westford 3s PH 2 | diningroom |
			| Room Standards            | Flooring         | autotest   | Westford 3s PH 2 | diningroom |
			| Adjustments               | Flooring         | autotest   | Westford 3s PH 2 | diningroom |
			| Flooring Extras           | Flooring         | autotest   | Westford 3s PH 2 | diningroom |

	@tc:2156 @clickthrough @bvt @designCenter
	Scenario Outline: DC26_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_items_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Item button is clicked in the Additional Items tab of the flooring room editor page
		Then the Additional Items Editor field is displayed in the flooring room editor page
		Examples:
			| Tab              | Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Additional Items | Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |


	@tc:2157 @clickthrough @bvt @designCenter
	Scenario Outline: DC27_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_items_Cancel_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Item button is clicked in the Additional Items tab of the flooring room editor page
		And the Cancel button is clicked in the Additional Items tab of the flooring room editor page
		Then the Additional Items Editor field is not displayed in the flooring room editor page
		Examples:
			| Tab              | Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Additional Items | Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |

	@tc:2158 @clickthrough @bvt @designCenter
	Scenario Outline: DC28_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_Adjustments_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Adjustment button is clicked in the Adjustments tab of the flooring room editor page
		Then the Adjustment Editor field is displayed in the flooring room editor page

		Examples:
			| Tab         | Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Adjustments | Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |



	@tc:2159 @clickthrough @designCenter
	Scenario Outline: DC29_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add New Adjustment_Cancel button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the <Tab> tab is clicked in the flooring room editor page
		And the Add New Adjustment button is clicked in the Adjustments tab of the flooring room editor page
		And the Cancel button is clicked in the Adjustments tab of the flooring room editor page
		Then the Adjustments Editor field is not displayed in the flooring room editor page

		Examples:
			| Tab         | Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Adjustments | Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |

	#Buyers - Open - Flooring - Open - Open (Room) - - Select From Prod List (prod search)
	@tc:2160 @clickthrough @designCenter
	Scenario Outline: DC30_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_selectFromProdlist
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		When the 'Select From Product List' button is clicked in the flooring room editor page
		Then the Product search modal in the flooring room editor page is displayed
		Then Close "ProductSearch" Modal
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |


	###Buyers - Open - Flooring - Open - Open (Room) - - search product (go button)
	@tc:2161 @clickthrough @bvt @designCenter @tan1
	Scenario Outline: DC40_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickProdSearchBttn
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the 'Go' button for quick product search is clicked in the flooring room editor page
		Then the Product search modal in the flooring room editor page is displayed
		And Close "ProductSearch" Modal
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |


	# Buyers - Open - Flooring - Open - Open (Room) - - search product (go button) - select product
	@tc:2162 @clickthrough @bvt @designCenter
	Scenario Outline: DC41_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickPrdSearch_addProd
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the 'Go' button for quick product search is clicked in the flooring room editor page
		And A product is randmoly selected for upgrade in the the flooring room editor product search modal
		#  Then the product for the room is changed to the selected product in the flooring room editor page
		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | RoomName           |
			| Flooring         | autotest   | Westford 3s PH 2 | Whole House Carpet |

	# # Buyers - Open - CW - Open
	# # Buyers - Open - Flooring - Open
	@tc:2163 @clickthrough @bvt @designCenter
	Scenario Outline: DC42_Verify_DC_Service_Offering_Open_a_design_Scenario
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		When The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		Then The active <Service_Offering> design scenario page is opened

		Examples:
			| Service_Offering | Buyer_Name | Community_Name   |
			| Flooring         | autotest   | Westford 3s PH 2 |
			| Counter & Wall   | autotest   | Westford 3s PH 2 |


	#  #143
	@tc:2164 @clickthrough @bvt 
	Scenario Outline: DC43_Verify_DC_Buyers_Open_CW_overviewPage_Copy_modal
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When A buyer with the following attributes is opened: <Community_Name> and <Buyer_Name>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		#And The active <Service_Offering> design scenario is opened
		And the 'Copy' button is clicked in the CW scenario overview page
		Then a modal for copying the design scenario is displayed in the CW scenario overview page
		And Close <Modal_Name> pop-up window

		Examples:
			| Service_Offering | Buyer_Name | Community_Name   | Modal_Name |
			| Counter & Wall   | autotest   | Westford 3s PH 2 | CW_Copy    |

# #AllAbovepass
# #----------------- continued to DC_II


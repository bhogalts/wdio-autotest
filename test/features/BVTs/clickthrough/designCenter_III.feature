@test
Feature: HDS Design_Center_III Test-Suite

	Feature Description "This Feature validates the critical functionalities in Design Center section"
	# 26-32
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

#Buyers - Open - Flooring - Open - Open (Room)
	@tc:2154 @clickthrough @bvt @designCenter
	Scenario Outline: DC_III_24_Verify_DC_Buyers_Flooring_Open_RoomEditor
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

	
	@tc:2155 @clickthrough @designCenter
	Scenario Outline: DC_III_25_Verify_DC_Buyers_Flooring_Open_RoomEditor_Tabs(5)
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
	Scenario Outline: DC_III_26_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_Items_Button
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
	Scenario Outline: DC_III_27_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_New_Additional_Items_Cancel_Button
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
	Scenario Outline: DC_III_28_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add_Adjustments_Button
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
	Scenario Outline: DC_III_29_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_Add New Adjustment_Cancel_Button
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
	Scenario Outline: DC_III_30_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_SelectFromProdlist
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
	Scenario Outline: DC_III_31_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickProdSearch_Button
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
	Scenario Outline: DC_III_32_Verify_DC_Buyers_Open_Flooring_Open_RoomEditor_QuickPrdSearch_addProd
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		#And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And The active <Service_Offering> design scenario is opened
		And flooring Room Editor page for the room named <RoomName> is opened
		And the 'Go' button for quick product search is clicked in the flooring room editor page
		And A product is randomly selected for upgrade in the the flooring room editor product search modal
		#  Then the product for the room is changed to the selected product in the flooring room editor page
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   | RoomName           |
			| Flooring         | Pending      | Westford 3s PH 2 | Whole House Carpet |

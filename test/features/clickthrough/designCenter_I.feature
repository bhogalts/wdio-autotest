Feature: HDS Design_Center_I Test-Suite

	Feature Description "This Feature validates the critical functionalities in Design Center section"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:2131 @clickthrough @designCenter
	Scenario: DC_I_01_Verify_DC_Communities_page
		# Given HDS Home page is displayed
		When Communities page link under Design Center Menu is clicked
		Then Communities page of the Design Center Menu is loaded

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
		When Commission Forms page link under Design Center Menu is clicked
		Then the design center Commission Form page is loaded

	@tc:2134 @clickthrough @designCenter
	#Communities - Open - Home Sites
	Scenario: DC_I_04_Verify_DC_Communities_page_Open_Homesites_list_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		When the Homesite setup link is clicked in the design center community home page
		Then the Homesite list page for the design center community is loaded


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

	@tc:2136 @clickthrough @designCenter @wip1
	#Communities - Open - Home Sites - Open
	Scenario: DC_I_06_Verify_DC_Communities_page_Open_Homesites_editor_page
		# Given HDS Home page is displayed
		Given Communities page link under Design Center Menu is clicked
		And the open button is clicked for the first Community in the Design Center Communities list page
		And the Homesite setup link is clicked in the design center community home page
		When the Edit button is clicked for a randomly selected homesite in the design center Community Homesite list page
		Then the Homesite editor or information page for the design center community homesite is loaded
		Then ignore Homesite unsaved alert message and go back

	@tc:2137 @clickthrough @bvt @designCenter @wip1
	Scenario: DC_I_07_Verify_DC_Buyers_page
	 Given HDS Home page is displayed
		When Buyers page link under Design Center Menu is clicked
		Then the Buyers list page is loaded


	#Buyers -  New
	#190
	@tc:2138 @clickthrough @designCenter
	Scenario: DC_I_08_Verify_DC_Buyers_page_New_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When the New button is clicked in the Buyers List Page
		Then The buyers info page loaded

	@tc:2139 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_09_Verify_DC_Buyers_Info_Page
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		Then The buyers info page loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	@tc:2140 @clickthrough @designCenter @wip
	Scenario Outline: DC_I_10_Verify_DC_Buyers_Info_Page_Estimate_Monthly_Payment_button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the Estimate Monthly Payment button is clicked in the Buyer's Info page
		Then a new window for displaying the buyer's monthly payment is loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |


	@tc:2141 @clickthrough @bvt @designCenter @wip
	Scenario Outline: DC_I_11_Verify_DC_Buyers_Info_Page_Additional_Buyer_info_Button
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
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
	@tc:2143 @clickthrough @designCenter @wip
	Scenario Outline: DC_I_13.1_Verify_DC_BuyerInfo_ViewQuote_For_Flooring_Service_Offerings
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Flooring         | Pending      | Westford 3s PH 2 |

	@tc:2143 @clickthrough @designCenter @wip
	Scenario Outline: DC_I_13.2_Verify_DC_BuyerInfo_ViewQuote_For_CW_Service_Offerings
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	@tc:2143 @clickthrough @designCenter @wip
	Scenario Outline: DC_I_13.3_Verify_DC_BuyerInfo_ViewQuote_For_LSO_Service_Offerings
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for <Service_Offering> service offering in the buyer info page
		Then The Buyers Report page is loaded for <Service_Offering>
		Examples:
			| Service_Offering  | Buyer_Status | Community_Name   |
			| Lifestyle Options | Pending      | Westford 3s PH 2 |

	@tc:2144 @clickthrough @bvt @designCenter
	Scenario Outline: DC_I_14_Verify_DC_Buyers_ViewQuote_page_to_Open_Flooring_Tracer_Diagram_Link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the view Quote Button is clicked for Flooring service offering in the buyer info page
		And the link for the first tracer diagram listed is clicked in the Buyer Report page
		Then A new window for displaying tracer diagram selected from Buyer Report page is loaded
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |


	@tc:2168 @clickthrough @bvt @designCenter @wip
	Scenario Outline: DC_I_15_Verify_DC_Buyers_Open_All_ServiceOfferings(3)_ViewQuoteHistory_Link
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the 'View Quote History' button is clicked in the buyer info page for <Service_Offering> service offering
		And the 'View' link is clicked in Quote History modal for the first quote listed in the Buyer information page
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
	Scenario Outline: DC_I_16_Verify_DC_Buyers_Open_all_ServiceOfferings(3)_Pages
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


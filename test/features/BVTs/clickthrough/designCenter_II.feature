@test
Feature: HDS Design_Center_II

	Feature Description "This Feature validates the critical functionalities in Design Center section, continued from first (DC_I)"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	##=====================DESIGN CENTER=======================================
	### All tests Pass

	# # Buyers - Open - CW - Open
	# # Buyers - Open - Flooring - Open
	@tc:2163 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_01_Verify_DC_ServiceOffering(2)_Open_a_Design_Scenario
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
	@tc:2164 @clickthrough @bvt @designCenter22
	Scenario Outline: DC_II_02_Verify_DC_Buyers_Open_CW_overviewPage_Copy_modal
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
	Scenario Outline: DC_II_03_Verify_DC_Buyers_Open_CW_NewScenario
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
	Scenario Outline: DC_II_04_Verify_DC_Buyers_Open_ServiceOffering(2)_ViewLatestQuote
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
	Scenario Outline: DC_II_05_Verify_DC_Buyers_Open_ServiceOffering(3)_ViewQuoteHistory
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

	#Buyers - Open - View Quote History -view Link (flooring)
	#Buyers - Open - View Quote History -view Link (cw)
	#Buyers - Open - View Quote History -view Link (lifestyle options)
	@tc:2168 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_06_Verify_DC_Buyers_Open_ServiceOffering(3)_ViewQtHistory_View_Link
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

	#  Buyers - Open - Reports
	@tc:2169 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_07_Verify_DC_Buyers_Open_reports_Page
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And User Navigates to The Buyer's Report page in DC
		Then the Buyer's report page loads successfully
		Examples:
			| Buyer_Status | Community_Name   |
			| Pending      | Westford 3s PH 2 |

	##----------------------------
	#  #Buyers - Open - Reports - Options Details (Preliminary)
	#  #Buyers - Open - Reports - Flooring Selector (Preliminary)
	#  #Buyers - Open - Reports - Design Summary Buyer (Preliminary)6
	@tc:2170 @clickthrough @designCenter
	Scenario Outline: DC_II_08_Verify_DC_Buyers_Open_Report_links(9)
		# Given HDS Home page is displayed
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And User Navigates to The Buyer's Report page in DC
		And the <Report_Type> link is cliked in the buyer's report page
		Then the <Expected_Page> page of the selected <Report_Type> of the Buyer is loaded
		Examples:
			| Report_Type                     | Expected_Page                                              | Community_Name   | Buyer_Status |
			| hypDesignBuyerSummary           | Configure Buyer Summary Report - HDS                       | Westford 3s PH 2 | Pending      |
			| hypSaleCalculatorSummary        | SalesCalculatorSummary(Flooring Design_315159)             | Westford 3s PH 2 | Pending      |
			| hypCalculatorBreakdown          | CalculatorBreakdown(Job_159338)                            | Westford 3s PH 2 | Pending      |
			| hypCWCalculatorBreakdownReport  | CalculatorBreakdownWallQuote(Counter & Wall Design_159338) | Westford 3s PH 2 | Pending      |
			| hypJobReport                    | HDS (QA) - Configure Job Detail Report - HDS               | Westford 3s PH 2 | Pending      |
			| hypDesignJobSummary             | HDS (QA) - Configure Job Summary Report - HDS              | Westford 3s PH 2 | Pending      |
			| hypDesignBuilderSummary         | Configure Participant Summary Report - HDS                 | Westford 3s PH 2 | Pending      |
			| hypDesignBuyerSummaryqd         | Configure Buyer Summary Report - HDS                       | Westford 3s PH 2 | Pending      |
			| hypQuoteSummaryByCategoryReport | Quote Summary By Category Report - HDS                     | Westford 3s PH 2 | Pending      |
	#| Option Details_Preliminary                    | Report Viewer                        | 0AutmtionTier1_Dont_delete   | AutoTstBuyer |
	#| Flooring Selector_Preliminary                 | Report Viewer                        | 0AutmtionTier1_Dont_delete   | AutoTstBuyer |
	#| Design Summary Buyer_Preliminary              | Configure Buyer Summary Report       | the first	   | Automation101 |
	#| Sales Calculator Summary_Preliminary		    | sales calculator summary             | the first       | Automation101 |
	#| Flooring Quote Calculator Breakdown           | flooring calculator breakdown        | the first	   | Automation101 |
	#| Counter and Wall Quote Calculator Breakdown   | counterandwall calculator breakdown  | the first       | Automation101 |
	#| Job Report Material and Labor Breakdown_Quote | Configure Job Detail Report          | the first	   | Automation101 |
	#| Design Summary Job_Quote                      | Configure Job Summary Report - HDS   | the first	   | Automation101 |
	#| Design Summary Participant_Quote              | Configure Participant Summary Report | the first	   | Automation101 |
	#| Design Summary Buyer_Quote                    | Configure Buyer Summary Report       | the first	   | Automation101 |
	#| Room Allowance Summary By Category_Quote      | Quote Summary By Category Report     | the first	   | Automation101 |


	#Buyers - Open -Reports - Flooring Quote Calculator Breakdown

	#Buyers - Open - CW - Open -  Scenario details page (open area)
	@tc:2171 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_09_Verify_DC_Buyers_Open_CW_scneario_details_page
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		Then the CW design scenario details page is loaded
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |


	#Buyers - Open - CW - Open -  Scenario details page (open area) - Change Pattern
	#243
	@tc:2172 @clickthrough @designCenter
	Scenario Outline: DC_II_10_Verify_DC_Buyers_Open_CW_Details_Page_Pattern_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Change layout button is clicked in the CW design scenario details page
		Then the layout selection modal is displayed in the CW scenario details page
		Then Close "ChangeLayout" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |


	# #Buyers - Open - CW - Open -  Scenario details page (open area) - Change Grout
	@tc:2173 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_11_Verify_DC_Buyers_Open_CW_Details_Page_Change_Grout_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Select Grout button is clicked in the CW design scenario details page
		Then the Grout selection modal is displayed in the CW scenario details page
		Then Close "SelectGrout" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	# #Buyers - Open - CW - Open -  Scenario details page (open area) - Opt. Design Feat.
	@tc:2174 @clickthrough @designCenter
	Scenario Outline: DC_II_12_Verify_DC_Buyers_Open_CW_Details_Page_Optional_Design_Feature_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Optional Design Feature buttn is clicked in the CW design scenario details page
		Then the Optional Design Feature selection modal is displayed in the CW scenario details page
		Then Close "DesignsFeatures" Modal

		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	# #Buyers - Open - CW - Open -  Scenario details page (open area) - Speciality Items
	@tc:2175 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_13_Verify_DC_Buyers_Open_CW_Details_Page_Specialty_Items_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Speciality Items buttn is clicked in the CW design scenario details page
		Then the Speciality Items selection modal is displayed in the CW scenario details page
		Then Close "SpecialityItems" Modal

		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	# #Buyers - Open - CW - Open -  Scenario details page (open area) - Extras
	@tc:2176 @clickthrough @designCenter
	Scenario Outline: DC_II_14_Verify_DC_Buyers_Open_CW_Details_Page_Extras_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Extras button is clicked in the CW design scenario details page
		Then the Optional Extras selection modal is displayed in the CW scenario details page
		Then Close "CWExtras" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |


	# #Buyers - Open - CW - Open -  Scenario details page (open area) - Adjustments
	@tc:2177 @clickthrough @bvt @designCenter
	Scenario: DC_II_15_Verify_DC_Buyers_Open_CW_Details_Page_Adjustments_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Adjustments buttn is clicked in the CW design scenario details page
		Then the Adjustments modal is displayed in the CW scenario details page
		Then Close "Adjustments" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

	#Buyers - Open - CW - Open -  Scenario details page (open area) - Design Feat. Search
	@tc:2178 @clickthrough @bvt @designCenter
	Scenario Outline: DC_II_16_Verify_DC_Buyers_Open_CW_Details_Page_Design_Feature_Search_Button
		Given Buyers page link under Design Center Menu is clicked
		When a buyer with the given attributes is opened, Name: <Community_Name> and Status: <Buyer_Status>
		And the link for the <Service_Offering> scenario list or Options selector page is clicked
		And The active <Service_Offering> design scenario is opened if Svc Offering is Flooring or CW
		And the link for one of the areas listed in the CW Scenario overview page is clicked
		And the Search button for any one of the required design features is clicked in the CW design scenario details page
		Then the Product Search modal is displayed in the CW scenario details page
		Then Close "ProductSearch" Modal
		Examples:
			| Service_Offering | Buyer_Status | Community_Name   |
			| Counter & Wall   | Pending      | Westford 3s PH 2 |

@test
Feature: HDS Community_Management_I Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management section. The feature is devided in two files, continued in CM_II"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#Communities list
	#105
	@tc:300 @clickthrough @communityManagement
	Scenario: CM_I_01_Verify_Community_Communities_List_page
		Given HDS Home page is displayed
		When Communities page link under Community Management Menu is clicked
		Then Communities page of the Community Management Menu is loaded

	#111
	@tc:301 @clickthrough @communityManagement @wip1
	Scenario Outline: CM_I_02_Verify_Community_HomePage
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		Then Community info page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Community Setup (tab)
	# #CM - Open - Report Setup (tab)
	# #CM - Open  - Email Setup (tab)
	# #CM - Open  - Calculation Setup (tab)
	# #CM - Open  - Contact Setup (tab)
	# #CM - Open  - Service Offerings (tab)
	@tc:302 @clickthrough @communityManagement
	Scenario Outline: CM_I_03_Verify_Community_HomePage_Tabs(6)
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And the tab <CommunityTab> is clicked in the Community Home page
		Then the panel <CommunityPanel> for <CommunityTab> tab is displayed in the Community Home page
		Examples:
			| CommunityTab      | Community_Name   | CommunityPanel               |
			| Community Setup   | Westford 3s PH 2 | Community Information:       |
			| Report Setup      | Westford 3s PH 2 | Report Disclosure Statements |
			| Email Setup       | Westford 3s PH 2 | Email Templates              |
			| Calculation Setup | Westford 3s PH 2 | Builder Calculation Method:  |
			| Contact Setup     | Westford 3s PH 2 | Add New Contact              |
			| Service Offerings | Westford 3s PH 2 | Service Offerings:           |

	#CM - Open - Community Setup - Add Contact - Add New Contact
	@tc:303 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_I_04_Verify_Community_HomePage_ContactSetup_Add_New_Contact
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And the tab <CommunityTab> is clicked in the Community Home page
		And the Add New Contact link is clicked in the contact setup tab of the community home page
		Then a new row is added to the contact setup tab of the community home page
		Examples:
			| CommunityTab  | Community_Name   |
			| Contact Setup | Westford 3s PH 2 |

	#Builders (Community Management)
	#101
	@tc:304 @clickthrough @communityManagement
	Scenario: CM_I_05_Verify_Community_Builders
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When the Builders Link is clicked under community management
		Then The builders list page for the community is loaded

	# #Builders - Open (Community Management)
	# #102
	@tc:305 @clickthrough @communityManagement
	Scenario: CM_I_06_Verify_Community_Builders_Open
		#Given HDS Home page is displayed
		Given the Builders Link is clicked under community management
		When the Open button is clicked for the first builder listed in the Community Builders list page
		Then the community Builder Editor page is opened


	#Builders - New (Community Management)
	#104
	@tc:306 @clickthrough @communityManagement
	Scenario: CM_I_07_Verify_Community_Builders_New
		#Given HDS Home page is displayed
		Given the Builders Link is clicked under community management
		When the New button is clicked in the Community builders list page
		Then the community Builder Editor page is opened

	#CM - Open - Community Setup - Add New cutoff
	#119
	@tc:307 @clickthrough @communityManagement @bvt @wip1
	Scenario Outline: CM_I_08_Verify_Community_HomePage_Add_New_Cutoff
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And the Add New Cutoff button is clicked in the community home page
		Then the LSO cutoff page for the community is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Community Setup -Open LSO cutff
	#12
	@tc:308 @clickthrough @communityManagement
	Scenario: CM_I_09_Verify_Community_HomePage_Open_LSO_Cutoff
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And the Open button is clicked for a randomly selected LSO Cutoff in the community home page
		Then the LSO cutoff page for the community is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Prod Setup
	#121
	@tc:309 @clickthrough @communityManagement @bvt
	Scenario: CM_I_10_Verify_Community_ProdSetupPage
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Product Setup Link under Community Management
		Then the Community Product setup page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Prod Setup	- Open
	#121
	@tc:310 @clickthrough @communityManagement
	Scenario: CM_I_11_Verify_Community_ProdSetupPage_Open
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Product Setup Link under Community Management
		And the Open button is clicked for a randomly selected product in the community product setup list page
		Then the Product Editor page for the community product setup is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Prod Setup	- Open
	#121
	@tc:311 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_I_12_Verify_Community_ProdSetupPage_Open_ViewHistory
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Product Setup Link under Community Management
		And the Open button is clicked for a randomly selected product in the community product setup list page
		And the history button in the community product setup product editor page is clicked
		Then the history modal for the selected Product of the community product setup is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Standards Setup
	#126
	@tc:2193 @clickthrough @communityManagement
	Scenario Outline: CM_I_13_Verify_Community_Standard_Setup_page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		When User clicks on Standards Setup link under Community Management
		Then the Community Standards setup page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Standards Setup - Edit
	#127
	@tc:2194 @clickthrough @communityManagement
	Scenario Outline: CM_I_14_Verify_Community_Standard_Setup_page_edit_Prod
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Standards Setup link under Community Management
		And User clicks on Edit button for one of the standard products listed in the Community standard setup page
		Then the product search modal is displayed in the community standard setup page
		Then Close "SearchProducts" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Standards Setup - Add Product
	#128
	@tc:2195 @clickthrough @communityManagement
	Scenario Outline: CM_I_15_Verify_Community_Standard_Setup_page_Add_Products
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Standards Setup link under Community Management
		And User clicks on 'Add Product' button in the Community standard setup page in Flooring
		Then the product search modal is displayed in the community standard setup page
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Standards Setup - Flooring Standard products (tab)
	#130
	@tc:2196 @clickthrough @communityManagement
	Scenario Outline: CM_I_16_Verify_Community_Standard_Setup_page_Flooring_Tab(3)
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Standards Setup link under Community Management
		And the <tabname> is clicked in the Community standard setup page
		Then <Categories> are displayed in the Community standard setup page
		Examples:
			| tabname      | Categories        | Community_Name   |
			| flooring_tab | flooring_products | Westford 3s PH 2 |
			| cw_tab       | cw_products       | Westford 3s PH 2 |
			| edge_tab     | edge_types        | Westford 3s PH 2 |

	#CM - Open - Floor Plans
	@tc:2197 @clickthrough @communityManagement
	Scenario Outline: CM_I_17_Verify_Community_FloorPlan_Page
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		Then the Community Floor Plan list page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Group Setup
	@tc:2198 @clickthrough @communityManagement  @cm1
	Scenario Outline: CM_I_18_Verify_Community_FlooringGrpSetUp_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Group Link under Community Management
		Then the Community Flooring Group list page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - LifeStyle Option
	@tc:2199 @clickthrough @communityManagement  @cm1
	Scenario Outline: CM_I_19_Verify_Community_LSO_list_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And Lifestyle Options Link is clicked under Community Management
		Then the Community Lifestyle Options list page is displayed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - LifeStyle Options  - Open
	#169
	@tc:2200 @clickthrough @communityManagement @bvt1  @cm1
	Scenario Outline: CM_I_20_Verify_Community_LSO_list_Page_Open
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And Lifestyle Options Link is clicked under Community Management
		And the Open button is clicked for a randomly selected LSO in the community LSO page
		Then the Community LSO editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - LifeStyle Options  - New
	#167
	@tc:2201 @clickthrough @communityManagement
	Scenario Outline: CM_I_21_Verify_Community_LSO_list_Page_New
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And Lifestyle Options Link is clicked under Community Management
		And the New button is clicked in the community LSO page
		Then the Community LSO editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# LifeStyle Options - all
	@tc:2202 @clickthrough @communityManagement  @cm1
	Scenario Outline: CM_I_22_Verify_Community_LSO_all_options(4)
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Lifestyle Options <link> under Community Management
		Then the Community Lifestyle Options <linkpage> is loaded
		Examples:
			| Community_Name   | link        | linkpage                                       |
			| Westford 3s PH 2 | plan_import | HDS (QA) - Lifestyle Options Plan Import - HDS |
			| Westford 3s PH 2 | import      | HDS (QA) - Lifestyle Options Import - HDS      |
			| Westford 3s PH 2 | export      | Lifestyle Options Export - HDS                 |
			| Westford 3s PH 2 | plan_export | HDS (QA) - Lifestyle Options Plan Export - HDS |

	#  CM - Open - LifeStyle Options Export  - View Options
	#173
	@tc:2203 @clickthrough @communityManagement @wip1
	Scenario Outline: CM_I_23_Verify_Community_LSO_Option_Export_ViewOption_button
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Lifestyle Options <link> under Community Management
		And the View Options button is clicked in the community LSO <link> page
		Then the options table is displayed in the community LSO <link> page
		Examples:
			| Community_Name   | link   |
			| Westford 3s PH 2 | export |

	#CM - Open - LifeStyle Options   -  Plan Export - View Options
	#177
	@tc:2204 @clickthrough @bvt @communityManagement @wip1
	Scenario Outline: CM_I_24_Verify_Community_LSO_Plan_Export_ViewOption_button
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Lifestyle Options <link> under Community Management
		And the View Options button is clicked in the community LSO <link> page
		Then the options table is displayed in the community LSO <link> page
		Examples:
			| Community_Name   | link        |
			| Westford 3s PH 2 | plan_export |

	#CM - Open - Homesites
	@tc:2205 @clickthrough @communityManagement @wip1
	Scenario Outline: CM_I_25_Verify_Community_Homesite_Setup_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		Then the Community Homesite Setup page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Homesites   - Open
	@tc:2206 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_I_26_Verify_Community_Homesite_Setup_Page_Edit
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		When the Edit button for the first homesite listed in the commmunity Homesite setup page is clicked
		Then the Community Homesite Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Homesites   - New
	@tc:2207 @clickthrough @communityManagement
	Scenario Outline: CM_I_27_Verify_Community_Homesite_Setup_Page_New
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		And the New button is clicked in the commmunity Homesite setup page
		Then the Community Homesite Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Copy Utilities
	@tc:2208 @clickthrough @communityManagement
	Scenario Outline: CM_I_28_Verify_Community_Copy_Utilities_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Copy Utilities Link under Community Management
		Then the Community Copy Utilities page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Extra rules
	@tc:2209 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_I_29_Verify_Community_Flring_Extra_Rules_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		Then the Community Flooring Extra rules page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Extra rules - New
	@tc:2210 @clickthrough @communityManagement
	Scenario Outline: CM_I_30_Verify_Community_Flring_ExtraRules_New_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the New button is clicked in the Flooring Extra Rules list page
		Then the Flooring Extra Rules Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Extra rules - Edit
	@tc:2211 @clickthrough @communityManagement
	Scenario Outline: CM_I_31_Verify_Community_Flooring_ExtraRules_Open
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the first flooring extra rule is opened from the Flooring Extra Rules list page
		Then the Flooring Extra Rules Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Flooring Extra rules - New - Select a Product
	# @tc:2211 @clickthrough
	# Scenario: CM_I_32_Verify_Community_Flring_ExtraRules_New_SelctProduct
	# 	Given HDS Home page is displayed
	# 		And Communities list page is opened
	# 		And User opens community named Bella Fiore-25522250000
	# 		And User clicks on Flooring Extra rules Link under Community Management
	# 		And the New button is clicked in the Flooring Extra Rules list page
	# 	#When the 'Select a Product' button is clicked in the Flooring Extra Rules Editor Page
	# 	#Then the flooring Extra Selector dialog is displayed in the Flooring Extra Rules Editor Page


	#CM - Open - Flooring Extra rules - New - Change Plans and Take offs
	@tc:2212 @clickthrough @communityManagement
	Scenario: CM_I_33_Verify_Community_Flring_ExtraRules_New_ChangePlansAndTakeOffs
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the New button is clicked in the Flooring Extra Rules list page
		And the 'Change Plans and Takeoffs' button is clicked in the Flooring Extra Rules Editor Page
		Then the Change Plans and Takeoffs dialog is displayed in the Flooring Extra Rules Editor Page
		Then Close "ChangePlansTakeoffs" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# # CM - Open - Flooring Extra rules - Edit - Change
	# @tc:2213 @clickthrough
	# Scenario: CM_I_34_Verify_Community_Flring_ExtraRules_Open_ChangeBttn
	# 	Given HDS Home page is displayed
	# 		And Communities list page is opened
	# 		And User opens community named Bella Fiore-25522250000
	# 		And User clicks on Flooring Extra rules Link under Community Management
	# 		And the first flooring extra rule is opened from the Flooring Extra Rules list page
	# 	When the 'Change' button is clicked in the Flooring Extra Rules Editor Page
	# 	Then the flooring Extra Selector dialog is displayed in the Flooring Extra Rules Editor Page

	#CM - Open - Flooring Extra rules - Edit - Change Plans and Take offs
	@tc:2214 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_I_35_Verify_Community_Flooring_ExtraRules_Open_ChangePlansAndTakeOffs
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the first flooring extra rule is opened from the Flooring Extra Rules list page
		And the 'Change Plans and Takeoffs' button is clicked in the Flooring Extra Rules Editor Page
		Then the Change Plans and Takeoffs dialog is displayed in the Flooring Extra Rules Editor Page
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |




########## CONTINUED TO communityManagement_II.feature

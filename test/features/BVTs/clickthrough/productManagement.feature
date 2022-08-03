@test
Feature: HDS PRODUCT MANAGEMENT_I

	Feature Description "This feature validates the Business Functionality of the HDS Product Management"
# ### All scenerios pass -- Tanvir
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# ##PRODUCT MANAGEMENT========================================================
	
	@tc:2103 @clickthrough @productManagement
	#Product Management - Catalogs
	Scenario: PM01_Verify_Prod_Mgmt_Catalogs_page
		# Given HDS Home page is displayed
		When  Catalogs page link under Product Management Menu is clicked
		Then  Catalogs page is loaded

	@tc:2104 @clickthrough @bvt @productManagement
	#Product Management - Catalogs - Edit
	Scenario: PM02_Verify_Prod_Mgmt_Catalogs_page_Edit_catalog
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When the Edit button for the first catalog listed is clicked
		Then  Excluded Offering text element is displayed

	@tc:2105 @clickthrough @bvt @productManagement
	#Product Management - Catalogs - Show Products
	Scenario: PM03_Verify_Prod_Mgmt_Catalogs_page_showProducts
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When the Show Products button for the first catalog listed is clicked
		Then Product List page is loaded

	@tc:2106 @clickthrough @bvt @productManagement
	#Product Management - Catalogs - New
	Scenario: PM04_Verify_Prod_Mgmt_Catalogs_page_New_catalog
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When new button is clicked in the Catalog list page
		Then  the catalog drop down field is displayed

	@tc:2107 @clickthrough @productManagement
	# Product Management Product list
	Scenario: PM05_Verify_Prod_Mgmt_Product_List_page
		# Given HDS Home page is displayed
		When  Product List page link under Product Management Menu is clicked
		Then  Product List page is loaded


	#Product list - Import
	#137
	@tc:2107 @clickthrough @bvt @productManagement
	Scenario: PM06_Verify_Prod_Mgmt_Product_List_Import
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		When the Import button in the Product list page is clicked
		Then Subscriber Catalog Import page is loaded

	@tc:PM_2108 @clickthrough @productManagement
	#Product list - Open
	#81
	Scenario: PM07_Verify_Prod_Mgmt_Product_Editor_page
		# Given HDS Home page is displayed
		Given Product List page link under Product Management Menu is clicked
		When the Open button for the first product listed in the Product list page is clicked
		Then Product Editor page is loaded

	@tc:2109 @clickthrough @bvt @productManagement
	#Product list - Open - Open communities
	#82
	Scenario: PM08_Verify_Prod_Mgmt_Product_Editor_OpenComms
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When the 'Open Communities' link is clicked in the Details tab in Product Editor page
		Then Communities page of the Community Management Menu is loaded

	@tc:2110 @clickthrough @bvt @productManagement
	#Product list - Open - Any Open  Buyer Scenario
	#83
	Scenario: PM09_Verify_Prod_Mgmt_Product_Editor_OpenAnyBuyerScenario
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When the 'Any Open Buyer Scenarios' link is clicked in the Details tab in Product Editor page
		Then the Buyers list page is loaded

	# @tc:21109 @clickthrough @productManagement
	# #Product list - Open - Any Open  Buyer Scenario
	# #83
	# Scenario: PM10_Verify_Prod_Mgmt_Product_Editor_OpenAnyBuyerScenario_Summary_table
	# 	# Given HDS Home page is displayed
	# 	Given  Product List page link under Product Management Menu is clicked
	# 	When the Open button for the first product listed in the Product list page is clicked
	# 	Then Check the data on product editor page under Summary Table

	@tc:21110 @clickthrough @bvt @productManagement
	#Product list - Open - Any Open  Buyer Scenario
	#83
	Scenario: PM11_Verify_Prod_Mgmt_Product_Editor_CostTab
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When clicking on the Cost Tab
		Then Check the data on product editor page under Details Table

	@tc:21111 @clickthrough @bvt @productManagement
	#Product list - Open - Any Open  Buyer Scenario
	#83
	Scenario: PM12_Verify_Prod_Mgmt_Product_Editor_SummaryTab
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When clicking on the Summary Tab
		Then Check the data on product editor page under Details Table

	@tc:21112 @clickthrough @productManagement
	#Product list - Open - Any Open  Buyer Scenario
	#83
	Scenario: PM13_Verify_Prod_Mgmt_Product_Editor_DetailsTab
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When clicking on the Details Tab
		Then Check the data on product editor page under Details Table

	@tc:21111 @clickthrough @productManagement
	#Product list - Open - Any Open  Buyer Scenario
	#83
	Scenario: PM14_Verify_Prod_Mgmt_Product_Editor_OpenAnyBuyerScenario
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		When the Open button for the first product listed in the Product list page is clicked
		Then Check the data on product editor page under Summary Table

	@tc:2111 @clickthrough @bvt @productManagement
	#Product list - Open - Open Buyer Active Scenario
	#85
	Scenario: PM15_Verify_Prod_Mgmt_Product_Editor_OpenBuyerActiveScenarios
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		And the Open button for the first product listed in the Product list page is clicked
		When the 'Open Buyer Active Scenarios' link is clicked in the Product Editor page#
		Then the Buyers list page is loaded

	@tc:PM_2100 @clickthrough @productManagement
	Scenario: PM16_Verify_Prod_Mgmt_Product_Editor_New_Button_click
		# Given HDS Home page is displayed
		Given  Product List page link under Product Management Menu is clicked
		When the New button in the Product list page is clicked
		Then the product information page is loaded

	@tc:2112 @clickthrough @productManagement
	# 86 Global HDS Catalog Search - HDS
	Scenario: PM17_Verify_Global_HDS_Catalog_Search
		# Given HDS Home page is displayed
		When  Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then  Global HDS Catalog Search List page is loaded

	# Scenario: PM18_Verify_Global_HDS_Catalog_Search_for_SAPNumber
	# 	# Given HDS Home page is displayed
	# 	When  Global HDS Catalog Search List page link under Product Management Menu is clicked
	# 	Then Global HDS Catalog Search List page is loaded
	# 	   And Write * on SAP Number textbox and Searched
	# 	   And verify the search filter products according to the given keyword
	# 	   And click on Export Button to export the product to the spreadsheet

	### tested all pass above Tan
	# 	#05EE
	@tc:2113 @clickthrough @productManagement
	Scenario: PM19_Verify_Global_HDS_Catalog_Search_for_Style_Number
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write F70ACCE on Style Number textbox and Searched
		And verify the search filter products according to the given keyword for Style Number

	#F70ACCE
	@tc:2114 @clickthrough @bvt @productManagement
	Scenario: PM20_Verify_Global_HDS_Catalog_Search_for_Style_Type
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write COMMERCIAL LEVEL CUT LOOP on Style Type textbox and Searched
		And verify the search filter products according to the given keyword for Style Type

	# Scenario: PM21_Verify_Global_HDS_Catalog_Search_for_Sales_Description
	# 	# Given HDS Home page is displayed
	# 	When Global HDS Catalog Search List page link under Product Management Menu is clicked
	# 	Then Global HDS Catalog Search List page is loaded
	# 	And  Write THRESHOLD  on Sales Description textbox and Searched

	# 	#THRESHOLD
	@tc:2115 @clickthrough @productManagement
	Scenario: PM22_Verify_Global_HDS_Catalog_Search_for_Style_Name
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write ante on Style Name textbox and Searched
		And verify the search filter products according to the given keyword for Style Name

	@tc:2116 @clickthrough @bvt @productManagement
	Scenario: PM23_Verify_Global_HDS_Catalog_Search_for_Vendor
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write ARIZONA TILE LLC 11067 on Vendor textbox and Searched
		And verify the search filter products according to the given keyword for vendor

	@tc:2117 @clickthrough @bvt @productManagement
	Scenario: PM24_Verify_Global_HDS_Catalog_Search_for_ILG_Number
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write ILG-1001-10040 on ILG Number textbox and Searched
		And verify the search filter products according to the given keyword for ILG Number


	@tc:2118 @clickthrough @productManagement
	Scenario: PM25_Verify_Global_HDS_Catalog_Search_for_Product_Category
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write hardwood on Product Category textbox and Searched
		And verify the search filter products according to the given keyword for Product Category

	@tc:2119 @clickthrough @bvt @productManagement
	Scenario: PM26_Verify_Global_HDS_Catalog_Search_for_Color_Name
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And  Write TOUR  on Color Name textbox and Searched
		And verify the search filter products according to the given keyword for Color Name

	#Product Report
	#88
	@tc:21200 @clickthrough  @productManagement
	Scenario: PM27_Verify_Prod_Mgmt_Product_Types_List_page
		# Given HDS Home page is displayed
		When  Product Reports page link under Product Management Menu is clicked
		Then  Product Reports page is loaded

	#Product Report
	#88
	@tc:21201 @clickthrough @bvt @productManagement
	Scenario: PM28_Verify_Prod_Mgmt_Product_Types_List_page
		# Given HDS Home page is displayed
		Given Product Reports page link under Product Management Menu is clicked
		And Product Reports page is loaded
		When enter date and click on download button
		Then an excel product report downloaded

	#Product Type
	#88
	@tc:2120 @clickthrough @productManagement
	Scenario: PM29_Verify_Prod_Mgmt_Product_Types_List_page
		# Given HDS Home page is displayed
		When  Product Types page link under Product Management Menu is clicked
		Then  Product Types  page is loaded

	#Product Type - Open
	#89
	@tc:2121 @clickthrough1 @productManagement
	Scenario: PM30_Verify_Prod_Mgmt_Product_Types_Editor_page
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		When the Open button for the first product type in the product types list page is clicked
		Then  Product Types Editor page is loaded

	@tc:21210 @clickthrough1 @bvt @productManagement
	Scenario: PM31_Verify_Prod_Mgmt_Product_Types_Editor_page
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		And the Open button for the first product type in the product types list page is clicked
		And  Product Types Editor page is loaded
		When the product View History button is clicked
		Then flooring labor history pop over to the right


	#Install Methods - Open
	#93

	#Install Methods - New
	#94

	#Install Methods - Open -  View history
	#96

	##Product Type - New
	#90
	@tc:2122 @clickthrough  @productManagement
	Scenario: PM32_Verify_Prod_Mgmt_Product_Types_List_page_New
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		When the New button in the Product Type list page is clicked
		Then  Product Types Editor page is loaded

	@tc:2123 @clickthrough  @productManagement
	Scenario: PM33_Verify_Prod_Mgmt_Install_Methods_page
		# Given HDS Home page is displayed
		When  Install Methods page link under Product Management Menu is clicked
		Then  Install Methods list page is loaded


	@tc:2124 @clickthrough @bvt @productManagement
	#Install Methods - Open
	#93
	Scenario: PM34_Verify_Prod_Mgmt_Install_Methods_Editor_Page
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the Open button for the first Install method is clicked in the Install methods page
		Then the install Methods Editor page is loaded

	#Install Methods - New
	#94
	@tc:2125 @clickthrough  @productManagement
	Scenario: PM35_Verify_Prod_Mgmt_Install_Methods_page_New
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the New button is clicked in the Install Methods list page
		Then the install Methods Editor page is loaded

	#Install Methods - New
	#94
	@tc:21250 @clickthrough1 @bvt @productManagement
	Scenario: PM36_Verify_Prod_Mgmt_Install_Methods_page_Import_Export_XLS
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When Import or Export XLS button is clicked in the Product Install Methods list page
		Then Import Install Methods modal displayed
		Then Close "ImportInstall" Modal

	#Install Methods - New
	#94
	@tc:21251 @clickthrough @bvt @productManagement
	Scenario: PM37_Verify_Prod_Mgmt_Install_Methods_page_Export_To_XLS
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When Export XLS button is clicked in the Product Install Methods list page
		Then an excel product report downloaded

	#Install Methods - Open -  View history
	#96
	@tc:2126 @clickthrough @productManagement
	Scenario: PM38_Verify_Prod_Mgmt_Install_Methods_Editor_ViewHistory
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		And the Open button for the first Install method is clicked in the Install methods page
		When the View button is clicked in the Install Method Editor page
		Then the Install Method History page is loaded

	@tc:2127 @clickthrough @bvt @productManagement
	Scenario Outline: PM39_Verify_Prod_Mgmt_Install_Methods_Group_pages
		# Given HDS Home page is displayed
		When  the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		Then  the <ServiceOffering> Install Methods Group page is loaded
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	@tc:2128 @clickthrough @bvt @productManagement
	Scenario Outline: PM40_Verify_Prod_Mgmt_Install_Methods_Group_pg_Edit_bttn_FL
		# Given HDS Home page is displayed
		Given  the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring
		Then  the selected install method group displays in edit mode in the in the Install Method group page
		Examples:
			| ServiceOffering |
			| Flooring        |

	@tc:2129 @clickthrough @bvt @productManagement
	Scenario Outline: PM41_Verify_Prod_Mgmt_Install_Methods_Group_pg_Edit_bttn
		# Given HDS Home page is displayed
		Given  the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for CW
		Then  the selected install method group displays in edit mode in the in the Install Method group page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	@tc:2130 @clickthrough @productManagement
	Scenario Outline: PM42_Verify_Prod_Mgmt_Install_Methods_Group_pg_delete_bttn_CW
		# Given HDS Home page is displayed
		Given  the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for CW
		Then a confirmation dialog or alert is displayed in the Install Method group page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	@tc:2131 @clickthrough @bvt @productManagement
	Scenario Outline: PM43_Verify_Prod_Mgmt_Install_Methods_Group_pg_delete_bttn_Flooring
		# Given HDS Home page is displayed
		Given  the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring
		Then a confirmation dialog or alert is displayed in the Install Method group page
		Examples:
			| ServiceOffering |
			| Flooring        |
# ### All scenerios pass -- Tanvir
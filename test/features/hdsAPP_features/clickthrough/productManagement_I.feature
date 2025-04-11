@test
Feature: HDS Product_Management_I Test-Suite

	Feature Description "This feature validates the Business Functionality of the HDS Product Management"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:2103 @clickthrough @productManagement
	#Product Management - Catalogs
	Scenario: PM_I_01_Verify_Product_Management_Catalogs_page
		# Given HDS Home page is displayed
		When Catalogs page link under Product Management Menu is clicked
		Then Catalogs page is loaded

	@tc:2104 @clickthrough @productManagement @bvt
	#Product Management - Catalogs - Edit
	Scenario: PM_I_02_Verify_Product_Management_Catalogs_page_Edit_catalog
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When the Edit button for the first catalog listed is clicked
		Then Excluded Offering text element is displayed

	@tc:2105 @clickthrough @productManagement
	#Product Management - Catalogs - Show Products
	Scenario: PM_I_03_Verify_Product_Management_Catalogs_page_showProducts
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When the Show Products button for the first catalog listed is clicked
		Then Product List page is loaded

	@tc:2106 @clickthrough @productManagement @bvt
	#Product Management - Catalogs - New
	Scenario: PM_I_04_Verify_Product_Management_Catalogs_page_New_catalog
		# Given HDS Home page is displayed
		Given Catalogs page link under Product Management Menu is clicked
		When new button is clicked in the Catalog list page
		Then the catalog drop down field is displayed

	@tc:2107 @clickthrough @productManagement @wip1
	# Product Management Product list
	Scenario: PM_I_05_Verify_Product_Management_Product_List_page
		# Given HDS Home page is displayed
		When under Product Management Menu, Product List page is opened and search-Go button is clicked
		Then Product List page is loaded

	#Product list - Import
	#137
	@tc:2107a @clickthrough @bvt @productManagement
	Scenario: PM_I_06_Verify_Product_Management_Product_List_Import
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		When the Import button in the Product list page is clicked
		Then Subscriber Catalog Import page is loaded

	@tc:PM_I_2108 @clickthrough @productManagement
	#Product list - Open
	#81
	Scenario: PM_I_07_Verify_Product_Management_Product_Editor_page
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		When click on the Open button for a product listed in the page
		Then Product Editor page is loaded

	@tc:2109 @clickthrough @productManagement
	#Product list - Open - Open communities
	#82
	Scenario: PM_I_08_Verify_Product_Management_Product_Editor_OpenComms
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When the 'Open Communities' link is clicked in the Details tab in Product Editor page
		Then Communities page of the Community Management Menu is loaded

	# #Product Editor > Details Tab > Open Communities Link >  Back
	@tc:2109.1 @clickthrough @bvt @productManagement1
	Scenario: PM_I_09_Verify_Product_Management_Product_Editor_OpenComms_Back_Button
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When the 'Open Communities' link is clicked in the Details tab in Product Editor page
		Then Communities page of the Community Management Menu is loaded
		Then clicking on the Back button opens Details tab

	@tc:2110 @clickthrough @productManagement1
	#Product list - Open - Any Open Buyer Scenario
	#83
	Scenario: PM_I_10_Verify_Product_Management_Product_Editor_OpenAnyBuyerScenario
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When the 'Any Open Buyer Scenarios' link is clicked in the Details tab in Product Editor page
		Then the Buyers list page is loaded

	# @tc:21109 @clickthrough @productManagement
	# #Product list - Open - Any Open Buyer Scenario
	# #83
	# Scenario: PM_I_11_Verify_Product_Management_Product_Editor_OpenAnyBuyerScenario_Summary_table
	# 	# Given HDS Home page is displayed
	# 	Given under Product Management Menu, Product List page is opened and search-Go button is clicked
	# 	When click on the Open button for a product listed in the page
	# 	Then Check the data on product editor page under Summary Table

	@tc:21110 @clickthrough @productManagement1
	#Product list - Open - Any Open Buyer Scenario
	#83
	Scenario: PM_I_12_Verify_Product_Management_Product_Editor_CostTab
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When clicking on the Cost Tab
		Then Check the data on product editor page under Details Table

	@tc:21111 @clickthrough @bvt @productManagement1
	#Product list - Open - Any Open Buyer Scenario
	#83
	Scenario: PM_I_13_Verify_Product_Management_Product_Editor_SummaryTab
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When clicking on the Summary Tab
		Then Check the data on product editor page under Details Table

	@tc:21112 @clickthrough @productManagement1
	#Product list - Open - Any Open Buyer Scenario
	#83
	Scenario: PM_I_14_Verify_Product_Management_Product_Editor_DetailsTab
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When clicking on the Details Tab
		Then Check the data on product editor page under Details Table

	@tc:21111 @clickthrough @productManagement1
	#Product list - Open - Any Open Buyer Scenario
	#83
	Scenario: PM_I_15_Verify_Product_Management_Product_Editor_OpenAnyBuyerScenario
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		When click on the Open button for a product listed in the page
		Then Check the data on product editor page under Summary Table

	@tc:2111 @clickthrough @bvt @productManagement
	#Product list - Open - Open Buyer Active Scenario
	#85
	Scenario: PM_I_16_Verify_Product_Management_Product_Editor_OpenBuyerActiveScenarios
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		And click on the Open button for a product listed in the page
		When the 'Open Buyer Active Scenarios' link is clicked in the Product Editor page
		Then the Buyers list page is loaded

	@tc:PM_I_2100 @clickthrough @productManagement
	Scenario: PM_I_17_Verify_Product_Management_Product_Editor_New_Button_click
		# Given HDS Home page is displayed
		Given under Product Management Menu, Product List page is opened and search-Go button is clicked
		When the New button in the Product list page is clicked
		Then the product information page is loaded


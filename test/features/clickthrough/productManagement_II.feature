@test
Feature: HDS Product_Management_II Test-Suite

	Feature Description "This feature validates the Business Functionality of the HDS Product Management, continued from..I"

	# ### All scenerios pass -- Tanvir
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#### Catalog Search

	@tc:2112 @clickthrough @productManagement @wip
	# 86 Global HDS Catalog Search - HDS
	Scenario: PM_II_01_Verify_Global_HDS_Catalog_Search
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded

	# Scenario: PM_II_02_Verify_Global_HDS_Catalog_Search_for_SAPNumber
	# 	# Given HDS Home page is displayed
	# 	When Global HDS Catalog Search List page link under Product Management Menu is clicked
	# 	Then Global HDS Catalog Search List page is loaded
	# 	   And Write * on SAP Number textbox and Searched
	# 	   And verify the search filter products according to the given keyword
	# 	   And click on Export Button to export the product to the spreadsheet

	### tested all pass above Tan
	# 	#05EE
	@tc:2113 @clickthrough @productManagement @wip
	Scenario: PM_II_03_Verify_Global_HDS_Catalog_Search_for_Style_Number
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write F70ACCE on Style Number textbox and Searched
		And verify the search filter products according to the given keyword for Style Number

	#F70ACCE
	@tc:2114 @clickthrough @bvt @productManagement @wip
	Scenario: PM_II_04_Verify_Global_HDS_Catalog_Search_for_Style_Type
		Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write COMMERCIAL LEVEL CUT LOOP on Style Type textbox and Searched
		And verify the search filter products according to the given keyword for Style Type

	# Scenario: PM_II_05_Verify_Global_HDS_Catalog_Search_for_Sales_Description
	# 	# Given HDS Home page is displayed
	# 	When Global HDS Catalog Search List page link under Product Management Menu is clicked
	# 	Then Global HDS Catalog Search List page is loaded
	# 	And Write THRESHOLD  on Sales Description textbox and Searched

	# 	#THRESHOLD
	@tc:2115 @clickthrough @productManagement @wip
	Scenario: PM_II_06_Verify_Global_HDS_Catalog_Search_for_Style_Name
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write <keyword> on Style Name textbox and click Search button
		And verify the search filter products according to the given <keyword> for Style Name
		Examples:
			| keyword     |
			| ABRANTES 12 |

	@tc:2116 @clickthrough @bvt @productManagement @wip
	Scenario: PM_II_07_Verify_Global_HDS_Catalog_Search_for_Vendor
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write <keyword> on Vendor textbox and Searched
		And verify the search filter products according to the given <keyword> for vendor
		Examples:
			| keyword                  |
			| ARIZONA TILE LLC (10182) |

	@tc:2117 @clickthrough @productManagement @wip
	Scenario: PM_II_08_Verify_Global_HDS_Catalog_Search_for_ILG_Number
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write <keyword> on ILG Number textbox and Searched
		And verify the search filter products according to the given <keyword> for ILG Number
		Examples:
			| keyword        |
			| ILG-1001-10040 |

	@tc:2118 @clickthrough @productManagement @wip
	Scenario: PM_II_09_Verify_Global_HDS_Catalog_Search_for_Product_Category
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write <keyword> on Product Category textbox and Searched
		And verify the search filter products according to the given <keyword> for Product Category
		Examples:
			| keyword  |
			| hardwood |

	@tc:2119 @clickthrough @bvt @productManagement @wip
	Scenario: PM_II_10_Verify_Global_HDS_Catalog_Search_for_Color_Name
		# Given HDS Home page is displayed
		When Global HDS Catalog Search List page link under Product Management Menu is clicked
		Then Global HDS Catalog Search List page is loaded
		And Write TOURMALINE on Color Name textbox and Searched
		And verify the search filter products according to the given keyword for Color Name
		Examples:
			| keyword    |
			| TOURMALINE |
	#Product Report
	#88
	@tc:21200 @clickthrough  @productManagement @wip
	Scenario: PM_II_11_Verify_Product_Management_Product_Types_List_page
		# Given HDS Home page is displayed
		When Product Reports page link under Product Management Menu is clicked
		Then Product Reports page is loaded

	#Product Report
	#88
	@tc:21201 @clickthrough @bvt @productManagement
	Scenario: PM_II_12_Verify_Product_Management_Product_Types_List_page
		# Given HDS Home page is displayed
		Given Product Reports page link under Product Management Menu is clicked
		And Product Reports page is loaded
		When enter date and click on download button
		Then an excel product report downloaded

	#Product Type
	#88
	@tc:2120 @clickthrough @productManagement
	Scenario: PM_II_13_Verify_Product_Management_Product_Types_List_page
		# Given HDS Home page is displayed
		When Product Types page link under Product Management Menu is clicked
		Then Product Types  page is loaded

	#Product Type - Open
	#89
	@tc:2121 @clickthrough @productManagement
	Scenario: PM_II_14_Verify_Product_Management_Product_Types_Editor_page
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		When the Open button for the first product type in the product types list page is clicked
		Then Product Types Editor page is loaded

	@tc:21210 @clickthrough @bvt @productManagement
	Scenario: PM_II_15_Verify_Product_Management_Product_Types_Editor_page
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		And the Open button for the first product type in the product types list page is clicked
		And Product Types Editor page is loaded
		When the product View History button is clicked
		Then flooring labor history pop over to the right

	#Install Methods
	@tc:2122 @clickthrough  @productManagement
	Scenario: PM_II_16_Verify_Product_Management_Product_Types_List_page_New
		# Given HDS Home page is displayed
		Given Product Types page link under Product Management Menu is clicked
		When the New button in the Product Type list page is clicked
		Then Product Types Editor page is loaded

	@tc:2123 @clickthrough  @productManagement
	Scenario: PM_II_17_Verify_Product_Management_Install_Methods_page
		# Given HDS Home page is displayed
		When Install Methods page link under Product Management Menu is clicked
		Then Install Methods list page is loaded


	@tc:2124 @clickthrough @bvt @productManagement
	#Install Methods - Open
	#93
	Scenario: PM_II_18_Verify_Product_Management_Install_Methods_Editor_Page
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the Open button for the first Install method is clicked in the Install methods page
		Then the install Methods Editor page is loaded

	#Install Methods - New
	#94
	@tc:2125 @clickthrough  @productManagement
	Scenario: PM_II_19_Verify_Product_Management_Install_Methods_page_New
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the New button is clicked in the Install Methods list page
		Then the install Methods Editor page is loaded

	#Install Methods - New
	#94
	@tc:21250 @clickthrough1 @productManagement
	Scenario: PM_II_20_Verify_Product_Management_Install_Methods_page_Import_Export_XLS
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When Import or Export XLS button is clicked in the Product Install Methods list page
		Then Import Install Methods modal displayed
		Then Close "ImportInstall" Modal

	#Install Methods - New
	#94
	@tc:21251 @clickthrough @bvt @productManagement
	Scenario: PM_II_21_Verify_Product_Management_Install_Methods_page_Export_To_XLS
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When Export XLS button is clicked in the Product Install Methods list page
		Then an excel product report downloaded

	#Install Methods - Open -  View history
	#96
	@tc:2126 @clickthrough @productManagement
	Scenario: PM_II_22_Verify_Product_Management_Install_Methods_Editor_ViewHistory
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		And the Open button for the first Install method is clicked in the Install methods page
		When the View button is clicked in the Install Method Editor page
		Then the Install Method History page is loaded

	@tc:2127 @clickthrough @bvt @productManagement
	Scenario Outline: PM_II_23_Verify_Product_Management_Install_Methods_Group_pages(2)
		# Given HDS Home page is displayed
		When the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		Then the <ServiceOffering> Install Methods Group page is loaded
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	@tc:2128 @clickthrough @bvt @productManagement
	Scenario Outline: PM_II_24_Verify_Product_Management_Install_Methods_Group_Page_Edit_Button_Flooring
		# Given HDS Home page is displayed
		Given the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring
		Then the selected install method group displays in edit mode in the in the Install Method group page
		Examples:
			| ServiceOffering |
			| Flooring        |

	@tc:2129 @clickthrough @productManagement
	Scenario Outline: PM_II_25_Verify_Product_Management_Install_Methods_Group_Page_Edit_Button
		# Given HDS Home page is displayed
		Given the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Edit button is clicked for a randomly selected Install Method Group in the Install Method group page for CW
		Then the selected install method group displays in edit mode in the in the Install Method group page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	@tc:2130 @clickthrough @productManagement @wip
	Scenario Outline: PM_II_26_Verify_Product_Management_Install_Methods_Group_Page_Delete_Button_CW
		# Given HDS Home page is displayed
		Given the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for CW
		Then a confirmation dialog or alert is displayed in the Install Method group page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	@tc:2131 @clickthrough @productManagement @wip
	Scenario Outline: PM_II_27_Verify_Product_Management_Install_Methods_Group_Page_delete_Button_Flooring
		# Given HDS Home page is displayed
		Given the <ServiceOffering> Install Methods Group link under Product Management Menu is clicked
		When the Delete button is clicked for a randomly selected Install Method Group in the Install Method group page for Flooring
		Then a confirmation dialog or alert is displayed in the Install Method group page
		Examples:
			| ServiceOffering |
			| Flooring        |

	# Edit the HDS only product
	# Product > New > Open an HDS only product
	# Edit a key element >
	# Change the ILG#. > First attempt - enter the same ILG# (logic should prevent it)
	# > Second attempt - enter a new ILG#
	# #can reverse the test order
	@E2EP @productManagement @wip
	Scenario: PM_II_28_Edit_The_Product_With_The_Same_ILG_Product_No
		Given Open the HDS only Product list using search "tan_teak"
		When a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared
		Then saving the same ILG_Product_No should throw a validation

	#Install Methods - create a new install method and modify name and group name - grid update
	#94
	@tc:2125 @clickthrough @productManagement @regression @wip1
	Scenario: PM_II_29_Create_a_New_Install_Method_for_Carpet_and_Verify_When_the_Name_and_Group_Mofifies_the_GRID_is_also_Updated
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the New button is clicked in the Install Methods list page
		Then the install Methods Editor page is loaded
		When entered the install method attributes for the <productCategory> product category and save the record
			| productCategory | installMethodGroup | installMethodName | laborPremium | taxCost | materialWasteFactor | layAngle |
			| Carpet          | 2                  | installMethod     | 10           | 1       | 10                  | 45       |
		Then a Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the name of the Install Method is modified
		Then new Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the group of the Install Method is modified
		Then third Grid_Id is generated for the install method record

		When Open button is clicked to modify name and group of the Install Method to original values and Save the record
		Then the original Grid_Id be assigned back to the Install Method
		Examples:
			| productCategory | suitability |
			| Carpet          | Flooring    |

	@tc:2125 @clickthrough @productManagement @regression @wip
	Scenario: PM_II_30_Delete_an_Install_Method
		Given the Delete button is clicked to delete Install Method and confirm the alert to delete the record
		Then the deleted Install Method is not listed in the page

	@tc:2125 @clickthrough @productManagement @regression @wip
	Scenario: PM_II_31_Create_a_Non_Carpet_Install_Method_and_Verify_When_the_Name_and_Group_Mofifies_the_GRID_is_also_Updated
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the New button is clicked in the Install Methods list page
		Then the install Methods Editor page is loaded
		When entered the install method attributes for the <productCategory> product category and save the record
			| productCategory | installMethodGroup | installMethodName | laborPremium | taxCost | materialWasteFactor | layAngle |
			| Tile Rectangle  | 2                  | installMethod     | 7            | 2       | 5                   | 45       |
		Then a Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the name of the Install Method is modified
		Then new Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the group of the Install Method is modified
		Then third Grid_Id is generated for the install method record

		Then delete the Install Method and confirm the alert to delete the record for the <productCategory> and <suitability>
		Examples:
			| productCategory | suitability    |
			| Tile Rectangle  | Counter & Wall |

	@tc:2125 @clickthrough @productManagement @regression @wip
	Scenario: PM_II_32_Create_a_Stone_Plank_Install_Method_and_Verify_When_the_Name_and_Group_Mofifies_the_GRID_is_also_Updated
		# Given HDS Home page is displayed
		Given Install Methods page link under Product Management Menu is clicked
		When the New button is clicked in the Install Methods list page
		Then the install Methods Editor page is loaded
		When entered the install method attributes for the <productCategory> product category and save the record
			| productCategory | installMethodGroup | installMethodName | laborPremium | taxCost | materialWasteFactor | layAngle |
			| Stone Plank     | 2                  | installMethod     | 5            | 2       | 8                   | 45       |
		Then a Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the name of the Install Method is modified
		Then new Grid_Id is generated for the install method record

		When Install Method information page is opened for the <productCategory> and <suitability>, and the group of the Install Method is modified
		Then third Grid_Id is generated for the install method record

		Then delete the Install Method and confirm the alert to delete the record for the <productCategory> and <suitability>
		Examples:
			| productCategory | suitability |
			| Stone Plank     | Flooring    |


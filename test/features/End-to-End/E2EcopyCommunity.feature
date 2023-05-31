@test
Feature: HDS Copy Community and CW End-To-End Test-Suite
	Feature Description "End-to-end Community Copy to Generating Counter and Wall Scenario Quote with standard products option- these tests are not independent"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_01_Open_A_Community_Having_Counter_&_Wall_Setup_Under_Taylor-Morrison-Raleigh_Subscriber
		Given Open a Community "Westford 3s PH 2" using Search in Communities list page under Community Management menu

	@E2E @EEC @Store
	Scenario Outline: EEC_02_Store_the_Data_From_the_Community_Info_Page_for_Different_Tabs(6)_for_Source_Community
		When the tab <CommunityTab> is clicked in the Community Home page
		Then Store the data from the Community info page for different Tabs <CommunityTab>
		Examples:
			| CommunityTab      |
			| Community Setup   |
			| Report Setup      |
			| Email Setup       |
			| Calculation Setup |
			| Contact Setup     |
			| Service Offerings |

	@E2E @EEC @Store
	Scenario Outline: EEC_03_Store_the_Values_for_Standard_Setup_Page_for_Source_Community
		Then Store the values for Standard Setup page

	@E2E @EEC @Store
	Scenario Outline: EEC_04_Store_the_Values_for_Floor_Plan_Alternate_Room_Configuration_Pages_for_Source_Community
		Then Store the values for Floor Plans page
		Then Store the values for Floor Plans Alternate Room Configurtions page
		Then Store the values for Flooring Control page

	@E2E @EEC @Store
	Scenario Outline: EEC_05_Store_Values_for_Counter_and_Wall_Structure_and_Details_Pages_for_Source_Community
		Then store CW Structure page areas from the source community
		Then store CW Details page areas from the source community

	@E2E @EEC @Store
	Scenario Outline: EEC_06_Store_Values_for_Flooring_Extras_Rules_Page_for_Source_Community
		Then store Flooring Extras Rules List from the source community

	#copyCommunity function
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_07_Copy_A_Community_Having_Counter_&_Wall_Setup_Under_Taylor-Morrison-Raleigh_Subscriber
		#Given open copied Community "Westford 3s PH 2" using Search in Communities list page
		When Copy Utility link is clicked, Copy Utility page is opened
		When A community is copied based on the following specifications in datatable
			| Source_Comm      | Available_Products | FloorPlans | Create_New_Comm | New_Comm_name             | New_Comm_Id |
			| Westford 3s PH 2 | true               | true       | true            | Westford 3s Copy MonthDay | TstID1      |
		Then open copied Community "copyUtility" using Search in Communities list page
		Then disallow CW_Supression and set Community_Ready_for_Buyers status Ready if not set already

	@E2E @EEC @copyValidate
	Scenario Outline: EEC_08_Verify_Copied_Community_HomePage_Tabs(6)
		When the tab <CommunityTab> is clicked in the Community Home page
		Then validate the copied community_C2 <CommunityPanel> for <CommunityTab> tab against the copy from community_C1
		Examples:
			| CommunityTab      | CommunityPanel               |
			| Community Setup   | Community Information:       |
			| Report Setup      | Report Disclosure Statements |
			| Email Setup       | Email Templates              |
			| Calculation Setup | Builder Calculation Method:  |
			| Contact Setup     | Add New Contact              |
			| Service Offerings | Service Offerings:           |

	@E2E @EEC @copyValidate
	Scenario Outline: EEC_09_Compare_Copied_Community_Attributes_on_Different_Pages
		Given open copied Community "CopyUtility" using Search in Communities list page
		Then compare Copied Community Standard Setup page data
		Then validate Copied Community Floor Plan page data
		Then validate Copied Community Flooring TakeOff page data
		Then validate Copied Community Floor Plans Alternate Room Configurtions page
		Then validate Copied Community Flooring Control page data
		Then validate CW Structure page areas from the source community
		Then validate CW Details page areas from the source community
		Then compare Flooring Extras Rules List from the source community

	#Create_Homesite for copied community
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_10_Create_Homesite_For_The_Community
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes in datatable
			| Homesite_Address | Address2             | City          | Lot_No | Lot_No_Suffix |
			| site_add         | Sector 36, add2 line | Holly Springs | LOT123 | sfx           |
		Examples:
			| dummy_Community_Id |
			| 3912               |

	#CREATE BUYER
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_11_Create_New_Buyer_And_Design_Scenario
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with corresponding attributes in datatable
			| First_Name   | Last_Name | DesignerName   | HomeSiteNumber | PlanName                    | BaseHomePrice | BuyerType  | CompleteByDate |
			| autoCopyComm | Byr       | Katherine Hill | --             | AutomationCommunity_Source_ | 480000        | Home Buyer | 10/11/2023     |

	#CREATE Flooring_Design_Scenario
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_12_Create_Flooring_Design_Scenario_And_Quote
		Given Flooring Design Scenario page is open for the Buyer
		When a new flooring design scenario is created with given attributes in datatable
			| Buyer_Name          | Design_Scenario_Name | Design_Scenario_Comments      | Set_Active_Scenerio | createOptionalRooms |
			| AutoTstReactivateQt | autotest DScnrio     | ds notes testing comments 122 | true                | false               |

	#CREATE Counter_&_Wall_Design_Scenario
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_13_Create_New_Counter_&_Wall_Design_Scenario
		When Counter & Wall link under Design Center is open for a new Scenario
		Then New Counter & Wall Design scenario is created with the following attributes in datatable
			| scenario_Name  | Designer_Name  | effective_Date | is_Active_Scenario |
			| CW_DS_CopyComm | Katherine Hill | current date   | true               |
		When the Show Quotability Status button is clicked in the CW Scenario Overview page
		Then A grout product and products for all required takeOffs are added and saved in the details page for each of the WT areas listed in datatable
			# not used iin the test step
			| Room_Name | Area_Name    |
			| bathroom  | bathroomArea |
			| bedroom   | bedroom1Area |
			| kitchen   | kitchenArea  |
		When The create quote button is clicked in the Scenario overview page
		Then verify the amount for the rooms are correct in the calculator breakdown

	##notIndependent
	@E2E @EEC11 @copyAction
	Scenario Outline: EEC_14_Design_Summary_Buyer_Quote_Report
		Given User clicks to The Buyer's Report page link
		When User navigates to the report configuration page for Design Summary Buyer - Quote Report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Design Summary Buyer - Quote Report
		When User clicks recalculate button to generate a report
		Then A Design Summary Buyer Quote Report for <Service_offering> is successfully generated
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | alex       | Westford 3s PH 2 |

	##notIndependent
	@E2E @EEC11 @copyAction
	Scenario Outline: EEC_15_Preliminary_Design_Summary_Report
		Given User clicks to The Buyer's Report page link
		And User navigates to the report configuration page for Preliminary Design summary report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Preliminary Design summary report
		When User clicks recalculate button to generate a report
		Then A Preliminary design summary report is successfully generated for Counter & Wall
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | alex       | Westford 3s PH 2 |



	# #####
	# # @test
	# # Feature: HDS Product_Management_III Test-Suite

	# # 	Feature Description "HDS-only product as a standard product and Add Modify scenarios, DevOps 16430"

	# # 	Background: Pre Login as HDS Admin
	# # 		Given I am logged in to HDS as a Admin


	# @E2EP @productManagement
	# Scenario: PM_III_01_Create_New_Product_With_flooring_and_CW_Suitability
	# 	Given open Product Editor page by clicking New button on Product list page
	# 	When fill in the required values in the product info fields for the datatable
	# 		| Product_Category | Vendor         | Product_Line      | ILG_Product_Number | Style_Number | Style_Name | Material_Type | Style_Type      |
	# 		| Tile Rectangle   | Autotest Holly | atest_ProductLine | ILG-1122-3344-55   | 9909         | tan_teak   | Glass         | FIELD RECTANGLE |
	# 	Then save the page details clicking Save button


	# # Test: Set this product as a standard product (both Flooring and CW). Set it as a standard product to a take-off (both flooring and CW )
	# @E2EP @productManagement @wip1
	# Scenario: PM_III_02_Set_Product_As_a_Standard_Product_For_Flooring
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Standards Setup link under Community Management
	# 	And User clicks on 'Add Product' button in the Community standard setup page in Flooring
	# 	Then the product search modal is displayed in the community standard setup page
	# 	Then a new Product "tan_teak" is searched and Saved to the standard products in Tile Rectangle category in Flooring
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# # Test: Set this product as a standard product (both Flooring and CW). Set it as a standard product to a take-off (both flooring and CW )
	# @E2EP @productManagement @wip11
	# Scenario: PM_III_03_Set_Product_as_a_Standard_Product_For_CW
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Standards Setup link under Community Management
	# 	When User clicks CW tab and then 'Add Product' button in the Community standard setup page
	# 	Then the product search modal is displayed in the community standard setup page
	# 	Then a new Product "tan_teak" is searched and Saved to the standard products in Tile Rectangle category in CW
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# @E2EP @productManagement @wip
	# Scenario: PM_III_04_Add_Product_in_TakeOff_For_Flooring
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
	# 	When edit products for Flooring TakeOffs for Entry room and Save the product
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# @E2EP @productManagement @wip
	# Scenario: PM_III_05_Add_Product_in_TakeOff_For_CW
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	When Floor Plan link under Community Management menu is clicked and open CW Details takeOffs page
	# 	When edit products for CW TakeOffs for Bath room and Save the product
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# # Edit the HDS only product
	# # Edit a key element >
	# # Change the ILG#. > First attempt - enter the same ILG# (logic should prevent it)
	# # > Second attempt - enter a new ILG#

	# # @E2EP @productManagement @wip
	# # Scenario: PM_III_06_Edit_The_Product_With_The_Same_ILG_Product_No
	# # 	Given Open the HDS only Product list using search "tan_teak"
	# # 	When a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared
	# # 	Then saving the same ILG_Product_No should throw a validation

	# @E2EP @productManagement @wip
	# Scenario: PM_III_07_Edit_The_Product_With_New_ILG_Product_No
	# 	Given Open the HDS only Product list using search "tan_teak"
	# 	When a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared
	# 	Then Save the Product Editor page with new ILG_Product_No works fine

	# @E2EP @productManagement @wip
	# Scenario: PM_III_08_Validate_The_Edited_Product_With_New_ILGProductNo_In_Standard_Setups_For_Flooring
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Standards Setup link under Community Management
	# 	Then validate the edited Product is listed in Flooring Standards with New ILG_Product_No
	# 	When CW Standard Products Tab is clicked
	# 	Then validate the edited Product is listed in CW Standards with New ILG_Product_No
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# @E2EP @productManagement @wip
	# Scenario: PM_III_09_Validate_The_Product_Name_in_TakeOffs_For_The_Edited_Product_For_Flooring_and_CW
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
	# 	Then validate the edited Product name is listed in Entry room in Flooring TakeOffs
	# 	When clicked the Floor Plan link and open CW Details page
	# 	Then validate the edited Product name is listed in Bath room in CW TakeOffs
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |


	# # Need to do this for flooring and CW
	# # Community > Standard setup > Edit
	# # Select a different product. Select a new default
	# # Verify existing take-offs . They have changed their standard products and defaults,
	# @E2EP @productManagement @wip
	# Scenario: PM_III_10_Replace_a_Standard_Product_and_Verify_in_Flooring_and_CW_TakeOffs
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Standards Setup link under Community Management
	# 	When Edit button for a product in Carpet is clicked
	# 	Then Search Product modal is opened with Suitability and Category dropdown options are locked
	# 	Then select a "Flooring" product Vendor from the dropdown option other than added Standard product, a non HDS product
	# 	Then select a product color and enter NSI and Sell prices and Save Standards
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# @E2EP @productManagement @wip
	# Scenario: PM_III_11_Validate_The_Product_Name_in_TakeOffs_For_The_Edited_Product_For_Flooring_and_CW
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
	# 	Then validate the replaced Product name is listed in Flooring TakeOffs
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |

	# @E2EP @productManagement @wip1
	# Scenario: PM_III_12_Set_Product_as_a_Standard_Product_For_CW
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Standards Setup link under Community Management
	# 	When CW tab is clicked and Community Standard setup page opens, click Edit button for first product
	# 	# When Edit button for a CW product is clicked
	# 	Then select a "CW" product Vendor from the dropdown option other than added Standard product, a non HDS product
	# 	Then select a CW product color and Save Standards
	# 	Examples:
	# 		| Community_Name |
	# 		| copyutility    |
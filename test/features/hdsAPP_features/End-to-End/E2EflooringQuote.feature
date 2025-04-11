@test
Feature: HDS Flooring End-to-End Test-Suite
	Feature Description "End-to-End Community Set-up To Generate Flooring Quote"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	## Create Community
	@E2E @EE01 @bvt @wip
	Scenario Outline: EEF_01_Create_a_New_Community_with_CW_and_Lifestyle_Service_Offerings
		Given HDS Home page is displayed
		Given Open Community_Home_Page by clicking Communities link under Community Management menu
		When New button clicked to create new community and community information page
		When create community with <community_name>, <community_id>, a Builder HDS Name
		Then verify 'Community Status' checkbox to 'Include in Open Communities' is Checked
		Then set 'Community Ready for Buyers Status' to Ready
		And CW Suppression flag - Set to Inactive if it is not set already
		Then validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'
		When Contact Setup tab is opened, <designer_name> Designer and Project Manager are selected
		When Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'
		Then Save button is clicked and verify new community_name in sub-heading
		Examples:
			| community_name | community_id | builder_name   | designer_name | designer_name_index |
			| E2Eflooring    | CID          | Tan_builders01 | a             | 1                   |

	@E2E @EE02 @bvt @wip
	Scenario Outline: EEF_02_Community_Lifestyle_Options_Add_Cut_Off_Date_Information
		# Given <community_name> community info page is opened and Standard Setups menu link is clicked
		Then Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'
	# Examples:
	# 	| community_name         |
	# 	| cuz_E2Eflooring 240619 |

	### Add Flooring Standard Products
	@E2E @EE02 @bvt @wip
	Scenario Outline: EEF_03_Add_Flooring_Standard_Products_To_the_Community
		Given <community_name> community info page is opened and Standard Setups menu link is clicked
		#Given to avoid 'No Default Standard Edge Type Has Been Set' warning, set standard for default edge type for the community
		When Flooring products with the given attributes in datatable are added as standards
			| ProdCategory          | NSISellPrice | SellPrice |
			| Carpet                | 6.00         | 6.25      |
			| Tile Square/Geometric | 2.10         | 2.20      |
		When A pad product with the given attributes in datatable is added as a standard
			| ProdCategory | BackOut_Price |
			| Pad          | 1.50          |
		#When EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected
		Then Save the Standard Products to the community
		### Flooring Group Setup
		Then Community Flooring Group Setup Page under Communities is opened and Saved
		Examples:
			| community_name         |
			| mcr_E2Eflooring 241226 |

	# CREATE FLOORPLAN and CREATE ROOMS : Community Management > Floor Plans
	@E2E @EE03 @bvt @wip
	Scenario Outline: EEF_04_Create_New_Floor_Plan_For_The_Community_And_Add_Rooms_to_the_Floor_Plan
		Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
		When New floor plan for the community is created and Save with the given attributes in datatable
			| Floor_Plan_No | Floor_Plan_Name | Floor_Plan_SF |
			| 2025          | FP_             | 2400          |
		When Rooms button is clicked and given attributes in datatable are added to the floorplan
			| Rooom_Name | Sqr_Footage |
			| Bedroom    | 600         |
			| Kitchen    | 360         |
			| MasterBR   | 720         |
			| Bathroom   | 240         |
			| Livingroom | 480         |

		When optional rooms for Bathroom and livingroom is selected using checkboxes
		Then The Flooring Rooms page is Saved
		Examples:
			| dummy_Community_Id | community_name         |
			| 6194               | zmy_E2Eflooring 241227 |

	#### takeOff_Amount = SF/width
	## Create Flooring TakeOffs
	@E2E @EE04 @bvt @wip
	Scenario Outline: EEF_05_Create_Flooring_Take_Offs_and_Add_Alternate_Rooms
		Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
		Then Apply the Products for rooms in the floorplan and Save Flooring take-off amounts for the rooms
			| Rooms      | Prod_Category         | Stnd_Width | takeOff_Amount |
			| WHC        | Carpet                | 12'        | 140            |
			| Bedroom    | Carpet                | -          | 50             |
			| Kitchen    | Carpet                | -          | 30             |
			| MasterBR   | Carpet                | -          | 60             |
			| Bathroom   | Carpet                | -          | 20             |
			| Livingroom | Tile Square/Geometric | -          | 40             |
		When Alternate rooms are added to the floor plans
		Then Product Control by Area for floor plan is saved for the Take-Offs
		Examples:
			| dummy_Community_Id |
			| 6186               |

	@E2E @EE05 @bvt @wip
	Scenario Outline: EEF_06_Floor_Plan_Make_Alternate_Room_Configuration_Bedroom_to_Guestroom
		Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
		#When Alternate rooms are added to the floor plans
		When Alternate Room Configurations clicked and configure the Non Standard Room
		When make alternate room configuration for bedroom to GuestRoom named "AltRoomTest"
		Then verified the Configured Room "AltRoomTest" on the Alternate Room Configurations page
		Examples:
			| dummy_Community_Id |
			| 5536               |

	## CW not a part of this test-suite - Tarina
	# @E2E @EE06
	# Scenario Outline: EEF_07_Floor_Plan_With_CW_Structure_Specifications
	# 	Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
	# 	When Structure in Counter and Wall for floor plan is added with the given specifications
	# 		| Room_Name  | Room_Type | Area_Name       | Area_Type | Standard_Pattern | Alt_Area_type |
	# 		| WHC        | -         | WHC_Area        | -         | -                | -             |
	# 		| Bathroom   | -         | Bathroom_Area   | -         | -                | Alternate     |
	# 		| Bedroom    | -         | Bedroom_Area    | -         | -                | Optional      |
	# 		| Kitchen    | -         | kitchen_Area    | -         | -                | -             |
	# 		| MasterBR   | -         | MasterBR_Area   | -         | -                | Alternate     |
	# 		| Livingroom | -         | LivingRomm_Area | -         | -                | Alternate     |
	# 	Then the specifications are saved, the Alternate Room has been configured
	# 	Examples:
	# 		| dummy_Community_Id |
	# 		| 3874               |

	# @E2E @EE07
	# #Note: null value for a parameter means default selections are kept
	# Scenario Outline: EEF_08_Add_Allowances_and_Take_Off_Amounts_For_The_Floor_Plan
	# 	Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
	# 	When the given Allowances for floor plan are added for each Area in the CW details page
	# 		| Room_Name | Area_Name     | Allowance_Base | Allowance_Extra |
	# 		| Kitchen   | Kitchen_Area  | 15             | 2               |
	# 		| Bathroom  | Bathroom_Area | 10             | 1               |
	# 		| Bedroom   | Bedroom_Area  | 20             | 3               |
	# 	Then Product Control by Area for floor plan is saved for the TakeOffs
	# 	Examples:
	# 		| dummy_Community_Id |
	# 		| 3874               |

	## create homesite create lot
	@E2E @EE08 @bvt @wip
	Scenario Outline: EEF_09_Create_A_Homesite_Lot_For_The_Community
		Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes in datatable
			| Unit | Homesite_Address | Address2               | City          | Lot_No | Lot_No_Suffix |
			| LU   | site_add         | Sector 32, Nector Add2 | Holly Springs | LRN    | tan           |
		Examples:
			| dummy_Community_Id |
			| 4507               |

	## CREATE BUYER
	@E2E @EE09 @bvt @wip
	Scenario Outline: EEF_10_Create_A_New_Buyer_on_The_Lot
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with given attributes in datatable
			| First_Name | Last_Name | DesignerName | HomeSiteNumber | PlanName | BaseHomePrice | BuyerType  | CompleteByDate |
			| auto       | Byr       | --           | --             | plan89   | 400000        | Home Buyer | 10/20/2025     |
		Examples:
			| dummy_Community_Id |
			| 3854               |
	#### CORNEAL | CARIBBEAN BLUE || 200658 | 208483
	## CREATE Flooring Design scenrio
	@E2E @EE09 @bvt @wip
	Scenario Outline: EEF_11_Create_A_New_Flooring_Design_Scenario_For_The_Buyer
		# Given Open the buyer details page of the Buyer Id 200658
		Given Flooring Design Scenario page is opened for the Buyer
		When a new flooring design scenario is created with optional and alternate rooms with given attributes in datatable
			| Buyer_Name          | Design_Scenario_Name | Design_Scenario_Comments      | Set_Active_Scenario | createOptionalRooms |
			| AutoTstReactivateQt | Flr dScenario        | ds notes testing comments 122 | true                | true                |
		When Color and grout, if Tile rooms present, are added to all rooms per following in datatable
			| Prod_Category_of_Rooms | color      | grout | colorIndex |
			| WHC                    | STORM GREY | any   | 2          |
			| Tile Square/Geometric  | STORM GREY | any   | 2          |
		Examples:
			| dummy_Community_Id |
			| 3854               |

	# #if no value passed to color and grout-->they are picked randomly
	@E2E @EE10 @bvt @wip
	Scenario Outline: EEF_12_Add_Additional_Items_Added_To_The_Flooring_Room_in_Editor_Page
		When Additional items with price 250 added to the flooring room editor page
		Then Additional Items on the Design Scenario page is confirmed

	@E2E @EE11 @bvt @wip
	Scenario Outline: EEF_13_Apply_Adjustments_to_The_Room_With_a_Reason
		When the Add New Adjustment button is clicked in the Adjustments tab in flooring room editor page
		Then an Adjustment of -350 is applied with a reason of Builder Discount to the room

	@E2E @EE12 @bvt @wip
	Scenario Outline: EEF_14_Create_Flooring_Quote_For_The_Design_Scenario
		#Given Buyers Page link under Design Center Menu is clicked
		When User clicks on the create quote button to download quote from the flooring selector page for the active design scenario
		Then Check the attributes on the downloaded quote: QuoteID, TotalAmount, Additional item attributes

	@E2E @wip1
	Scenario Outline: EEF_15_Validate_Flooring_Quote_Status_Update_Pending_to_Signed_To_Revision
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Signed option in quote status dropdown to update the status in Flooring
		And User enters current date in the Quote Signed Date field for Flooring and clicks the Save button
		Then validate flooring scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Revision option in quote status dropdown to update the status in Flooring
		And User clicks the Save button
		Then validate flooring scenario editor page does not show 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206354 |

	@E2E @wip1
	Scenario Outline: EEF_16_Validate_Flooring_Quote_Status_Set_to_Cancelled
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Signed option in quote status dropdown to update the status in Flooring
		And User enters current date in the Quote Signed Date field for Flooring and clicks the Save button
		Then validate flooring scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Cancelled option in quote status dropdown to update the status in Flooring
		And User clicks the Save button
		Then validate flooring scenario editor page does not show 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206354 |

	@E2E @wip1
	Scenario Outline: EEF_17_Validate_Flooring_Quote_Status_Update_Signed_To_Completed
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Signed option in quote status dropdown to update the status in Flooring
		And User enters current date in the Quote Signed Date field for Flooring and clicks the Save button
		Then validate flooring scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a Flooring quote created
		When User selects Completed option in quote status dropdown to update the status in Flooring
		And User enters current date in the Quote Signed Date field for Flooring and clicks the Save button
		Then validate flooring scenario editor page shows 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206354 |

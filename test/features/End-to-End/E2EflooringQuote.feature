@test
Feature: HDS Flooring End-to-End Test-Suite
	Feature Description "End-to-End Community Set-up To Generate Flooring Quote"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	## Create Community
	@E2E @EE01 @bvt @wip
	Scenario Outline: EE01_Create_a_New_Community_with_CW_and_Lifestyle_Services
		Given Open Community_Home_Page by clicking Communities link under Community Management menu
		When New button clicked to create new community and community information page
		When create community with <community_name>, <community_id>, a Builder HDS Name
		Then verify 'Community Status' checkbox to 'Include in Open Communities' is Checked
		Then Community Ready for Buyers Status - Set to Ready
		Then CW Suppression flag - Set to Inactive if it is not set already
		Then validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'
		When Contact Setup tab is opened, <designer_name> Designer and Project Manager are selected
		When Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'
		Then Save button is clicked and verify new community_name in sub-heading
		Examples:
			| community_name | community_id | builder_name   | designer_name |
			| E2Eflooring    | CID_         | Tan_builders01 | Keelea Krear  |

	@E2E @EE02 @bvt @wip
	Scenario Outline: EE02_Community_lifestyle_Options_Add_Cuttoff_Date_Information
		# Given <community_name> community info page is opened and Standard Setups menu link is clicked
		Then Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'
	# Examples:
	# 	| community_name         |
	# 	| cuz_E2Eflooring 240619 |

	### Add Flooring Standard Products
	@E2E @EE02 @bvt @wip
	Scenario Outline: EE03_Add_Flooring_Standard_Products_To_Community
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
		Then Community Flooring Group Setup Page under Communities is opened and Saved
		Examples:
			| community_name                |
			| ajyComm apitest CRN240613_320 |

	# CREATE FLOORPLAN and CREATE ROOMS : Community Management > Floor Plans
	@E2E @EE03 @bvt @wip
	Scenario Outline: EE04_Create_New_Floor_Plan_For_The_Community_And_Add_Rooms
		# Given Communities page is opened and Standard Setups menu link is clicked
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When New floor plan for the community is created and Save with the given attributes in datatable
			| Floor_Plan_No | Floor_Plan_Name | Floor_Plan_SF |
			| 2023          | FP_             | 2400          |
		When Rooms button is clicked and given attributes in datatable are added to the floor plan
			| Rooom_Name | Sqr_Footage |
			| Bedroom    | 600         |
			| Kitchen    | 360         |
			| MasterBR   | 720         |
			| Bathroom   | 240         |
			| Livingroom | 480         |
		# | Bathroom B1 | 240         |

		When optional rooms for Bathroom and livingroom is selected using checkboxes
		Then The Flooring Rooms page is Saved
		Examples:
			| dummy_Community_Id | community_name                |
			| 5536               | ajyComm apitest CRN240613_320 |

	#### takeOff_Amount = SF/width
	## Create Flooring TakeOffs
	@E2E @EE04 @bvt @wip
	Scenario Outline: EE05_Create_Flooring_TakeOffs_and_Add_Alternate_Rooms
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		Then Apply the Products for rooms in the floor plan and Save Flooring take-off amounts for the rooms
			| Rooms      | Prod_Category         | Stnd_Width | takeOff_Amount |
			| WHC        | Carpet                | 12'        |                |
			| Bedroom    | Carpet                | -          | 50             |
			| Kitchen    | Carpet                | -          | 30             |
			| MasterBR   | Carpet                | -          | 60             |
			| Bathroom   | Carpet                | -          | 20             |
			| Livingroom | Tile Square/Geometric | -          | 40             |
		# | Bathroom B1 | Carpet                | -          | 20             |
		When Alternate rooms are added to the floor plans
		Then Product Control by Area for floor plan is saved for the TakeOffs
		Examples:
			| dummy_Community_Id |
			| 5536               |

	@E2E @EE05 @bvt
	Scenario Outline: EE06_Floor_Plan_With_Alternate_Room_Configurations
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		#When Alternate rooms are added to the floor plans
		When Alternate Room Configurations clicked and configure the Non Standard Room
		When make alternate room configuration for bedroom to GuestRoom named "AltRoomTest"
		Then verified the Configured Room "AltRoomTest" on the Alternate Room Configurations page
		Examples:
			| dummy_Community_Id |
			| 5536               |

	## CW not a part of this test- Tarina
	# @E2E @EE06
	# Scenario Outline: EE07_Floor_Plan_With_CW_Structure_Specifications
	# 	Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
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
	# Scenario Outline: EE08_Add_Allowances_and_Take_Off_Amounts_For_The_Floor_Plan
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
	@E2E @EE08 @bvt
	Scenario Outline: EE09_Create_Homesite_For_The_Community
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes in datatable
			| Unit | Homesite_Address | Address2               | City          | Lot_No | Lot_No_Suffix |
			| LU   | site_add         | Sector 32, Nector Add2 | Holly Springs | LRN    | tan           |
		Examples:
			| dummy_Community_Id |
			| 4507               |

	## CREATE BUYER
	@E2E @EE09 @bvt
	Scenario Outline: EE10_Create_New_Buyer_on_The_Lot
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with given attributes in datatable
			| First_Name | Last_Name | DesignerName | HomeSiteNumber | PlanName | BaseHomePrice | BuyerType  | CompleteByDate |
			| auto       | Byr       | --           | --             | plan89   | 400000        | Home Buyer | 10/11/2023     |
		Examples:
			| dummy_Community_Id |
			| 3854               |
	#### CORNEAL | CARIBBEAN BLUE || 200658 | 208483
	## CREATE Flooring Design scenrio
	@E2E @EE09 @bvt @wip1
	Scenario Outline: EE11_Create_New_Flooring_Design_Scenario_For_The_Buyer
		# Given Open the buyer details page of the Buyer Id 200658
		Given Flooring Design Scenario page is opened for the Buyer
		When a new flooring design scenario is created with optional and alternate rooms with given attributes in datatable
			| Buyer_Name          | Design_Scenario_Name | Design_Scenario_Comments      | Set_Active_Scenerio | createOptionalRooms |
			| AutoTstReactivateQt | Flr dScenario        | ds notes testing comments 122 | true                | true                |
		When Color and grout, if Tile rooms present, are added to all rooms per following in datatable
			| Prod_Category_of_Rooms | color      | grout | colorIndex |
			| WHC                    | STORM GREY | any   | 2          |
			| Tile Square/Geometric  | STORM GREY | any   | 2          |
		Examples:
			| dummy_Community_Id |
			| 3854               |

	# #if no value passed to color and grout-->they are picked randomly
	##Given the Add New Item button is clicked in the Additional Items tab of the flooring room editor page
	##Then the Additional Items Editor field is displayed in the flooring room editor page
	@E2E @EE10 @bvt @wip
	Scenario Outline: EE12_Add_Additional_Items_And_Adjustments_Added_To_Flooring_Room_Editor_Page
		When Additional items have been added to the flooring room editor page
		Then Additional Items on the Design Scenario page is confirmed

	@E2E @EE11 @bvt @wip
	Scenario Outline: EE13_Apply_Adjustments_to_The_Rooms
		When the Add New Adjustment button is clicked in the Adjustments tab in flooring room editor page
		Then Adjustments are applied with reason to the room

	@E2E @EE12 @bvt @wip
	Scenario Outline: EE14_Validate_View_Quote_Report_Entries_For_The_Design_Scenario
		#Given Buyers Page link under Design Center Menu is clicked
		When User clicks on the create quote button to download quote from the flooring selector page for the active design scenario
		Then Check the attributes on the downloaded quote: QuoteID, TotalAmount, Additional item attributes


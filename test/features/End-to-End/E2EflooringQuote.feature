@test
Feature: Flooring End-to-end Test 01

	Feature Description "End-to-end Community Set-up to Generating Flooring Quote"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@E2E @EE01
	Scenario Outline: EE01_Create_New_Community_Community_Setup_Page
		Given Open Community_Home_Page by clicking Communities link under Community Management menu
		When New button clicked to create new community and community information page
		When a Builder HDS Name from the dropdown, <community_name>, <community_id> added to the respective input boxes
		Then verify 'Community Status' checkbox to 'Include in Open Communities' is Checked
		Then Community Ready for Buyers Status - Set to Ready
		Then CW Suppression flag - Set to Inactive if it is not set already
		Then validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'
		When Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'
		Then Save button is clicked and verify new community_name in sub-heading
		Then Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'
		Examples:
			| community_name | community_id | builder_name   |
			| AutoTest       | cm_          | Tan_builders01 |

	@E2E @EE02
	Scenario Outline: EE02_Add_Flooring_Standard_Products_To_Community
		Given Communities page is opened and Standard Setups menu link is clicked
		When Flooring products with the given attributes are added as standards
			| ProdCategory          | NSISellPrice | SellPrice |
			| Carpet                | 6.05         | 6.25      |
			| Tile Square/Geometric | 2.10         | 2.20      |
		When A pad product with the given attributes is added as a standard
			| ProdCategory | BackOut_Price |
			| Pad          | 1.50          |
		#When EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected
		Then Save the standard Products to the community
		When Community Flooring Group Setup Page under Communities is opened and Saved

	@E2E @EE03
	#CREATE FLOOR PLAN and CREATE ROOMS : Community Management > Floor Plans

	Scenario Outline: EE03_Create_New_Floor_Plan_For_The_Community_And_Add_Rooms
		# Given Communities page is opened and Standard Setups menu link is clicked
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When New floor plan for the community is created and Save with the given attributes
			| Floor_Plan_No | Floor_Plan_Name | Floor_Plan_SF |
			| 1111          | FLPlan_11       | 2400          |
		When Rooms button is clicked and given attributes are added to the floor plan
			| Rooom_Name | Sqr_Footage |
			| Bedroom    | 500         |
			| Kitchen    | 400         |
			| MasterBR   | 600         |
			| Bathroom   | 200         |
			| Livingroom | 800         |
		When optional rooms for Bathroom and livingroom is selected using checkboxes
		Then The Flooring Rooms page is Saved
		Examples:
			| dummy_Community_Id |
			| 3836               |

	@E2E @EE04
	Scenario Outline: EE04_Create_Flooring_TakeOffs_Add_Alternate_rooms
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		Then Apply the Products for rooms in the floor plan and Save Flooring take-off amounts for the rooms
			| Rooms      | Prod_Category         | Stnd_Width | takeOff_Amount |
			| WHC        | Carpet                | 12'        | 130            |
			| Bathroom   | Carpet                | -          | 100            |
			| Bedroom    | Carpet                | -          | 100            |
			| Kitchen    | Carpet                | -          | 110            |
			| MasterBR   | Carpet                | -          | 110            |
			| Livingroom | Tile Square/Geometric | -          | 120            |
		When Alternate rooms are added to the floor plans
		Then Product Control by Area for floor plan is saved for the TakeOffs
		Examples:
			| dummy_Community_Id |
			| 3874               |

	@E2E @EE05
	Scenario Outline: EE05_Floor_Plan_With_Alternate_Room_Configurations
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		#When Alternate rooms are added to the floor plans
		When Alternate Room Configurations clicked and configure the Non Standard Room
		When the Configured Room from bedroom to GuestRoom named "AltRoomTest"
		Then verified the Configured Room "AltRoomTest" on the Alternate Room Configurations page
		Examples:
			| dummy_Community_Id |
			| 3874               |
## CW not a part of this test- Tarina
	# @E2E @EE06
	# Scenario Outline: EE06_Floor_Plan_With_CW_Structure_Specifications
	# 	Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
	# 	When Strucutre in Counter and Wall for floor plan is added with the given specifications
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
	# Scenario Outline: EE07_Add_Allowances_and_Take_Off_Amounts_For_The_Floor_Plan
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

	@E2E @EE08
	Scenario Outline: EE08_Create_Homesite_For_The_Community
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		# When the New button is clicked in the design center Community Homesite list page
		#Then the Homesite editor or information page for the design center community homesite is loaded
		Then a new homesite is created with the given attributes
			| Homesite_Address | Address2    | City          | Lot_No | Lot_No_Suffix |
			| Site 123         | Addlane 123 | HOlly Springs | LOT123 | SFX           |
		# | attributes    | value     |
		# | Lot_Number    | HS123     |
		# | Flr_Plan_Name | FLPlan_11 |
		# | Home_Address  |           |
		Examples:
			| dummy_Community_Id |
			| 3874               |

	#CREATE BUYER
	@E2E @EE09
	Scenario Outline: Create_New_Buyer
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with corresponding attributes
			| First_Name | Last_Name | DesignerName | HomeSiteNumber | PlanName  | BaseHomePrice | BuyerType  | CompleteByDate |
			| autoTest   | comm      | --           | --             | AT_plan89 | 400000        | Home Buyer | 10/11/2023     |
		Examples:
			| dummy_Community_Id |
			| 3874               |
	# @E2E @EE10
	# Scenario Outline: Create_Flooring_Design_Scenario_and_Quote
	# 	And A new flooring design scenario is created with the following attributes
	# 		| attributes           | value               |
	# 		| Buyer_Name           | AutoTstReactivateQt |
	# 		| Design_scenario_Name | testAutoDS          |
	# 		| Set_as_Active        | true                |
	# 	ADD: Select the optional and the alternate rooms
	# 	And Color and grout, if Tile rooms present, are added to all rooms per following
	# 		| Prod_Category_of_Rooms | color | grout |
	# 		| WHC                    |       |       |
	# 		| Tile Square/Geometric  |       |       |
	# 	#if no value passed to color and grout-->they are picked randomly
	# 	And the Add New Item button is clicked in the Additional Items tab of the flooring room editor page bvt
	# 	Then the Additional Items Editor field is displayed in the flooring room editor page
	# 	And Additional items have been added to the room editor page
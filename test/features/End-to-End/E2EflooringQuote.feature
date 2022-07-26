# ## End to End Tests
@test
Feature: Flooring End-to-end Test

	Feature Description "End-to-end Community Set-up to Generating Flooring Quote"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@E2E @tc:E2E01
	Scenario Outline: CREATE_NEW_COMMUNITY_Community_setup_page
		Given Open Community_Home_Page by clicking Communities link under Cummunity Management menu
		When New button clicked to create new community and community information page
		When a Builder HDS Name from the dropdown, <community_name>, <community_id> added to the respective input boxes
		Then verify 'Community Status' checkbox to 'Include in Open Communities' is Checked
		Then validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'
		When Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'
		Then Save button is clicked and verify new community_name in sub-heading
		When Community lifestyle options: Add and Save cuttoff info, display order '1' and select 'Appliances'
		Examples:
			| community_name | community_id | builder_name   |
			| AutoTest       | Com          | Tan_builders01 |

	@E2E @tc:E2E0
	Scenario Outline: ADD_STANDARD_PRODUCTS_Community_Management>Standard_Setups>Add_Product_Button
		Given Communities page is opened and Standard Setups menu link is clicked

		When Flooring products with the given attributes are added as standards
			| ProdCategory          | NSISellPrice | SellPrice |
			| Carpet                | 6.01         | 6.12      |
			| Tile Square/Geometric | 2.01         | 2.12      |

		When A pad product with the given attributes is added as a standard
			| ProdCategory | BackOut_Price |
			| Pad          | 1.02          |
		When EdgeType_Tab is clicked and 1-4inch Round edge_type option is selected
		Then Save the stadard Products to the community
		When Community Flooring Group Setup Page under Communities is opened and saved

	@E2E @tc:E2E03
	#CREATE FLOOR PLAN and CREATE ROOMS : Community Management > Floor Plans

	Scenario Outline: Create_a_New_floor_plan_for_the_community_and_add_rooms_it
		# Given Communities page is opened and Standard Setups menu link is clicked

		Given Floor Plans page in Communities menu under Cummunity Management menu is opened <dummy_Community_Id>
		When New floor plan for the community is created and Save with the given attributes
			| Floor_Plan_No | Floor_Plan_Name | Floor_Plan_SF |
			| 1193          | testPlan1       | 2000          |
		When Rooms button is clicked and given attributes are added to the floor plan
			| Rooom_Name | Sqr_Footage |
			| Bedroom    | 500         |
			| Kitchen    | 400         |
			| MasterBR   | 600         |
			| Bathroom   | 200         |
			| Livingroom | 800         |

		When optional rooms for Bathroom and livingroom is selected using checkboxes
		Then Rooms page is Saved
		Examples:
			| dummy_Community_Id |
			| 3622         |

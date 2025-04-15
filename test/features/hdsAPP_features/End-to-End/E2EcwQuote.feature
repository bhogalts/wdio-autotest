@test
Feature: HDS Copy Community and CW End-To-End Test-Suite
	Feature Description "End-to-end Community Copy to Generating Counter and Wall Scenario Quote with standard products option- these tests are not independent"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@E2E @EEC @copyAction @bvt @wip
	Scenario Outline: EEC_01_Open_A_Community_Having_Counter_&_Wall_Setup_Ready
		Given Open "Westford 3s PH 2" Community using the Search in Communities list page

	@E2E @EEC @Store
	Scenario Outline: EEC_02_Store_the_Data_From_the_Community_Info_Page_for_Different_Tabs(6)_of_Source_Community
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
	Scenario Outline: EEC_03_Store_the_Values_for_Standard_Setup_Page_of_Source_Community
		Then Store the values for Standard Setup page

	@E2E @EEC @Store @wip
	Scenario Outline: EEC_04_Store_the_Values_for_Floor_Plan_Alternate_Room_Configuration_Pages_of_Source_Community
		Then Store the values for Floor Plans page
		Then store the values for Floor Plans Alternate Room Configurations page
		Then Store the values for Flooring Control page

	@E2E @EEC @Store
	Scenario Outline: EEC_05_Store_Values_for_Counter_and_Wall_Structure_and_Details_Pages_of_Source_Community
		Then store CW Structure page areas from the source community
		Then store CW Details page areas from the source community

	@E2E @EEC @Store @wip
	Scenario Outline: EEC_06_Store_Values_for_Flooring_Extras_Rules_Page_of_Source_Community
		Then store Flooring Extras Rules List from the source community

	#copyUtility function
	@E2E @EEC @copyAction @bvt @wip
	Scenario Outline: EEC_07_Copy_Utility_Copy_a_Community_Having_Counter_&_Wall_Service_Enabled
		# Given set Community name copied yeyj_14Apr E2Ecopy Westford_3s_PH_2
		# Given open copied Community 'yeyj_14Apr E2Ecopy Westford_3s_PH_2' using Search in Communities list page
		When Copy Utility link is clicked, Copy Utility page is opened
		When A community is copied based on the given specifications in datatable
			| Source_Comm      | Available_Products | FloorPlans | Create_New_Comm | New_Comm_name             | New_Comm_Id |
			| Westford 3s PH 2 | true               | true       | true            | Westford 3s Copy MonthDay | TstID1      |
		Then open copied Community "copy" using Search in Communities list page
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

	@E2E @EEC @copyValidate @wip
	Scenario Outline: EEC_09_Compare_Copied_Community_Attributes_on_the_Different_Community_Pages
		Given open copied Community "copy" using Search in Communities list page
		Then compare Copied Community Standard Setup page data
		Then validate Copied Community Floor Plan page data
		Then validate Copied Community Flooring TakeOff page data
		Then validate Copied Community Floor Plans Alternate Room Configurations page
		Then validate Copied Community Flooring Control page data
		Then validate CW Structure page areas from the source community
		Then validate CW Details page areas from the source community
		Then compare Flooring Extras Rules List from the source community

	## Create Homesite for copied community
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_10_Create_A_Homesite_Lot_For_The_Community
		Given Floor Plans page under the Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes in datatable
			| Unit | Homesite_Address | Address2                | City          | Lot_No | Lot_No_Suffix |
			| LU23 | site_add         | Sector 77, Victor River | Holly Springs | LOT00  | tan           |
		Examples:
			| dummy_Community_Id |
			| 3912               |

	## CREATE BUYER
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_11_Create_a_New_Buyer_on_the_Homesite_Lot
		## open community details page
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with given attributes in datatable
			| First_Name | Last_Name | DesignerName | HomeSiteNumber | PlanName              | BaseHomePrice | BuyerType  | CompleteByDate |
			| Auto       | Byr       | Keelea Krear | --             | AutoCommunity_Source_ | 480000        | Home Buyer | 12/13/2025     |

	## CREATE Flooring_Design_Scenario
	@E2E @EEC @copyAction @bvt
	Scenario Outline: EEC_12_Create_a_New_Flooring_Design_Scenario_For_the_Buyer
		## open buyer info page
		Given Flooring Design Scenario page is opened for the Buyer
		When a new flooring design scenario is created with given attributes in datatable
			| Buyer_Name          | Design_Scenario_Name | Design_Scenario_Comments      | Set_Active_Scenario | createOptionalRooms |
			| AutoTstReactivateQt | Flr_DS               | ds notes testing comments 122 | true                | false               |
		Then flooring design scenario successfully created with the given attributes

	## CREATE CW Design Scenario
	@E2E @EEC @copyAction @bvt @wip
	Scenario Outline: EEC_13.0_Create_New_Counter_&_Wall_Design_Scenario_and_Add_Areas_to_the_Design
		## open buyer info page
		When Counter & Wall link under Design Center is open for a new scenario
		Then a new Counter & Wall scenario is created with the given attributes in datatable
			| scenario_Name | designer_name | effective_Date | is_Active_Scenario |
			| CW_DS         | Keelea Krear  | current date   | true               |
		Then an area is added to the design clicking the plus-sign icon, the Incomplete Area button appears and reload the page

	## CREATE CW Design Scenario
	@E2E @EEC @copyAction @bvt @wip
	Scenario Outline: EEC_13.1_CW_Design_Scenario_Add_Required_Products_CW_Takeoffs
		When the Show Quotability Status button is clicked in the CW Scenario Overview page
		Then required products are added to CW takeoffs for WT areas given datatable and grout product is added to the takeOffs
			# not used iin the test step
			| Room_Name | Area_Name    |
			| bathroom  | bathroomArea |
			| bedroom   | bedroom1Area |
			| kitchen   | kitchenArea  |
		Then Show Quotability Status button disappears and Create Quote button appears in the CW Scenario Overview page

	## CREATE CW Design Scenario
	@E2E @EEC @copyAction @bvt @wip1
	Scenario Outline: EEC_13.2_Create_Counter_and_Wall_Quote_for_the_Design_Scenario
		When the create quote button is clicked in the Scenario overview page
		Then verify the amount for the rooms are correct in the calculator breakdown

	## non-Independent
	@E2E @EEC @buyerReport @wip
	Scenario Outline: EEC_14_Buyer_Reports-Design_Summary_Buyer_Quote_Report
		Given User clicks to The Buyer's Report page link
		When User navigates to the report configuration page for Design Summary Buyer - Quote Report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Design Summary Buyer - Quote Report
		When User clicks recalculate button to generate a report
		Then a Design Summary Buyer Quote Report for <Service_offering> is successfully generated
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | byr        | Westford 3s PH 2 |

	## non-Independent
	@E2E @EEC11 @buyerReport
	Scenario Outline: EEC_15_Buyer_Reports-Preliminary_Design_Summary_Report
		Given User clicks to The Buyer's Report page link
		And User navigates to the report configuration page for Preliminary Design summary report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Preliminary Design summary report
		When User clicks recalculate button to generate a report
		Then a Preliminary design summary report is successfully generated for Counter & Wall
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | byr        | Westford 3s PH 2 |

	#related test scenarios copy CW Scenario with available options
	@E2E @wip
	Scenario Outline: EEC_16_Copy_Counter_&_Wall_Scenario_with_Set_Date_and_Time
		Given open the CW scenario details page for the buyer 205681 and store design details
		When user click on the Copy button to create to a new scenario using Copy-Scenario
		And User enters the name for new CW scenario
		And user selects Set Date and Time and choose Active Scenario checkbox
		When user clicks Copy button to submit page with given options
		Then verify the new scenario is created with the same details as the source scenario

	@E2E @wip
	Scenario Outline: EEC_17_Copy_Counter_&_Wall_Scenario_with_Job_Effective_Date_and_Time
		Given open the CW scenario details page for the buyer 205681 and store design details
		When user click on the Copy button to create to a new scenario using Copy-Scenario
		And User enters the name for new CW scenario
		And user selects Job Effective Date and Time and choose Active Scenario checkbox
		When user clicks Copy button to submit page with given options
		Then verify the new scenario is created with the same details as the source scenario

	@E2E @wip
	Scenario Outline: EEC_18_Validate_Quote_Status_Update_Pending_to_Signed_To_Revision
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Signed option in quote status dropdown to update the status in Counter and Wall
		And User enters current date in the Quote Signed Date field for CW and clicks the Save button
		Then validate counter and wall scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Revision option in quote status dropdown to update the status in Counter and Wall
		And User clicks the Save button
		Then validate counter and wall scenario editor page does not show 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206106 |

	@E2E @wip
	Scenario Outline: EEC_19_Validate_Quote_Status_to_Cancelled
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Signed option in quote status dropdown to update the status in Counter and Wall
		And User enters current date in the Quote Signed Date field for CW and clicks the Save button
		Then validate counter and wall scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Cancelled option in quote status dropdown to update the status in Counter and Wall
		And User clicks the Save button
		Then validate counter and wall scenario editor page does not show 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206106 |

	@E2E @wip
	Scenario Outline: EEC_20_Validate_Quote_Status_Update_Signed_To_Completed
		Given Buyers Page link under Design Center Menu is clicked
		And open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Signed option in quote status dropdown to update the status in Counter and Wall
		And User enters current date in the Quote Signed Date field for CW and clicks the Save button
		Then validate counter and wall scenario editor page shows 'selections cannot be edited' message

		When open buyer information page for the buyer_id <job_id> having a CW quote created
		When User selects Completed option in quote status dropdown to update the status in Counter and Wall
		And User enters current date in the Quote Signed Date field for CW and clicks the Save button
		Then validate counter and wall scenario editor page shows 'selections cannot be edited' message
		Examples:
			| job_id |
			| 206106 |


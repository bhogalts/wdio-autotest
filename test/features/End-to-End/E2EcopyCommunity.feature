@test
Feature: End-to-End Copy Community Test-Suite
	Feature Description "End-to-end Community Copy to Generating CW Scenario Quote with standard products option- the tests are not independent"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin
	@EEC @wip
	Scenario Outline: EEC_01_Copy community Open a Community "westford 3s"
		Given Open a Community "westford 3s" using Search in Communities list page under Community Management menu
	@EEC @wip
	Scenario Outline: EEC_02_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber Save Data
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
	@EEC @wip
	Scenario Outline: EEC_03_Copy community - Store the values for Standard Setup page for source Community
		Then Store the values for Standard Setup page
	@EEC @wip
	Scenario Outline: EEC_04_Copy community - Store the values for Floor Plans page for source Community
		Then Store the values for Floor Plans page
		Then Store the values for Floor Plans Alternate Room Configurtions page
		Then Store the values for Flooring Control page
	@EEC @wip
	Scenario Outline: EEC_05_Copy community - Store the values for Counter and Wall Structure page for source Community
		Then store CW Structure page areas from the source community
		Then store CW Details page areas from the source community
	@EEC @wip
	Scenario Outline: EEC_06_Copy community - Store the values for Counter and Wall Structure page for source Community
		Then store Flooring Extras Rules List from the source community
	@EEC @wip
	Scenario Outline: EEC_07_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber
		#Given open copied Community "Westford 3s" using Search in Communities list page
		When Copy Utility link is clicked, Copy Utility page is opened
		When A community is copied based on the following specifications in datatable
			| Source_Comm | Available_Products | FloorPlans | Create_New_Comm | New_Comm_name             | New_Comm_Id |
			| Westford 3s | true               | true       | true            | Westford 3s Copy MonthDay | TstID1      |
		Then open copied Community "copyUtility" using Search in Communities list page
		Then disallow CWSupression and set Community_Ready_for_Buyers status Ready if not set already
	@EEC
	Scenario Outline: EEC_08_verify Copied community HomePage_Tabs(6)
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

	@EEC @wip
	Scenario Outline: EEC_09_Compare copied community attributes on different pages
		Given open copied Community "13Dec_CopyUtility" using Search in Communities list page
		Then compare Copied Community Standard Setup page data
		Then validate Copied Community Floor Plan page data
		Then validate Copied Community Flooring TakeOff page data
		Then validate Copied Community Floor Plans Alternate Room Configurtions page
		Then validate Copied Community Flooring Control page data
		Then validate CW Structure page areas from the source community
		Then validate CW Details page areas from the source community
		Then compare Flooring Extras Rules List from the source community

	@EEC @wip
	#Create_Homesite for copied community
	Scenario Outline: EEC_10_Create_Homesite_For_The_Community
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes in datatable
			| Homesite_Address | Address2             | City          | Lot_No | Lot_No_Suffix |
			| site_add         | Sector 36, add2 line | Holly Springs | LOT123 | sfx           |
		Examples:
			| dummy_Community_Id |
			| 3912               |
	@EEC @wip
	#CREATE BUYER
	Scenario Outline: EEC_11_Create_New_Buyer_And_Design_Scenario
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with corresponding attributes in datatable
			| First_Name   | Last_Name | DesignerName   | HomeSiteNumber | PlanName                    | BaseHomePrice | BuyerType  | CompleteByDate |
			| autoCopyComm | Byr       | Katherine Hill | --             | AutomationCommunity_Source_ | 480000        | Home Buyer | 10/11/2023     |
	@EEC @wip
	#CREATE Flooring_Design_Scenario
	Scenario Outline: EEC_12_Create_Flooring_Design_Scenario_And_Quote
		Given Flooring Design Scenario page is open for the Buyer
		When a new flooring design scenario is created with given attributes in datatable
			| Buyer_Name          | Design_Scenario_Name | Design_Scenario_Comments      | Set_Active_Scenerio | createOptionalRooms |
			| AutoTstReactivateQt | autotest DScnrio     | ds notes testing comments 122 | true                | false               |
	@EEC @wip1
	#CREATE Counter_&_Wall_Design_Scenario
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

	@wip1
	Scenario Outline: EEC_14_Design_Summary_Buyer_Quote_Report
		Given User clicks to The Buyer's Report page link
		When User navigates to the report configuration page for Design Summary Buyer - Quote Report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Design Summary Buyer - Quote Report
		When User clicks recalculate button to generate a report
		Then A Design Summary Buyer Quote Report for <Service_offering> is successfully generated
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | alex       | Westford 3s PH 2 |
	@wip1
	Scenario Outline: EEC_15_Preliminary_Design_summary_Report
		Given User clicks to The Buyer's Report page link
		And User navigates to the report configuration page for Preliminary Design summary report
		# And User selects to group by Category with room list for Preliminary Design summary report
		And User selects <Service_offering> in the Service offering dropdown of the Configuration page for Preliminary Design summary report
		When User clicks recalculate button to generate a report
		Then A Preliminary design summary report is successfully generated for Counter & Wall
		Examples:
			| Service_offering | Buyer_Name | Community_Name   |
			| Counter & Wall   | alex       | Westford 3s PH 2 |
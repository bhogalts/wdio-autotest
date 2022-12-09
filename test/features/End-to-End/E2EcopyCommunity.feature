@test
Feature: End-to-End Copy Community Test-Suite
	Feature Description "End-to-end Community Copy to Generating CW Scenario Quote with standard products option"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin
	@ECopy @wip
	Scenario Outline: EEC_01_Copy community Open a Community "westford 3s"
		Given Open a Community "westford 3s" using Search in Communities list page under Community Management menu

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

	Scenario Outline: EEC_02.1_Copy community - Store the values for Standard Setup page for C1 Communinty
		Then Store the values for Standard Setup page

	Scenario Outline: EEC_02.2_Copy community - Store the values for Floor Plans page for C1 Communinty
		Then Store the values for Floor Plans page
		Then Store the values for Floor Plans Alternate Room Configurtions page
	@wip
	Scenario Outline: EEC_02.2_Copy community - Store the values for Counter and Wall Structure page for source Communinty
		Then store CW Structure page areas from the source community
	@wip
	Scenario Outline: EEC_02.2_Copy community - Store the values for Counter and Wall Structure page for source Communinty
		Then store Flooring Extras Rules List from the source community
	@wip
	Scenario Outline: EEC_03_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber
		#Given open copied Community "Westford 3s" using Search in Communities list page
		When Copy Utility link is clicked, Copy Utility page is opened
		When A community is copied based on the following specifications
			| Source_Comm | Available_Products | FloorPlans | Create_New_Comm | New_Comm_name             | New_Comm_Id |
			| Westford 3s | true               | true       | true            | Westford 3s Copy MonthDay | TstID1      |
		Then open copied Community "copyUtility" using Search in Communities list page
		Then disallow CWSupression and set Community_Ready_for_Buyers status Ready if not set already
	@wip
	Scenario Outline: EEC_05_verify Copied community HomePage_Tabs(6)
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
	#Then Creation of new Community and presence of selected copy items in the new community is verified viz Builder Reference number, calculation setup, contact setup and service offerings dropdown values and Custom calculator checkbox
	# Community Ready for Buyers Status – Set to Ready if it is not set already
	# CW Suppression flag – Set to Inactive if it is not set already
	# And Wall Tile is set as a required service offering and use of HDS Custom calculator is applied

	#  #Check for copied community attributes
	#  #Flooring – Room list, specifically optional and alternate rooms, Net SF values, extra allowance, Flooring extra rules, and carpet take-off values
	#  #Setup Standard products for Flooring and CW – Community Standard Setup page
	#  #Setup these standard products on the Flooring Take-offs
	@wip1
	Scenario Outline: EEC_06_Compare copied community attributes
		Given open copied Community "mzde_9Dec_CopyUtility" using Search in Communities list page
		Then compare Copied Community Standard Setup page data
		Then validate Copied Community Floor Plan page data
		Then validate Copied Community Floor TakeOff page data
		Then validate Copied Community Floor Plans Alternate Room Configurtions page
		Then validate CW Structure page areas from the source community
		Then compare Flooring Extras Rules List from the source community
	@wip
	#Create_Homesite for copied community
	Scenario Outline: EEC_07_Create_Homesite_For_The_Community
		Given Floor Plans page in Communities menu under Community Management menu is opened <dummy_Community_Id>
		When Homesite Setup link is clicked in the design center community menu
		Then a new homesite is created with the given attributes
			| Homesite_Address | Address2              | City          | Lot_No | Lot_No_Suffix |
			| site_add         | Sector_321, add2 line | Holly Springs | LOT123 | sfx          |
		Examples:
			| dummy_Community_Id |
			| 3912               |
	#CREATE BUYER
	Scenario Outline: EEC_08_Create_New_Buyer_And_Design_Scenario
		Given Buyers Page link under Design Center Menu is clicked and new Buyer button is clicked
		Then a new Buyer is created with corresponding attributes
			| First_Name | Last_Name | DesignerName | HomeSiteNumber | PlanName                    | BaseHomePrice | BuyerType  | CompleteByDate |
			| autoTest   | Byr       | --           | --             | AutomationCommunity_Source_ | 400000        | Home Buyer | 10/11/2023     |
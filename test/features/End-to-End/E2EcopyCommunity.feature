@test
Feature: End-to-End Copy Community Test-Suite
	Feature Description "End-to-end Community Copy to Generating CW Scenario Quote with standard products option"

	Background: Login as HDS Admin
		Given I am logged in to HDS as a Admin
	@CopyE2E @CE01 @wip
	Scenario Outline: EEC_01_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber
		Given Open a Community "westford 3s" using Search in Communities list page under Community Management menu
	@CE02 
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

	@CE02 @wip
	Scenario Outline: EEC_02.1_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber Save Data
		Then Store the values for Standard Setup page

	@CopyE2E @CE03
	Scenario Outline: EEC_03_Copy community having Counter and wall setup under Taylor-Morrison-Raleigh Subscriber
		#Given Open a Community "westford 3s" using Search in Communities list page under Community Management menu
		When Copy Utility link is clicked, Copy Utility page is opened
		When A community is copied based on the following specifications
			| Source_Comm | Available_Products | FloorPlans | Create_New_Comm | New_Comm_name             | New_Comm_Id |
			| Westford 3s | true               | true       | true            | Westford 3s Copy MonthDay | TstID1      |
	@CopyE2E @CE04
	Scenario Outline: EEC_04_verify Copied community Page
		Given Open copied Community "copyUtility" using Search in Communities list page
		Then disallow CWSupression and set Community_Ready_for_Buyers status Ready if not set already
	# When User opens community named <Community_Name>
	@CopyE2E @CE05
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
	@CopyE2E @CE06
	Scenario Outline: Validate copied community attributes
		Given Open copied Community "copyUtility" using Search in Communities list page


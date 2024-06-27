@test
Feature: HDS Site Administration_I Test-Suite

	Feature Description "This Feature validates the critical functionalities in HDS Site Administration Menu"
	# ## ALL tests passed
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:SA_3000 @clickthrough @siteAdmin
	Scenario: SA_I_01_Verify_Site_Admin_Area_Types_page
		Given HDS Home page is displayed
		When Area Types link under Site Administration Menu is clicked
		Then Area Types page is loaded


	#Area Types-New
	@tc:SA_3001 @clickthrough @bvt @siteAdmin
	Scenario: SA_I_02_Verify_Site_Admin_Area_Types_New
		#Given HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the New button is clicked in the site-level Area Type page
		Then the modal for creating new Area type is displayed in the site-level Area Type page
		And Close "NewArea" Modal

	#Area Types-Edit
	@tc:SA_3002 @clickthrough @siteAdmin
	Scenario: SA_I_03_Verify_Site_Admin_Area_Types_Edit
		#Given HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the Edit button is clicked for a randomly selected AreaType in the site-level Area Type page
		Then the Area Type editor Modal is displayed in the site-level Area Type page
		And Close "EditArea" Modal

	#Area Types-DiSA_I_ble
	@tc:SA_3003 @clickthrough @siteAdmin
	Scenario: SA_I_04_Verify_Site_Admin_Area_Types_disable
		# HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the Disable button is clicked for a randomly selected AreaType in the site-level Area Type page
		Then the modal for disabling an Area type is displayed in the site-level Area Type page
		And Close "DisableArea" Modal

	# #Area Types-Delete
	# @tc:2062 @wip @clickthrough @bvt
	# Scenario: SA_I_04d_Verify_Site_Admin_Area_Types_delete
	# 	Given HDS Home page is displayed
	# 	And Area Types link under Site Administration Menu is clicked
	# 	When the Delete button is clicked for a randomly selected AreaType in the site-level Area Type page
	# 	Then the modal for deleting an Area type is displayed in the site-level Area Type page

	@tc:SA_3004 @clickthrough @siteAdmin
	Scenario: SA_I_05_Verify_Site_Admin_Assign_TakeOff_page
		Given HDS Home page is displayed
		When Assign Take Offs page link under Site Administration Menu is clicked
		Then Assign Take Offs page is loaded

	## time consuming test - placed siteAdmin_III
	# @tc:SA_2083 @clickthrough @siteAdmin
	# Scenario: SA_I_07_Verify_Site_Admin_Assign_TakeOff_Missing_Quantities_Report_Generated
	# 	#Given HDS Home page is displayed
	# 	Given the Missing Quantities Report link in the Site Admin menu is clicked
	# 	When the Report Viewer page loaded
	# 	Then the Report Viewer is successfully generated

	#Assign Take Offs-Edit
	@tc:SA_2065 @clickthrough @bvt @siteAdmin
	Scenario: SA_I_08_Verify_Site_Admin_Assign_TakeOff_page_edit_button
		Given HDS Home page is displayed
		Given Assign Take Offs page link under Site Administration Menu is clicked
		When the Edit button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page
		Then the take Off editor Modal is displayed in the site-level Assign Take Offs list page
		And Close "EditAssignTakeOff" Modal

	#Assign Take Offs-Disable
	@tc:SA_2067 @clickthrough @siteAdmin
	Scenario: SA_I_09_Verify_Site_Admin_Assign_TakeOff_page_disable_button
		# Given HDS Home page is displayed
		Given Assign Take Offs page link under Site Administration Menu is clicked
		When the Disable button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page
		Then the Modal for disabling a take off is displayed in the site-level Assign Take Offs list page
		And Close "DisableAssignTakeOff" Modal

	#Assign Take Offs-Add Take Off
	@tc:SA_2068 @clickthrough @bvt @siteAdmin
	Scenario: SA_I_10_Verify_Site_Admin_Assign_TakeOff_page_add_TakeOff_button
		# Given HDS Home page is displayed
		Given Assign Take Offs page link under Site Administration Menu is clicked
		When the Add take off button is clicked for a randomly selected Area Type in the site-level Assign Take Offs list page
		Then the Modal for adding a take off is displayed in the site-level Assign Take Offs list page
		And Close "AddTakeOff" Modal

	@tc:SA_2069 @clickthrough @siteAdmin
	Scenario: SA_I_11_Verify_Site_Admin_Patterns_page
		Given HDS Home page is displayed
		When Patterns link under Site Administration Menu is clicked
		Then Patterns page is loaded

	# UI changes on Pattern page - New button is disable on page load
	@tc:SA_2070 @clickthrough @siteAdmin
	Scenario: SA_I_12_Verify_Site_Admin_Patterns_New_Pattern_button
		#Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		When the New Pattern button is clicked in the site-level Patterns list page
		Then the New Pattern Modal is displayed in the site-level patterns list page
		And Close "NewPattern" Modal

	@tc:SA_2071 @clickthrough @bvt @siteAdmin
	Scenario: SA_I_13_Verify_Site_Admin_Patterns_Edit_button
		#Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		When the Edit button is clicked for a randomly selected Pattern in the site-level Pattern page
		Then the pattern editor Modal is displayed in the site-level patterns list page
		And Close "EditPattern" Modal

	@tc:SA_2073 @clickthrough @bvt @siteAdmin1
	Scenario Outline: SA_I_14_Verify_Site_Admin_Patterns_Modals(2)_Hide_Image
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		And the <button> is clicked for a randomly selected Pattern in the Patterns list page
		When the hide link is clicked in the <pattern> modal
		Then the pattern image is not displayed in <pattern> modal
		When the show link is clicked in the <pattern> modal
		Then the pattern image is displayed in <pattern> modal
		And close <button> Modal with click
		Examples:
			| button  | pattern         |
			| Edit    | Edit_Pattern    |
			| Disable | Disable_Pattern |

	@tc:SA_2073 @clickthrough @bvt @siteAdmin1
	Scenario Outline: SA_I_15_Verify_Site_Admin_Copy_Patterns_Modal_Hide_Image
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		And the <button> is clicked for a randomly selected Pattern in the Patterns list page
		# When the hide link is clicked in the <pattern> modal
		When the hide link is clicked in the <pattern> modal
		Then the pattern image is not displayed in <pattern> modal
		When the show link is clicked in the <pattern> modal
		Then the pattern image is displayed in <pattern> modal
		And close <button> Modal with click
		Examples:
			| button | pattern      |
			| Copy   | Copy_Pattern |

	@tc:2074 @clickthrough @siteAdmin @bvt
	Scenario: SA_I_16_Verify_Site_Admin_Patterns_Edit_UploadNew_Image
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		And the Edit button is clicked for a randomly selected Pattern in the site-level Pattern page
		When the image is clicked in the Pattern Editor modal
		Then file upload field is displayed in the Pattern editor modal
		And Close "EditPattern" Modal

	###this scenerio covered in @tc:SA_2073
	@tc:2075_2  @clickthrough @bvt @siteAdmin
	Scenario: SA_I_17_Verify_Site_Admin_Patterns_Disable_button
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		When the Disable button is clicked for a randomly selected Pattern in the site-level Patterns list page
		Then the Disable Pattern Modal is displayed in the site-level patterns list page
		Then Close "DisablePattern" modal pop-up

	@tc:2075_3 @clickthrough @bvt @siteAdmin15
	Scenario: SA_I_18_Verify_Site_Admin_Patterns_AddNewTakeOff_Button
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		When the Add New TakeOff button is clicked for a randomly selected Pattern in the site-level Patterns list page
		Then the Add New TakeOff Modal is displayed in the site-level patterns list page
		And Close "AddNewTakeOff" Modal

	@tc:2075_4 @clickthrough @siteAdmin
	Scenario: SA_I_19_Verify_Site_Admin_Patterns_Tracer_button
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Fireplaces Area Type is selected
		When the 'Tracer' button is clicked for a randomly selected Pattern in the site-level Patterns list page
		Then A new window for editing CW Pattern tracer is opened from the Site-Admin Patterns page

	@tc:2075 @clickthrough @siteAdmin
	Scenario: SA_I_20_Verify_Tagging_Prod_Categories_page
		# Given HDS Home page is displayed
		When Tagging Product Categories page link under Site Administration Menu is clicked
		Then Tagging Product Categories page is loaded

	@tc:2076 @clickthrough @siteAdmin
	Scenario: SA_I_21_Verify_Buyer_Types_page
		Given HDS Home page is displayed
		When Buyer Types Page link under Site Administration Menu is clicked
		Then Buyer Types Page is loaded

	# #Buyer Types - New -- NEW BUTTON REMOVED - 20-Sep-2022
	# #46
	# @tc:2077 @clickthrough @siteAdmin
	# Scenario: SA_I_22_Verify_Buyer_Types_page_New_button
	# 	# Given HDS Home page is displayed
	# 	And Buyer Types Page link under Site Administration Menu is clicked
	# 	When the New button is clicked in the Buyer Type list page
	# 	Then the Buyer type editor page under Site Admin menu is loaded

	#Buyer Types - Edit
	#47
	@tc:2078 @clickthrough @bvt @siteAdmin
	Scenario: SA_I_23_Verify_Buyer_Types_page_Open
		Given HDS Home page is displayed
		And Buyer Types Page link under Site Administration Menu is clicked
		When the Open button is clicked for a randomly selected Buyer type in the Buyer Types list page
		Then the Buyer type editor page under Site Admin menu is loaded

#### EOD------------

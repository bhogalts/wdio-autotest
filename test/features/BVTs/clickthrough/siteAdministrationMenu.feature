@test
Feature: HDS Site Administration

	Feature Description "This Feature validates the critical functionalities in HDS Site Administration"
 # ## ALL tests passed - Tanvir
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	# ##SITE ADMINISTRATION MENU======================================================

	@tc:SA_3000 @clickthrough @siteAdmin
	Scenario: SA01_Verify_Site_Admin_Area_Types_page
		Given HDS Home page is displayed
		When  Area Types link under Site Administration Menu is clicked
		Then  Area Typespage is loaded


	#Area Types-New
	@tc:SA_3001 @clickthrough @bvt @siteAdmin
	Scenario: SA02_Verify_Site_Admin_Area_Types_New
		#Given HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the New button is clicked in the site-level Area Type page
		Then the modal for creating new Area type is displayed in the site-level Area Type page
		And Close "NewArea" Modal


	#Area Types-Edit
	@tc:SA_3002 @clickthrough @siteAdmin
	Scenario: SA03_Verify_Site_Admin_Area_Types_Edit
		#Given HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the Edit button is clicked for a randomly selected AreaType in the site-level Area Type page
		Then the Area Type editor Modal is displayed in the site-level Area Type page
		And Close "EditArea" Modal

	#Area Types-Disable
	@tc:SA_3003 @clickthrough @bvt @siteAdmin
	Scenario: SA04_Verify_Site_Admin_Area_Types_disable
		# HDS Home page is displayed
		Given Area Types link under Site Administration Menu is clicked
		When the Disable button is clicked for a randomly selected AreaType in the site-level Area Type page
		Then the modal for disabling an Area type is displayed in the site-level Area Type page
		And Close "DisableArea" Modal

	# #Area Types-Delete
	# @tc:2062 @wip @clickthrough @bvt
	# Scenario: SA04d_Verify_Site_Admin_Area_Types_delete
	# 	Given HDS Home page is displayed
	# 		And Area Types link under Site Administration Menu is clicked
	# 	When the Delete button is clicked for a randomly selected AreaType in the site-level Area Type page
	# 	Then the modal for deleting an Area type is displayed in the site-level Area Type page

	@tc:SA_3004 @clickthrough @siteAdmin
	Scenario: SA05_Verify_Site_Admin_Assign_Take_Off_page
		Given HDS Home page is displayed
		When  Assign Take Offs page link under Site Administration Menu is clicked
		Then  Assign Take Offs page is loaded


	#Assign Take Off--Missing Quantities Report
	@tc:SA_2064 @clickthrough @siteAdmin
	Scenario: SA06_Verify_Site_Admin_Assign_Take_Off_Missing_Qty's_Rprt_link
		#Given HDS Home page is displayed
		When the Missing Quantities Report link in the Site Admin menu is clicked
		Then the Report Viewer page loaded

	@tc:SA_2083 @clickthrough @siteAdmin
	Scenario: SA07_Verify_Site_Admin_Assign_Take_Off_Missing_Qty's_Rprt_link
		#Given HDS Home page is displayed
		Given the Missing Quantities Report link in the Site Admin menu is clicked
		When the Report Viewer page loaded
		Then the Report Viewer is successfully generated

	#Assign Take Offs-Edit
	@tc:SA_2065 @clickthrough @bvt @siteAdmin
	Scenario: SA08_Verify_Site_Admin_Assign_Take_Off_page_edit_bttn
		#Given HDS Home page is displayed
		Given Assign Take Offs page link under Site Administration Menu is clicked
		When the Edit button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page
		Then the take Off editor Modal is displayed in the site-level Assign Take Offs list page
		And Close "EditAssignTakeOff" Modal


	#Assign Take Offs-Disable
	@tc:SA_2067 @clickthrough @siteAdmin
	Scenario: SA09_Verify_Site_Admin_Assign_Take_Off_page_disable_bttn
		# Given HDS Home page is displayed
		Given  Assign Take Offs page link under Site Administration Menu is clicked
		When the Disable button is clicked for a randomly selected Takeoff in the site-level Assign Take Offs list page
		Then the Modal for disabling a take off is displayed in the site-level Assign Take Offs list page
		And Close "DisableAssignTakeOff" Modal

	#Assign Take Offs-Add Take Off
	@tc:SA_2068 @clickthrough @bvt @siteAdmin
	Scenario: SA10_Verify_Site_Admin_Assign_Take_Off_page_add_TakeOff_bttn
		# Given HDS Home page is displayed
		Given  Assign Take Offs page link under Site Administration Menu is clicked
		When the Add take off button is clicked for a randomly selected Area Type in the site-level Assign Take Offs list page
		Then the Modal for adding a take off is displayed in the site-level Assign Take Offs list page
		And Close "AddTakeOff" Modal

	@tc:SA_2069 @clickthrough @siteAdmin
	Scenario: SA11_Verify_Site_Admin_Patterns_page
		Given HDS Home page is displayed
		When  Patterns link under Site Administration Menu is clicked
		Then  Patterns page is loaded

	@tc:SA_2070 @clickthrough @siteAdmin
	Scenario: SA12_Verify_Site_Admin_Patterns_New_Pattern_bttn
		#Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		When the New Pattern button is clicked in the site-level Patterns list page
		Then the New Pattern Modal is displayed in the site-level patterns list page
		And Close "NewPattern" Modal

	@tc:SA_2071 @clickthrough @bvt @siteAdmin
	Scenario: SA13_Verify_Site_Admin_Patterns_Edit_bttn
		#Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Area Type Selected
		When the Edit button is clicked for a randomly selected Pattern in the site-level Pattern page
		Then the pattern editor Modal is displayed in the site-level patterns list page
		And Close "EditPattern" Modal

	# this scenerio covered in @tc:SA_2073
	# @tc:2072 @clickthrough @bvt @siteAdmin
	# Scenario: SA14_Verify_Site_Admin_Patterns_Copy_bttn
	# 	# Given HDS Home page is displayed
	# 	Given Patterns link under Site Administration Menu is clicked
	# 	And Area Type Selected
	# 	When the Copy button is clicked for a randomly selected Pattern in the site-level Patterns list page
	# 	Then the Copy Pattern Modal is displayed in the site-level patterns list page

	@tc:SA_2073 @clickthrough @bvt @siteAdmin
	Scenario Outline: SA15_Verify_Site_Admin_Patterns_Modals_hide_image
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Area Type Selected
		And the <button> is clicked for a randomly selected Pattern in the  Patterns list page
		When the hide link is clicked in the modal displayed in the site-level <pattern> page
		Then the pattern image in <pattern> modal is not displayed
		When the show link is clicked in the modal displayed in the site-level <pattern> page
		Then the pattern image in <pattern> modal is displayed
		And Close <button> Modal with click
		Examples:
			| button  | pattern         |
			| Copy    | Copy_Pattern    |
			| Edit    | Edit_Pattern    |
			| Disable | Disable_Pattern |

	@tc:2074 @clickthrough @siteAdmin @bvt
	Scenario: SA16_Verify_Site_Admin_Patterns_Edit_uploadNew Image
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Area Type Selected
		And the Edit button is clicked for a randomly selected Pattern in the site-level Pattern page
		When the image is clicked in the Pattern Editor modal
		Then file upload field is displayed in the Pattern editor modal
		And Close "EditPattern" Modal

	# this scenerio covered in @tc:SA_2073
	# @tc:2075_2  @clickthrough @bvt @siteAdmin
	# Scenario: SA17_Verify_Site_Admin_Patterns_Disable_bttn
	# 	# Given HDS Home page is displayed
	# 		And Patterns link under Site Administration Menu is clicked
	# 		And Area Type Selected
	# 	When the Disable button is clicked for a randomly selected Pattern in the site-level Patterns list page
	# 	Then the Disable Pattern Modal is displayed in the site-level patterns list page

	@tc:2075_3 @clickthrough @siteAdmin @bvt
	Scenario: SA18_Verify_Site_Admin_Patterns_AddNewTakeOff_Button
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Area Type Selected
		When the Add New TakeOff button is clicked for a randomly selected Pattern in the site-level Patterns list page
		Then the Add New TakeOff Modal is displayed in the site-level patterns list page
		And Close "AddNewTakeOff" Modal

	@tc:2075_4 @clickthrough @bvt @siteAdmin
	Scenario: SA19_Verify_Site_Admin_Patterns_Tracer_bttn
		# Given HDS Home page is displayed
		Given Patterns link under Site Administration Menu is clicked
		And Area Type Selected
		When the 'Tracer' button is clicked for a randomly selected Pattern in the site-level Patterns list page
		Then A new window for editing CW Pattern tracer is opened from the Site-Admin Patterns page

	@tc:2075 @clickthrough @siteAdmin
	Scenario: SA20_Verify_Tagging_Prod_Categories_page
		# Given HDS Home page is displayed
		When  Tagging Product Categories page link under Site Administration Menu is clicked
		Then  Tagging Product Categories page is loaded

	@tc:2076 @clickthrough @siteAdmin
	Scenario: SA21_Verify_Buyer_Types_page
		Given HDS Home page is displayed
		When  Buyer Types Page link under Site Administration Menu is clicked
		Then  Buyer Types Page is loaded

	#Buyer Types - New
	#46
	@tc:2077 @clickthrough @siteAdmin
	Scenario: SA22_Verify_Buyer_Types_page_New_bttn
		# Given HDS Home page is displayed
		And Buyer Types Page link under Site Administration Menu is clicked
		When the New button is clicked in the Buyer Type list page
		Then the Buyer type editor page under Site Admin menu is loaded


	#Buyer Types - Edit
	#47
	@tc:2078 @clickthrough @bvt @siteAdmin
	Scenario: SA23_Verify_Buyer_Types_page_Open
		Given HDS Home page is displayed
		And Buyer Types Page link under Site Administration Menu is clicked
		When the Open button is clicked for a randomly selected Buyer type in the Buyer Types list page
		Then the Buyer type editor page under Site Admin menu is loaded

	@tc:2079 @clickthrough @siteAdmin
	Scenario: SA24_Verify_Admin_Category_Svc_Offering_listPage
		Given HDS Home page is displayed
		When  Category Service Offering page link under Administration Menu is clicked
		Then  Category Service Offering page is loaded

	#Category Svc Offerings - New
	#50
	@tc:2080 @clickthrough @siteAdmin
	Scenario: SA25_Verify_Admin_Category_Svc_Offering_New_bttn
		# Given HDS Home page is displayed
		And Category Service Offering page link under Administration Menu is clicked
		When the New button is clicked in the Category Service Offering list page
		Then the Category Service Offering editor page is loaded

	#Category Svc Offerings  - Edit
	#51
	@tc:SA_2081 @clickthrough @bvt @siteAdmin
	Scenario: SA26_Verify_Admin_Category_Svc_Offering_Open
		# Given HDS Home page is displayed
		And Category Service Offering page link under Administration Menu is clicked
		When the Open button is clicked for a randomly selected Category in the Category Service Offering list page
		Then the Category Service Offering editor page is loaded


	@tc:SA_2082 @clickthrough @bvt @test @security
	Scenario: SA26_Verify_Admin_Category_Service_Offering_Next_Prev_Pages
		# Given HDS Home page is displayed
		And Category Service Offering page link under Administration Menu is clicked
		When Category Service Offering Next Page button is clicked the page count increases
		Then Category Service Offering Prev Page button is clicked the page count descreases


	@tc:101 @clickthrough @bvt @siteAdmin
	Scenario: SA27_Verify_Site_Admin_Edge_Types_page
		#Given HDS Home page is displayed
		When Edge Types link under Site Administration Menu is clicked
		Then Edge Types page is loaded

	@tc:SA_102 @clickthrough @bvt @siteAdmin
	Scenario: SA28_Verify_Site_Admin_Edge_Types_page_New_Edge_Type_Modal
		#Given HDS Home page is displayed
		And Edge Types link under Site Administration Menu is clicked
		And Edge Types page is loaded
		When the New Edge type button is clicked
		Then New Edge Type Modal displayed
		And Close "NewEdgeType" Modal

	@tc:SA_103 @clickthrough @bvt @siteAdmin
	Scenario: SA29_Verify_Site_Admin_Edge_Types_page_close_Edit_Modal
		#Given HDS Home page is displayed
		And Edge Types link under Site Administration Menu is clicked
		And Edge Types page is loaded
		When the Edge type Edit button is clicked
		Then Edge Types Edit Modal displayed
		And Close "EditEdgeType" Modal

	@tc:SA_104 @clickthrough @bvt @siteAdmin
	Scenario: SA30_Verify_Site_Admin_Edge_Types_page_Close_Subscribers_Modal
		#Given HDS Home page is displayed
		And Edge Types link under Site Administration Menu is clicked
		And Edge Types page is loaded
		When the Edge type Subscribers button is clicked
		Then Edge Type Subscribers Modal displayed
		And Close "SubsEdgeType" Modal

	@tc:SA_105 @clickthrough @siteAdmin
	Scenario: SA31_Verify_Site_Admin_Edge_Types_page
		#Given HDS Home page is displayed
		And Edge Types link under Site Administration Menu is clicked
		And the Edge type Subscribers button is clicked
		When searching for Subscriber Name on Subscribers Search Box
		Then Edit Subscribers List modal should only filter the Subscriber Name
		And Close "SubsEdgeType" Modal

	@tc:SA_106 @clickthrough @siteAdmin
	Scenario: SA32_Verify_Site_Admin_Edge_Types_Disable_Edge
		#Given HDS Home page is displayed
		And Edge Types link under Site Administration Menu is clicked
		And Edge Types page is loaded
		When the Edge type Disable button is clicked
		Then Edge Types Disable Alert displayed
		And Close the Alert with No button

	@tc:SA_107 @clickthrough @siteAdmin1
	Scenario: SA33_Verify_Site_Admin_Logo_Management_page
		Given HDS Home page is displayed
		When Logo Management link under Site Administration Menu is clicked
		Then Logo Management page is loaded

	@tc:SA_108 @clickthrough @bvt @siteAdmin1
	Scenario: SA34_Verify_Site_Admin_Logo_Management_page_New_Logo
		#Given HDS Home page is displayed
		Given Logo Management link under Site Administration Menu is clicked
		When the New Logo button is clicked in the site-level Logo Management page
		Then the modal for creating new Logo is displayed in the Logo Management page
		And Close "NewLogoMngt" Modal

	@tc:SA_109 @clickthrough @bvt @siteAdmin1
	Scenario: SA35_Verify_Site_Admin_Logo_Management_page_Edit_logo
		#Given HDS Home page is displayed
		Given Logo Management link under Site Administration Menu is clicked and loaded
		When the Edit button is clicked in the site-level Logo Management page
		Then the modal for Edit Logo is displayed in the Logo Management page
		And Close "EditLogoMngt" Modal

	@tc:SA_110 @clickthrough @siteAdmin1
	Scenario: SA36_Verify_Site_Admin_Logo_Management_page_Edit_Assigned_Builders
		Given Logo Management link under Site Administration Menu is clicked and loaded
		When the Edit Builders button is clicked in the site-level Logo Management page
		Then the modal for Edit Assigned Builders is displayed in the Logo Management page
		And Close "EditBuilders" Modal

	@tc:SA_111 @clickthrough @siteAdmin1
	Scenario: SA_37_Verify_Site_Admin_Logo_Management_page_Edit_Assigned_Builders_Search
		#Given HDS Home page is displayed
		Given Logo Management link under Site Administration Menu is clicked and loaded
		And the Edit Builders button is clicked in the site-level Logo Management page
		And the modal for Edit Assigned Builders is displayed in the Logo Management page
		When searching for Taylor Morrison NC Raleigh Subscriber Name on the search Box
		Then only displayed the searched subscriber
		And Close "EditBuilders" Modal

	@tc:SA_113 @clickthrough @siteAdmin1
	Scenario: SA38_Verify_Site_Admin_Logo_Management_page_Delete_logo
		#Given HDS Home page is displayed
		Given Logo Management link under Site Administration Menu is clicked and loaded
		When the Delete button is clicked in the site-level Logo Management page
		Then logo Delete confimation Alert displayed
		And Close the Alert with No button

	@tc:SA_112 @clickthrough @bvt @siteAdmin1
	Scenario: SA39_Verify_Site_Admin_Option_Filter_Rules_page_Loading
		Given HDS Home page is displayed
		When Option Filter Rules link under Site Administration Menu is clicked
		Then Option Filter Rules page is loaded


@test
Feature: HDS Administration Menu

	Feature Description "This Feature validates the critical functionalities in HDS Administration Menu"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

## ## All test passed Tanvir

	# ##ADMINISTRATION MENU======================================================
	@tc:200 @clickthrough @admin
	Scenario: AM01_Verify_Admin_Subscriber_Settings_page
		# Given HDS Home page is displayed
		Given  Subscriber Settings page link under Administration Menu is clicked
		Then  Subscriber Settings page is loaded

	@tc:201 @clickthrough @bvt @admin
	# #Subscriber Settings - Company setup - Flooring DD (max IM wast factore)
	# #Subscriber Settings - Company setup - CW DD (max IM wast factore)
	Scenario Outline: AM02_Verify_Admin_Subscriber_Settings_page_MaxIM waste factor drop down bttn

		# Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the Global Settings Tab is clicked
		When drop down install for <Service_Offering> clicked
		#Then drop down for showing max install Method waste factor is displayed
		Examples:
			| Service_Offering |
			| Flooring         |
			| Counter & Wall   |

	#Subscriber Settings - Company setup
	#Subscriber Settings - Repot setup -
	#Subscriber Settings - Email setup -
	#Subscriber Settings - Available Patterns-
	@tc:AM_202 @clickthrough @admin
	Scenario Outline: AM03_Verify_Admin_Subscriber_Settings_ERP_Edit_New_Modal
		#Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the ERP Settings Tab is clicked
		When ERP New button clicked
		Then ERP Available branches model popped up ErpImportMessageDialogOpen
		Then ERP Modal is closed

	@tc:AM_203 @clickthrough @bvt @admin
	Scenario Outline: AM04_Verify_Admin_Subscriber_Settings_ERP_Edit_New_Modal_Search
		#Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the ERP Settings Tab is clicked
		When ERP New button clicked, ERP Modal box displayed
		When the Modal search clicked and results are shown in the modal
		Then ERP Modal is closed

	@tc:204 @clickthrough @bvt @admin
	Scenario Outline: AM05_Verify_Admin_Subscriber_Settings_page_tabs
		#Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		When the <SubscriberSettingsPageTab> tab is clicked in the Subscriber Settings page
		Then the panel for <SubscriberSettingsPageTab> tab is displayed in the Subscriber Settings page

		Examples:
			| SubscriberSettingsPageTab |
			| Company Setup             |
			| Global Settings           |
			| Report Setup              |
			| Features                  |
			| ERP                       |
	@tc:205 @clickthrough @admin
	Scenario Outline: AM05_Verify_Admin_Subscriber_Settings_page_tabs
		# Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		When the Global Settings Tab is clicked

	@tc:206 @clickthrough  @admin
	Scenario: AM06_Verify_Pattern_Availability_page
		# Given HDS Home page is displayed
		Given  Pattern Availability page link under Administration Menu is clicked
		Then  Pattern Availability page is loaded

	## issue :  (Page.captureScreenshot): Unable to capture screenshot at last step
	@tc:AM_210 @clickthrough @admin
	Scenario: AM07_Verify_Pattern_Availability_page
		## Given HDS Home page is displayed
		Given Pattern Availability page link under Administration Menu is clicked
		Then Pattern Availability page is loaded
		Then Expand All button is clicked pattren images appear for every block
		Then Collapse All button is clicked pattren images disappear for every block

	# All below pass -------------------
	@tc:207 @clickthrough @admin
	Scenario: AM08_Verify_Admin_Flooring_Groups_listpage
		# Given HDS Home page is displayed
		Given  Flooring Groups page link under Administration Menu is clicked
		Then  Flooring Groups page is loaded

	#Flooring Groups - New
	@tc:208 @clickthrough @bvt @admin
	Scenario: AM09_Verify_Admin_Flooring_Groups_New_Bttn
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		When the New button is clicked in the in the Flooring Groups list page under Administration Menu
		Then the Flooring Groups editor page is loaded

	#Flooring Groups - Open
	@tc:209 @clickthrough @admin
	Scenario: AM10_Verify_Admin_Flooring_Groups_pg_Open
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		When the Open button is clicked for a randomly selected group in the flooring group list page
		Then the Flooring Groups editor page is loaded

	@tc:2010 @clickthrough @bvt @admin
	#Flooring Groups - Open - View History
	Scenario: AM11_Verify_Admin_Flooring_Groups_Open_View_history
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		And the Open button is clicked for a randomly selected group in the flooring group list page
		When the 'view' button is clicked in the Flooring Group Editor page under Administration menu
		Then the view history page for the flooring group is loaded

	@tc:2011 @clickthrough  @admin
	Scenario: AM12_Verify_Diagram_Colors_page
		# Given HDS Home page is displayed
		Given  Diagram Colors page link under Administration Menu is clicked
		Then  Diagram Colors page is loaded

	@tc:2012 @clickthrough @admin
	Scenario: AM13_Verify_Admin_About_page
		# Given HDS Home page is displayed
		Given  About page link under Administration Menu is clicked
		Then  About page is loaded

	@tc:2013 @clickthrough @bvt @admin
	Scenario Outline: AM14_Verify_Admin_Design_Extras
		# Given HDS Home page is displayed
		Given  Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		Then  Design Extras page is loaded
		Examples:
			| ServiceOffering |
			| Flooring        |
			| Counter & Wall  |

	@tc:2014 @clickthrough @bvt @admin
	#Design Extras - Open
	# 66
	Scenario Outline: AM15_Verify_Admin_Design_Extras_Open
		# Given HDS Home page is displayed
		Given  Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When the Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page
		Then the design extra editor panel is displayed in the subscriber design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	#Design Extras - New
	#68
	@tc:2015 @clickthrough  @admin
	Scenario Outline: AM16_Verify_Admin_Design_Extras_New
		# Given HDS Home page is displayed
		Given  Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When the New button is clicked in the subscriber Design Extra list page
		Then the design extra editor panel is displayed in the subscriber design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |


	#Design Extras - Open - Product Search
	#67
	# @tc:2095 @clickthrough @bvt @q1
	# Scenario Outline: AM17_Verify_Admin_Design_Extras_Open_ProdSearch_Modal
	# 	Given HDS Home page is displayed
	# 		And  Design Extras page link under Administration Menu is clicked for Counter and Wall service offering
	# 		And the Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page
	# 	# When the product search button is clicked in the design Extra page
	# 	# Then the Design Extra Item Selector Modal is displayed in the subscriber design extra page

	#Design Extras - Open - Cancel
	#69
	@tc:2016 @clickthrough @bvt @admin
	Scenario: AM18_Verify_Admin_Design_Extras_Open_Cancel_bttn
		# Given HDS Home page is displayed
		Given  Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		And the Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page
		When the Cancel button is clicked in the design Extra page
		Then the design extra editor panel is no longer displayed in the subscriber design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |

	@tc:2017 @clickthrough @admin
	Scenario: AM19_Verify_Admin_Tagging_Install_Methods_page
		# Given HDS Home page is displayed
		Given  Tagging Install Methods page link under Administration Menu is clicked
		Then  Tagging Install Methods page is loaded

	@tc:2018 @clickthrough @admin
	Scenario: AM20_Verify_Admin_Audit_Report_page
		# Given HDS Home page is displayed
		Given  Audit Report page link under Administration Menu is clicked
		Then  Admin Audit Report page is loaded

	@tc:2019 @clickthrough @bvt @admin
	Scenario Outline: AM21_Verify_Admin_Subscriber_Settings_page_tabs
		# Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the <SubscriberSettingsPageTab> tab is clicked in the Subscriber Settings page
		And the panel for <SubscriberSettingsPageTab> tab is displayed in the Subscriber Settings page
		Examples:
			| SubscriberSettingsPageTab |
			| Global Settings           |

## ALL PASSED Tanvir 011 ---------------------


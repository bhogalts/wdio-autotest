Feature: HDS Administration Menu Test-Suite_I

	Feature Description "This Feature validates the critical functionalities in HDS Administration Menu"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:200 @clickthrough @admin @wip1
	Scenario: AM01_Verify_Admin_Subscriber_Settings_page
		Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		Then Subscriber Settings page is loaded

	@tc:201 @clickthrough @admin @wip1
	# #Subscriber Settings - Company setup - Flooring DD (max IM wast factore)
	# #Subscriber Settings - Company setup - CW DD (max IM wast factore)
	Scenario Outline: AM02_Verify_Admin_Subscriber_Settings_page_MaxIM_waste_factor_dropdown_button
		# Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the Global Settings Tab is clicked for <Service_Offering>
		When drop down install for <Service_Offering> clicked
		Then drop down for showing max install Method waste factor is displayed for <Service_Offering>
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
	Scenario Outline: AM05_Verify_Admin_Subscriber_Settings_For_Available_Tabs(5)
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

	# ### duplicate of AM_05 and AM21
	# @tc:205 @clickthrough @admin
	# Scenario Outline: AM05_Verify_Admin_Subscriber_Settings_page_tabs
	# 	# Given HDS Home page is displayed
	# 	Given Subscriber Settings page link under Administration Menu is clicked
	# 	When the Global Settings Tab is clicked

	###test is includded in next scenario
	# @tc:206 @clickthrough @admin
	# Scenario: AM06_Verify_Pattern_Availability_page
	# 	# Given HDS Home page is displayed
	# 	Given Pattern Availability page link under Administration Menu is clicked
	# 	Then Pattern Availability page is loaded


	@tc:207 @clickthrough @admin
	Scenario: AM08_Verify_Admin_Flooring_Groups_List_Page
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		Then Flooring Groups page is loaded

	#Flooring Groups - New
	@tc:208 @clickthrough @bvt @admin
	Scenario: AM09_Verify_Admin_Flooring_Groups_New_Button
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		When the New button is clicked in the in the Flooring Groups list page under Administration Menu
		Then the Flooring Groups editor page is loaded

	#Flooring Groups - Open
	@tc:209 @clickthrough @admin
	Scenario: AM10_Verify_Admin_Flooring_Groups_Page_Open
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		When Open button is clicked for a randomly selected group in the flooring group list page
		Then the Flooring Groups editor page is loaded

	@tc:2010 @clickthrough @bvt @admin
	#Flooring Groups - Open - View History
	Scenario: AM11_Verify_Admin_Flooring_Groups_Open_View_History
		# Given HDS Home page is displayed
		Given Flooring Groups page link under Administration Menu is clicked
		When Open button is clicked for a randomly selected group in the flooring group list page
		When the 'view' button is clicked in the Flooring Group Editor page under Administration menu
		Then the view history page for the flooring group is loaded

	@tc:2011 @clickthrough @admin
	Scenario: AM12_Verify_Diagram_Colors_Page
		# Given HDS Home page is displayed
		Given Diagram Colors page link under Administration Menu is clicked
		Then Diagram Colors page is loaded

	@tc:2012 @clickthrough @admin
	Scenario: AM13_Verify_Admin_About_Page
		# Given HDS Home page is displayed
		Given About page link under Administration Menu is clicked
		Then About page is loaded

@tc:2021 @clickthrough @admin
	Scenario: AM22_Verify_Admin_Tagging_Install_Methods_page
		# Given HDS Home page is displayed
		Given Tagging Install Methods page link under Administration Menu is clicked
		Then Tagging Install Methods page is loaded

	@tc:2022 @clickthrough @admin
	Scenario: AM23_Verify_Admin_Audit_Report_page
		# Given HDS Home page is displayed
		Given Audit Report page link under Administration Menu is clicked
		Then Admin Audit Report page is loaded

	@tc:2023 @clickthrough @bvt @admin
	Scenario Outline: AM24_Verify_Admin_Subscriber_Settings_page_GlobalSettings_Tab
		# Given HDS Home page is displayed
		Given Subscriber Settings page link under Administration Menu is clicked
		And the <SubscriberSettingsPageTab> tab is clicked in the Subscriber Settings page
		And the panel for <SubscriberSettingsPageTab> tab is displayed in the Subscriber Settings page
		Examples:
			| SubscriberSettingsPageTab |
			| Global Settings           |

	## issue :  (Page.captureScreenshot): Unable to capture screenshot at last step
	@tc:AM_210 @clickthrough @admin
	Scenario: AM25_Verify_Pattern_Availability_page
		## Given HDS Home page is displayed
		Given Pattern Availability page link under Administration Menu is clicked
		Then Pattern Availability page is loaded
		Then Expand All button is clicked pattren images appear for every block
		Then Collapse All button is clicked pattren images disappear for every block

	# @tc:2013 @clickthrough @admin
	# Scenario Outline: AM14_Verify_Admin_Design_Extras_Pages_Links_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	Then <ServiceOffering> Design Extras page is loaded
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Flooring        |
	# 		| Counter & Wall  |

	# @tc:2014 @clickthrough @bvt @admin
	# #Design Extras - Open
	# # 66
	# Scenario Outline: AM15_Verify_Admin_Design_Extras_Open_button_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
	# 	Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# #Design Extras - New
	# #68
	# @tc:2015 @clickthrough @admin
	# Scenario Outline: AM16_Verify_Admin_Design_Extras_New_Button_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When the New button is clicked in the subscriber Design Extra list page
	# 	Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |
			
	# @tc:2016 @clickthrough @admin
	# Scenario Outline: AM17_Verify_Admin_Design_Extras_Delete_Button_with_Cancel_Alert_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When the Delete button is clicked for <ServiceOffering> Design Extra from the list
	# 	Then the alert appears and Cancel alert in <ServiceOffering>
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# @tc:2017 @clickthrough @bvt @admin
	# Scenario Outline: AM18_Verify_Admin_Create_New_Design_Extras_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When the New button is clicked in the subscriber Design Extra list page
	# 	Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
	# 	When editor page for <ServiceOffering> Design Extra are Saved with given attributes
	# 		| DesignExtraName      | unitMeasure | materialCost | laborCost | taxCost | marginPercent | allowanceImpact | NSISellPrice | actualMaterialCost | actualTaxCost | actualLaborCost |
	# 		| autoTest CW_DE       | SF          | 10           | 8         | 5       | 12            | 4               | 7            | 0                  | 0             | 0               |
	# 		| autoTest Flooring_DE | SF          | 15           | 12        | 8       | 15            | 8               | 7            | 15                 | 8             | 12              |
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# @tc:2016 @clickthrough @admin
	# Scenario Outline: AM19_Verify_Admin_Design_Extras_Delete_Button_with_Accept_Alert_for_Flooring_and_CW(2)
	# 	# Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When the Delete button is clicked for <ServiceOffering> Design Extra from the list
	# 	Then the alert appears and Accept alert
	# 	Then the Deleted DE not displayed in the <ServiceOffering> list
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# # #Design Extras - Open - Product Search
	# # #67
	# # @tc:2018 @clickthrough @bvt @admin
	# # Scenario Outline: AM19_Verify_Admin_Design_Extras_Open_ProdSearch_Modal
	# # 	Given HDS Home page is displayed
	# # 	And  Design Extras page link under Administration Menu is clicked for Counter and Wall service offering
	# # 	When Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page
	# #  When the product search button is clicked in the design Extra page
	# #  	# Then the Design Extra Item Selector Modal is displayed in the subscriber design extra page

	# #Design Extras - Open - Cancel
	# #69
	# @tc:2019 @clickthrough @bvt @admin
	# Scenario: AM20_Verify_Admin_Design_Extras_Cancel_Button_for_Flooring_and_CW(2)
	# 	#Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
	# 	When the Cancel button is clicked in the <ServiceOffering> design Extra page
	# 	Then the design extra editor panel is no longer displayed in the subscriber design extra page
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# #Design Extras - Open - Product Search
	# #67
	# @tc:2020 @clickthrough @bvt @admin
	# Scenario Outline: AM21_Verify_Admin_Design_Extras_Open_Spaces_Tree_for_Flooring_and_CW(2)
	# 	#Given HDS Home page is displayed
	# 	Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
	# 	When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
	# 	When Space tree for the subscriber is clicked to expand to next level in <ServiceOffering> Design Extras list page
	# 	Then Space tree for next level is clicked to expand in <ServiceOffering> Design Extras list page
	# 	Examples:
	# 		| ServiceOffering |
	# 		| Counter & Wall  |
	# 		| Flooring        |

	# # @tc:2021 @clickthrough @admin
	# # Scenario: AM22_Verify_Admin_Tagging_Install_Methods_page
	# # 	# Given HDS Home page is displayed
	# # 	Given Tagging Install Methods page link under Administration Menu is clicked
	# # 	Then Tagging Install Methods page is loaded

	# # @tc:2022 @clickthrough @admin
	# # Scenario: AM23_Verify_Admin_Audit_Report_page
	# # 	# Given HDS Home page is displayed
	# # 	Given Audit Report page link under Administration Menu is clicked
	# # 	Then Admin Audit Report page is loaded

	# # @tc:2023 @clickthrough @bvt @admin
	# # Scenario Outline: AM24_Verify_Admin_Subscriber_Settings_page_GlobalSettings_Tab
	# # 	# Given HDS Home page is displayed
	# # 	Given Subscriber Settings page link under Administration Menu is clicked
	# # 	And the <SubscriberSettingsPageTab> tab is clicked in the Subscriber Settings page
	# # 	And the panel for <SubscriberSettingsPageTab> tab is displayed in the Subscriber Settings page
	# # 	Examples:
	# # 		| SubscriberSettingsPageTab |
	# # 		| Global Settings           |

	# # ## issue :  (Page.captureScreenshot): Unable to capture screenshot at last step
	# # @tc:AM_210 @clickthrough @admin
	# # Scenario: AM25_Verify_Pattern_Availability_page
	# # 	## Given HDS Home page is displayed
	# # 	Given Pattern Availability page link under Administration Menu is clicked
	# # 	Then Pattern Availability page is loaded
	# # 	Then Expand All button is clicked pattren images appear for every block
	# # 	Then Collapse All button is clicked pattren images disappear for every block



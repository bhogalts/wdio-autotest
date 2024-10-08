Feature: HDS Administration Menu Test-Suite_II

	Feature Description "This Feature validates the critical functionalities in HDS Administration Menu"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:2013 @clickthrough @admin @wip
	Scenario Outline: AM14_Verify_Admin_Design_Extras_Pages_Links_for_Flooring_and_CW(2)
		Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		Then <ServiceOffering> Design Extras page is loaded
		Examples:
			| ServiceOffering |
			| Flooring        |
			| Counter & Wall  |

	@tc:2014 @clickthrough @bvt @admin
	#Design Extras - Open
	# 66
	Scenario Outline: AM15_Verify_Admin_Design_Extras_Open_button_for_Flooring_and_CW(2)
		Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
		Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	#Design Extras - New
	#68
	@tc:2015 @clickthrough @admin
	Scenario Outline: AM16_Verify_Admin_Design_Extras_New_Button_for_Flooring_and_CW(2)
		Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When the New button is clicked in the subscriber Design Extra list page for <ServiceOffering>
		Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	@tc:2016 @clickthrough @admin
	Scenario Outline: AM17_Verify_Admin_Design_Extras_Delete_Button_with_Cancel_Alert_for_Flooring_and_CW(2)
		# Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When the Delete button is clicked for <ServiceOffering> Design Extra from the list
		Then the alert appears and Cancel alert in <ServiceOffering>
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	@tc:2017 @clickthrough @bvt @admin @wip1
	Scenario Outline: AM18_Verify_Admin_Create_New_Design_Extras_for_Flooring_and_CW(2)
		# Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering>
		When the New button is clicked in the subscriber Design Extra list page for <ServiceOffering>
		Then the design extra editor panel is displayed in the <ServiceOffering> design extra page
		When editor page for <ServiceOffering> Design Extra are Saved with given attributes
			| DesignExtraName      | unitMeasure | materialCost | laborCost | taxCost | marginPercent | allowanceImpact | NSISellPrice | actualMaterialCost | actualTaxCost | actualLaborCost |
			| autoTest CW_DE       | SF          | 10           | 8         | 5       | 12            | 4               | 7            | 0                  | 0             | 0               |
			| autoTest Flooring_DE | SF          | 15           | 12        | 8       | 15            | 8               | 7            | 15                 | 8             | 12              |
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	@tc:2016 @clickthrough @admin @wip
	Scenario Outline: AM19_Verify_Admin_Design_Extras_Delete_Button_with_Accept_Alert_for_Flooring_and_CW(2)
		# Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When the Delete button is clicked for <ServiceOffering> Design Extra from the list
		Then the alert appears and Accept the alert for <ServiceOffering>
		Then the deleted Design Extra is not displayed in the <ServiceOffering> list
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	# #Design Extras - Open - Product Search
	# #67
	# @tc:2018 @clickthrough @bvt @admin
	# Scenario Outline: AM19_Verify_Admin_Design_Extras_Open_ProdSearch_Modal
	# 	Given HDS Home page is displayed
	# 	And  Design Extras page link under Administration Menu is clicked for Counter and Wall service offering
	# 	When Open button is clicked for a randomly selected design Extra in the subscriber Design Extra list page
	#  When the product search button is clicked in the design Extra page
	#  	# Then the Design Extra Item Selector Modal is displayed in the subscriber design extra page

	#Design Extras - Open - Cancel
	#69
	@tc:2019 @clickthrough @bvt @admin
	Scenario: AM20_Verify_Admin_Design_Extras_Cancel_Button_for_Flooring_and_CW(2)
		#Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
		When the Cancel button is clicked in the <ServiceOffering> design Extra page
		Then the design extra editor panel is no longer displayed in the subscriber design extra page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |

	#Design Extras - Open - Product Search
	#67
	@tc:2020 @clickthrough @bvt @admin
	Scenario Outline: AM21_Verify_Admin_Design_Extras_Open_Spaces_Tree_for_Flooring_and_CW(2)
		#Given HDS Home page is displayed
		Given Design Extras page link under Administration Menu is clicked for <ServiceOffering> service offering
		When Open button is clicked for a randomly selected design Extra in <ServiceOffering> Design Extras list page
		When Space tree for the subscriber is clicked to expand to next level in <ServiceOffering> Design Extras list page
		Then Space tree for next level is clicked to expand in <ServiceOffering> Design Extras list page
		Examples:
			| ServiceOffering |
			| Counter & Wall  |
			| Flooring        |



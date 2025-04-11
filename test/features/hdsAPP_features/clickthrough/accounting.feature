@test
Feature: HDS Accounting Test-Suite

	Feature Description "This feature validates the Business Functionality of the HDS Accounting"

	### All tests pass
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:101 @clickthrough @accounting
	Scenario: Ac_01_Verify_Accounting_Complete_Quote_Buyers_page
		# Given HDS Home page is displayed
		When Complete Quote/Buyers page link under Accounting Menu is clicked
		Then Complete Quote/Buyers page is loaded

	# @tc:102 @clickthrough @bvt @accounting
	# Scenario: Ac_02_Verify_Accounting_Complete_Quote_Buyers_page
	# 	Given HDS Home page is displayed
	# 	And Complete Quote or Buyers page link under Accounting Menu is clicked
	# 	And Complete Quote or Buyers page is loaded
	# 	When the Go button is clicked in the complete quote buyer page
	# 	Then Complete Quotes list for the Quotes displayed

	
	@tc:103 @clickthrough @accounting
	Scenario: Ac_04_Verify_Accounting_Set_Cut_Off_Dates_page
		#Given HDS Home page is displayed
		When Set Cut Off Dates page link under Accounting Menu is clicked
		Then Set Cut Off Dates page is loaded

	@tc:104 @clickthrough  @accounting
	#Commission Forms  16
	Scenario: Ac_05_Verify_Accounting_CommissionForms_list page
		# Given HDS Home page is displayed
		When Commission Forms page link under Accounting Menu is clicked
		Then the Commission Forms list page under Accounting menu is loaded

	@tc:105 @clickthrough @bvt @accounting
	#Commission Forms - Open 18
	Scenario: Ac_06_Verify_Accounting_CommissionForms_Open_(editor)
		# Given HDS Home page is displayedd
		When Commission Forms page link under Accounting Menu is clicked
		When the Open button for the first Commission form listed in the commission forms list page is clicked
		# Then the Commission Form detail page under Accounting menu is loaded

	@tc:106 @clickthrough @bvt @accounting @wip1
	Scenario: Ac_03_Verify_Accounting_Complete_Quotes/Buyers_Page_View_Quote
		# Given HDS Home page is displayed
		Given Complete Quote/Buyers page link under Accounting Menu is clicked
		And Complete Quote/Buyers page is loaded
		When the Go button is clicked in the complete quote buyer page
		Then Complete Quotes list for the Quotes displayed
		Then click first View button in Complete Quotes list for westford 3s community


# ##ACCOUNTING======================================================
@test
Feature: BVT Click Through Functionality of HDS application

	Feature Description "This feature validate the Business Critical Functionality of the HDS Application"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:100 @clickthrough @bvt @accounting @tan1
	Scenario: Verify_Accounting_Complete_Qoute_Buyers_page
		# Given HDS Home page is displayed
		When  Complete Quote or Buyers page link under Accounting Menu is clicked
		Then  Complete Quote or Buyers page is loaded

	# @tc:101 @clickthrough @bvt @accounting
	# Scenario: Verify_Accounting_Complete_Qoute_Buyers_page
	# 	Given HDS Home page is displayed
	# 	And  Complete Quote or Buyers page link under Accounting Menu is clicked
	# 	And  Complete Quote or Buyers page is loaded
	# 	When the Go button is clicked in the complete quote buyer page
	# 	Then a complete quote for the buyers displayed

	@tc:101 @clickthrough @bvt @accounting @tan1
	Scenario: Verify_Accounting_Complete_Qoute_Buyers_page_view_glades
		# Given HDS Home page is displayed
		Given  Complete Quote or Buyers page link under Accounting Menu is clicked
		And  Complete Quote or Buyers page is loaded
		When the Go button is clicked in the complete quote buyer page
		Then a complete quote for the buyers displayed
		Then click first View button in glades list

	@tc:102 @clickthrough @bvt @accounting @tan1
	Scenario: Verify_Accounting_Set_Cut_Off_Dates_page
		# Given HDS Home page is displayed
		When  Set Cut Off Dates page link under Accounting Menu is clicked
		Then  Set Cut Off Dates page is loaded

	@tc:103 @clickthrough @bvt @accounting
	#Commission Forms  16
	Scenario: Verify_Accounting_CommissionForms_list page
		# Given HDS Home page is displayed
		When  Commission Forms page link under Accounting Menu is clicked
		Then  the Commission Forms list page under Accounting menu is loaded

	@tc:104 @clickthrough @bvt @accounting
	#Commission Forms - Open 18
	Scenario: Verify_Accounting_CommissionForms_Open (editor)
		# Given HDS Home page is displayed
		And  Commission Forms page link under Accounting Menu is clicked
		When the Open button for the first Commission form  listed in the commission forms list page is clicked
		Then  the Commission Form detail page under Accounting menu is loaded

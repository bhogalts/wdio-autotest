@test
Feature: HDS Site Administration_III Test-Suite

	Feature Description "This Feature validates the critical functionalities in HDS Site Administration Menu"
	# ## ALL tests passed
	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@tc:SA_2083 @clickthrough @siteAdmin
	Scenario: SA_I_07_Verify_Site_Admin_Assign_TakeOff_Missing_Quantities_Report_Generated
		#Given HDS Home page is displayed
		Given the Missing Quantities Report link in the Site Admin menu is clicked
		When the Report Viewer page loaded
		Then the Report Viewer is successfully generated
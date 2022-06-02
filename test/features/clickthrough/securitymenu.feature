# ##SECURITY MENU======================================================
@test
Feature: BVT Click Through Functionality of HDS application
 
    Feature Description "This feature validate the Business Critical Functionality of the HDS Application"
 
    Background: Pre Login as HDS Admin
        Given I am logged in to HDS as a Admin
 
 
    @tc:SM_2052 @clickthrough @bvt @security
    Scenario: Verify HDS Home Page
        Then HDS Home page is displayed
 
 
    @tc:SM_2053 @clickthrough @bvt @security
    Scenario: Verify_Security_Manage_Users_page
        Given HDS Home page is displayed
        When Manage User link under Security Menu is clicked
        Then Manage Users page is loaded
 
 
    # # Manage Users - New
    @tc:SM_2054 @clickthrough @bvt @security
    Scenario: Verify_Security_User_Editor_Page_for_New_User
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the New button is clicked in the Manage Users list page
        Then  the User editor page is loaded
 
    @tc:SM_2062 @clickthrough @bvt @security
    Scenario: Verify_Security_User_Editor_Page_for_New_User_Link_to_ERP_Designer_Search_Modal
        #Given HDS Home page is displayed
        When  Manage User link under Security Menu is clicked
        When the New button is clicked in the Manage Users list page
        Then  the User editor page is loaded
        Then Click Link to ERP button - ERP Designer Search Modal opens
        Then Click on the search icon ERP designer result populated
        Then Modal is closed by clicking Close link 
 
    @tc:SM_2055 @clickthrough @bvt @test @security
    Scenario: Verify_Security_Users_New_ERP_Linked_button_and_Modal_Closed
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the New ERP Linked button is clicked in the Manage Users list page
        Then The ERP Designer Search modal is displayed and Closed
 
    @tc:SM_2060 @clickthrough @bvt @test @security
    Scenario: Verify_Security_Users_New_ERP_Linked_button_and_Modal_skipped
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the New ERP Linked button is clicked in the Manage Users list page
        Then The ERP Designer Search modal is displayed and Skipped
        Then  the User editor page is loaded
 
    # # Manage Users - Open
 
    @tc:SM_2056 @clickthrough @bvt @security
    Scenario: Verify_Security_User_Editor_Page_for_existing_User
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the Open button is clicked for the first user listed in the Manage users list page
        Then  the User editor page is loaded
 
    @tc:SM_2057 @clickthrough @bvt @test @security @i
    Scenario: Verify_Security_Users_New_ERP_Linked_bttn
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the New ERP Linked button is clicked in the Manage Users list page
        #When The ERP Designer Search modal is displayed and search button is clicked
        Then lists of Erp Designer found with search critera
 
    @tc:SM_2058 @clickthrough @bvt @test @security @i
    Scenario: Verify_Security_Users_New_ERP_Linked_bttn
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When the Next Page button is clicked in the Manage Users list page
        Then lists of Erp Designer for Next Page displayed
 
    @tc:SM_2059 @clickthrough @bvt @security1
    Scenario: Verify_Security_User_Editor_Page_for_existing_User
        Given HDS Home page is displayed
        And Manage User link under Security Menu is clicked
        And the Open button is clicked for the first user listed in the Manage users list page
        When the User editor page is loaded
        Then the back button clicked
        
 @tc:SM_2061 @clickthrough @bvt @test @security
    Scenario: Verify_Security_Users_click_Next_Page_and_Prev_Page_Buttons
        Given HDS Home page is displayed
        And  Manage User link under Security Menu is clicked
        When Next Page button is clicked the page count increases
        Then Prev Page button is clicked the page count descreases
        
        
 


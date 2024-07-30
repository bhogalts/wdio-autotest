@test
Feature: HDS Site Administration Menu_II Test-Suite

    Feature Description "This Feature validates the critical functionalities in HDS Site Administration"
    # ## ALL tests passed -
    Background: Pre Login as HDS Admin
        Given I am logged in to HDS as a Admin

    @tc:2079 @clickthrough @siteAdmin1
    Scenario: SA_II_01_Verify_Admin_Category_service_Offering_listPage
        Given HDS Home page is displayed
        When Category Service Offering page link under Administration Menu is clicked
        Then Category Service Offering page is loaded

    #Category service Offerings - New
    #50
    @tc:2080 @clickthrough @siteAdmin1
    Scenario: SA_II_02_Verify_Admin_Category_service_Offering_New_button
        # Given HDS Home page is displayed
        And Category Service Offering page link under Administration Menu is clicked
        When the New button is clicked in the Category Service Offering list page
        Then the Category Service Offering editor page is loaded

    #Category service Offerings  - Edit
    #51
    @tc:SA_2081 @clickthrough @bvt @siteAdmin1
    Scenario: SA_II_03_Verify_Admin_Category_service_Offering_Open
        # Given HDS Home page is displayed
        And Category Service Offering page link under Administration Menu is clicked
        When the Open button is clicked for a randomly selected Category in the Category Service Offering list page
        Then the Category Service Offering editor page is loaded


    @tc:SA_2082 @clickthrough @security1 @siteAdmin1
    Scenario: SA_II_04_Verify_Admin_Category_Service_Offering_Next_Prev_Pages
        # Given HDS Home page is displayed
        And Category Service Offering page link under Administration Menu is clicked
        When Category Service Offering Next Page button is clicked the page count increases
        Then Category Service Offering Prev Page button is clicked the page count decreases


    @tc:101 @clickthrough @siteAdmin
    Scenario: SA_II_05_Verify_Site_Admin_Edge_Types_page
        #Given HDS Home page is displayed
        When Edge Types link under Site Administration Menu is clicked
        Then Edge Types page is loaded

    @tc:SA_102 @clickthrough @siteAdmin
    Scenario: SA_II_06_Verify_Site_Admin_Edge_Types_page_New_Edge_Type_Modal
        #Given HDS Home page is displayed
        And Edge Types link under Site Administration Menu is clicked
        And Edge Types page is loaded
        When the New Edge type button is clicked
        Then New Edge Type Modal displayed
        And Close "NewEdgeType" Modal

    @tc:SA_103 @clickthrough @bvt @siteAdmin
    Scenario: SA_II_07_Verify_Site_Admin_Edge_Types_page_close_Edit_Modal
        Given HDS Home page is displayed
        And Edge Types link under Site Administration Menu is clicked
        And Edge Types page is loaded
        When the Edge type Edit button is clicked
        Then Edge Types Edit Modal displayed
        And Close "EditEdgeType" Modal

    @tc:SA_104 @clickthrough @bvt @siteAdmin
    Scenario: SA_II_08_Verify_Site_Admin_Edge_Types_page_Close_Subscribers_Modal
        #Given HDS Home page is displayed
        And Edge Types link under Site Administration Menu is clicked
        And Edge Types page is loaded
        When the Edge type Subscribers button is clicked
        Then Edge Type Subscribers Modal displayed
        And Close "SubsEdgeType" Modal

    @tc:SA_105 @clickthrough @siteAdmin
    Scenario: SA_II_09_Verify_Site_Admin_Edge_Types_page
        #Given HDS Home page is displayed
        And Edge Types link under Site Administration Menu is clicked
        And the Edge type Subscribers button is clicked
        When searching for Subscriber Name on Subscribers Search Box
        Then Edit Subscribers List modal should only filter the Subscriber Name
        And Close "SubsEdgeType" Modal

    @tc:SA_106 @clickthrough @siteAdmin
    Scenario: SA_II_10_Verify_Site_Admin_Edge_Types_Disable_Edge
        Given HDS Home page is displayed
        And Edge Types link under Site Administration Menu is clicked
        And Edge Types page is loaded
        When the Edge type Disable button is clicked
        Then Edge Types Disable Alert displayed
        And Close the Alert with No button

    @tc:SA_107 @clickthrough @siteAdmin
    Scenario: SA_II_11_Verify_Site_Admin_Logo_Management_page
        Given HDS Home page is displayed
        When Logo Management link under Site Administration Menu is clicked
        Then Logo Management page is loaded

    @tc:SA_108 @clickthrough @bvt @siteAdmin
    Scenario: SA_II_12_Verify_Site_Admin_Logo_Management_page_New_Logo
        #Given HDS Home page is displayed
        Given Logo Management link under Site Administration Menu is clicked
        When the New Logo button is clicked in the site-level Logo Management page
        Then the modal for creating new Logo is displayed in the Logo Management page
        And Close "NewLogoMngt" Modal

    @tc:SA_109 @clickthrough @bvt @siteAdmin
    Scenario: SA_II_13_Verify_Site_Admin_Logo_Management_page_Edit_logo
        #Given HDS Home page is displayed
        Given Logo Management link under Site Administration Menu is clicked and loaded
        When the Edit button is clicked in the site-level Logo Management page
        Then the modal for Edit Logo is displayed in the Logo Management page
        And Close "EditLogoMngt" Modal

    @tc:SA_110 @clickthrough @siteAdmin
    Scenario: SA_II_14_Verify_Site_Admin_Logo_Management_page_Edit_Assigned_Builders
        Given Logo Management link under Site Administration Menu is clicked and loaded
        When the Edit Builders button is clicked in the site-level Logo Management page
        Then the modal for Edit Assigned Builders is displayed in the Logo Management page
        And Close "EditBuilders" Modal

    @tc:SA_111 @clickthrough @siteAdmin
    Scenario: SA_II_15_Verify_Site_Admin_Logo_Management_page_Edit_Assigned_Builders_Search
        #Given HDS Home page is displayed
        Given Logo Management link under Site Administration Menu is clicked and loaded
        And the Edit Builders button is clicked in the site-level Logo Management page
        And the modal for Edit Assigned Builders is displayed in the Logo Management page
        When searching for Taylor Morrison NC Raleigh Subscriber Name on the search Box
        Then only displayed the searched subscriber
        And Close "EditBuilders" Modal

    @tc:SA_113 @clickthrough @siteAdmin
    Scenario: SA_II_16_Verify_Site_Admin_Logo_Management_page_Delete_logo
        #Given HDS Home page is displayed
        Given Logo Management link under Site Administration Menu is clicked and loaded
        When the Delete button is clicked in the site-level Logo Management page
        Then logo Delete confimation Alert displayed
        And Close the Alert with No button

    @tc:SA_112 @clickthrough @bvt @siteAdmin
    Scenario: SA_II_17_Verify_Site_Admin_Option_Filter_Rules_page_Loading
        Given HDS Home page is displayed
        When Option Filter Rules link under Site Administration Menu is clicked
        Then Option Filter Rules page is loaded


# ## End to End Tests
@test
Feature: Flooring End-to-end Test

	Feature Description "End-to-end Community Set-up to Generating Flooring Quote"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	@E2E @tc:E2E01
	Scenario Outline: CREATE_NEW_COMMUNITY_Community_setup_page
		Given Open Community_Home_Page by clicking Communities link under Cummunity Management menu
		When New button clicked to create new community and community information page
		When a Builder HDS Name from the dropdown, <community_name>, <community_id> added to the respective input boxes
		Then verify 'Community Status' checkbox to 'Include in Open Communities' is Checked
		Then validate 'Use The Whole House Carpet Efficiency Mode' option selected at 'yes'
		When Service Offerings page is opened, set 'Counter & Wall' and 'Lifestyle' community services to 'Required'
		Then Save button is clicked and verify new community_name in sub-heading
		When Community lifestyle options: Add cuttoff info, display order '1' and select 'Appliances'
		#When Flooring Standard Products (tab) with the following attributes, <ProdCategory>,<NSIsellPrice>, <Sell_Price> are added as standards
		Examples:
			| community_name | community_id | builder_name   |
			| AutoTest       | TanCom99     | Tan_builders01 |




# #ADD STANDARD PRODUCTS – Community Management > Standard Setups > Add Product Button > Search Product Modal
# Flooring products (tab) with the following attributes are added as standards


# | ProdCategory | ProductName | NSIsellPrice | Sell_Price |

# | Carpet | BERKSHIRE | 6.01 | 6.12 |

# | Tile Square/Geometric | CANVAS 24"X24" | 2.01 | 2.12 |


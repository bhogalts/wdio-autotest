import { Then } from "@cucumber/cucumber";
import DesignerPage from '../pageObjects/designer.page.js'

Then(/^I should be displayed with a correct quote report$/, function () {
  
    DesignerPage.navigateToBuyersPage()
});
    
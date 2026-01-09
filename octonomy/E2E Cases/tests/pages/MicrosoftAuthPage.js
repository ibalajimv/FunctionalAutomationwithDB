class MicrosoftAuthPage {

emailInput() {
  return cy.xpath("//input[@type='email']");
}

passwordInput() {
  return cy.xpath("//input[@name='passwd']");
}

nextButton() {
  return cy.get("input[type='submit']");
}

yesButton() {
  return cy.xpath("//input[@value='Yes']");
}

}
module.exports = MicrosoftAuthPage;

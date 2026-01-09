class SignInPage {

signInWithMicrosoft() {
  return cy.xpath("//span[text()='Sign in with Microsoft']");
}
}
module.exports = SignInPage;

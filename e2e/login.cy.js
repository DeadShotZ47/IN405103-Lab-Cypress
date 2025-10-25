describe("UI Login Test", () => {
  const interceptedData = [];

  beforeEach(() => {
    cy.intercept("POST", "https://robot-lab.onrender.com/api/auth/login", (req) => {
      req.continue((res) => {
        interceptedData.push({
          url: req.url,
          method: req.method,
          requestBody: req.body,
          responseBody: res.body,
          statusCode: res.statusCode,
        });
      });
    }).as("loginApi");

    cy.visit("https://robot-lab-five.vercel.app/");
    cy.get(".logo").should("have.text", "Lobot Framework Lab");
  });

  it("Should login Success", () => {
    cy.get(".nav-btn-login").click();
    cy.get("#loginEmail").type("aaa@gmail.com");
    cy.get("#loginPassword").type("123456");
    cy.get("form > button").click({ force: true });

    cy.wait("@loginApi");
    cy.get(".message").should("contain.text", "Login successful! Welcome, AAA!");
    cy.screenshot("login-success");
  });

  it("Should login Fail", () => {
    cy.get(".nav-btn-login").click();
    cy.get("#loginEmail").type("wrong@gmail.com");
    cy.get("#loginPassword").type("wrongpass");
    cy.get("form > button").click({ force: true });

    cy.wait("@loginApi");
    cy.get(".message").should("contain.text", "Invalid email or password");
    cy.screenshot("login-fail");
  });

  after(() => {
    cy.writeFile("cypress/fixtures/intercepted_post_data.json", interceptedData, { log: true });
  });
});
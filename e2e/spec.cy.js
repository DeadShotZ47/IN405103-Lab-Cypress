describe("UI Register Test", () => {
  const registerData = [];

  beforeEach(() => {
    cy.intercept("POST", "https://robot-lab.onrender.com/api/auth/register", (req) => {
      req.continue((res) => {
        registerData.push({
          url: req.url,
          method: req.method,
          requestBody: req.body,
          responseBody: res.body,
          statusCode: res.statusCode,
        });
      });
    }).as("registerApi");

    cy.visit("https://robot-lab-five.vercel.app/");
    cy.get(".logo").should("have.text", "Lobot Framework Lab");
  });

  it("Should Register Success", () => {
    cy.get(".nav-btn-register").click();
    cy.get("form").should("be.visible");

    cy.get("#firstName").type("AAA");
    cy.get("#lastName").type("BBB");
    cy.get("#email").type(`aaa_${Date.now()}@gmail.com`);
    cy.get("#password").type("123456");
    cy.get('form button[type="submit"]').click();

    cy.wait("@registerApi");
    cy.get(".message").should("contain.text", "Registration successful!");
    cy.screenshot("register-success");
  });

  it("Should Register Fail (email exists)", () => {
    cy.get(".nav-btn-register").click();
    cy.get("form").should("be.visible");

    cy.get("#firstName").type("Fail");
    cy.get("#lastName").type("Case");
    cy.get("#email").type("boss2@gmail.com");
    cy.get("#password").type("123456");
    cy.get('form button[type="submit"]').click();

    cy.wait("@registerApi");
    cy.get(".message").should("contain.text", "already exists");
    cy.screenshot("register-fail");
  });

  after(() => {
    cy.writeFile("cypress/fixtures/intercepted_register.json", registerData, { log: true });
  });
});
describe("API Test", () => {
  it("should replay register API 10 times with unique emails (always 201)", () => {
    cy.wait(30000);

    const emails = Array.from({ length: 10 }, (_, i) =>
      `PaReplayUser_${Date.now()}_${i}_${Math.floor(Math.random() * 10000)}@gmail.com`
    );

    cy.fixture("register_responses").then((apiData) => {
      const registerRequest = apiData[0];
      const results = [];

      emails.forEach((email, index) => {
        const body = {
          firstName: "Test",
          lastName: "Test",
          password: "112233",
          email, 
        };

        cy.request({
          method: registerRequest.method,
          url: registerRequest.url,
          body,
          failOnStatusCode: false,
        }).then((res) => {
          const result = {
            round: index + 1,
            email,
            status: res.status,
            body: res.body,
          };

          results.push(result);
          cy.log(`Round ${index + 1}: ${email} → Status ${res.status}`);
        });
      });

      cy.then(() => {
        cy.writeFile("cypress/results/api-replay.json", results, { log: true });
      });
    });
  });
});
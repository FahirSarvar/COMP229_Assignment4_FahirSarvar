describe("My Portfolio E2E Test", () => {
  it("navigates across the main portfolio pages", () => {
    cy.visit("/");
    cy.contains("Hi, I'm Fahir Sarvar").should("be.visible");

    cy.contains("Learn more about me").click();
    cy.url().should("include", "/about");
    cy.contains("About Me").should("be.visible");

    cy.contains("Services").click();
    cy.url().should("include", "/services");
    cy.contains("Web Development").should("be.visible");

    cy.contains("Projects").click();
    cy.url().should("include", "/projects");
    cy.contains("Projects").should("be.visible");

    cy.contains("Education").click();
    cy.url().should("include", "/education");
    cy.contains("Education / Qualifications").should("be.visible");

    cy.screenshot("portfolio-navigation");
  });

  it("submits the Contact Me form", () => {
    cy.intercept("POST", "/api/contacts", {
      statusCode: 200,
      body: { _id: "1", message: "Saved" },
    }).as("sendMessage");

    cy.visit("/contact");
    cy.contains("label", "First Name").find("input").type("John");
    cy.contains("label", "Last Name").find("input").type("Doe");
    cy.contains("label", "Email Address").find("input").type("john@example.com");
    cy.contains("label", "Message").find("textarea").type("Hello from Cypress!");
    cy.contains("button", "Send Message").click();

    cy.wait("@sendMessage");
    cy.contains("Message sent and saved!").should("be.visible");
    cy.screenshot("contact-submitted");
  });
});

describe("Doctors page", () => {
  beforeEach(async () => {
    await browser.url(
      "https://ej2.syncfusion.com/showcase/angular/appointmentplanner/#/dashboard",
    );
  });

  it("Check page title", async () => {
    const title =
      "Appointment Planner - Syncfusion Angular Components Showcase App";
    await expect(browser).toHaveTitle(title);
  });

  it("Open modal window for adding new a doctor", async () => {
    // click on doctors item in the side menu
    await $('//span[text()="Doctors"]').click();
    // click on add new doctor btn
    await $('//button[text()="Add New Doctor"]').click();
    // check that a modal window displayed
    await expect($(".new-doctor-dialog")).toBeDisplayed();
  });

  it("Add a new doctor", async () => {
    //click on doctors item in the side menu
    await $('//span[text()="Doctors"]').click();
    //click on add new doctor btn
    await $('//button[text()="Add New Doctor"]').click();
    //wait for visibility of modal window
    await $(".new-doctor-dialog").waitForDisplayed();

    await $('[name="Name"]').setValue("John Doe");
    await $("#DoctorMobile").setValue("1234567891");
    await $('[name="Email"]').setValue("test@test.com");
    await $('[name="Education"]').setValue("Basic");
    await $('[name="Designation"]').setValue("Test");

    await $('//button[text()="Save"]').click();
    await expect($(".new-doctor-dialog")).not.toBeDisplayed();

    await expect($("#Specialist_8").$(".name")).toHaveText("Dr. John Doe");
    await expect($("#Specialist_8").$(".education")).toHaveText("Basic", {
      ignoreCase: true,
    });
  });
  it("Close a modal window for adding a new doctor", async () => {
    await $('//span[text()="Doctors"]').click();
    await $(".specialization-types button.e-control").click();
    await $(".new-doctor-dialog").waitForDisplayed();
    await $(".new-doctor-dialog .e-dlg-closeicon-btn").click();
    await expect($(".new-doctor-dialog")).not.toBeDisplayed();
  });
});

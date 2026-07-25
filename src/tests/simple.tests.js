import DashboardPage from "../po/pages/dashboard.page.js";
import DoctorsPage from "../po/pages/doctors.page.js";

const dashboardPage = new DashboardPage();
const doctorsPage = new DoctorsPage();

describe("Doctors page", () => {
  beforeEach(async () => {
    await dashboardPage.open();
  });

  it("Check page title", async () => {
    const title =
      "Appointment Planner - Syncfusion Angular Components Showcase App";
    await expect(browser).toHaveTitle(title);
  });

  it("Open modal window for adding new a doctor", async () => {
    await dashboardPage.sideMenu.item("doctors").click();
    await doctorsPage.doctorsListHeader.addNewDoctorBtn.click();
    await expect(doctorsPage.addDoctorModal.rootEl).toBeDisplayed();
  });

  it("Add a new doctor", async () => {
    await $('//span[text()="Doctors"]').click();
    await doctorsPage.doctorsListHeader.addNewDoctorBtn.click();
    await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();

    await $('[name="Name"]').setValue("John Doe");
    await $("#DoctorMobile").setValue("1234567891");
    await $('[name="Email"]').setValue("test@test.com");
    await $('[name="Education"]').setValue("Basic");
    await $('[name="Designation"]').setValue("Test");

    await $('//button[text()="Save"]').click();
    await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();

    await expect($("#Specialist_8").$(".name")).toHaveText("Dr. John Doe");
    await expect($("#Specialist_8").$(".education")).toHaveText("Basic", {
      ignoreCase: true,
    });
  });
  it("Close a modal window for adding a new doctor", async () => {
    await dashboardPage.sideMenu.item("doctors").click();
    await doctorsPage.doctorsListHeader.addNewDoctorBtn.click();
    await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();
    await $(".new-doctor-dialog .e-dlg-closeicon-btn").click();
    await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();
  });
});

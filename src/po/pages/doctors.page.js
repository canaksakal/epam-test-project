import BasePage from "./base.page";
import { DoctorsListHeader, AddDoctorModal, SpecialistCard } from "../components";

class DoctorsPage extends BasePage {
  constructor() {
    super("/showcase/angular/appointmentplanner/#/doctors");
    this.doctorsListHeader = new DoctorsListHeader();
    this.addDoctorModal = new AddDoctorModal();
  }

  specialistCard(id) {
    return new SpecialistCard(id);
  }

}

export default DoctorsPage;

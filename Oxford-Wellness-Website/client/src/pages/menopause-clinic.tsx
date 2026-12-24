import EditorialTreatment from "@/components/treatments/EditorialTreatment";
import { menopauseClinicData } from "@/data/treatments/menopause-clinic";
import botanical from "@/assets/journey-botanical.png";

export default function MenopauseClinic() {
  return (
    <EditorialTreatment
      data={menopauseClinicData}
      image={botanical}
      imageAlt="Watercolour botanical from the clinic’s illustrated journey"
    />
  );
}

import EditorialTreatment from "@/components/treatments/EditorialTreatment";
import { morpheus8Data } from "@/data/treatments/morpheus8";
import morpheusStudy from "@/assets/treatments/menu-morpheus8.jpg";

export default function Morpheus8Page() {
  return (
    <EditorialTreatment
      data={morpheus8Data}
      image={morpheusStudy}
      imageAlt="Watercolour study for Morpheus8"
    />
  );
}

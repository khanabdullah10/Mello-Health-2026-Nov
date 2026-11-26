import { redirect } from "next/navigation";

export default function RadiologyRedirectPage() {
  redirect("/non-pathology-services");
}

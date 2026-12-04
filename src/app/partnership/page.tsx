import { redirect } from "next/navigation";

/** /partnership (singular) goes to the Partnerships page. */
export default function PartnershipRedirect() {
  redirect("/partnerships");
}

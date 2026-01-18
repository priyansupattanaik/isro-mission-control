export interface Mission {
  id: string;
  name: string;
  date: string;
  vehicle: string;
  outcome: "Success" | "Failure" | "Pending" | "Partial Success";
  orbit: string;
  type: string;
  // NEW FIELDS FOR DOSSIER
  description: string;
  payload_mass: string;
  launch_site: string;
}

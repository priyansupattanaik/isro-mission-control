import type { Mission } from "../types";

const LL_API_URL =
  "https://ll.thespacedevs.com/2.2.0/launch/?lsp__name=ISRO&limit=10";

export const fetchLiveMissions = async (): Promise<Mission[]> => {
  try {
    const response = await fetch(LL_API_URL);
    const data = await response.json();

    // Mapping external API format to our Mission type
    return data.results.map((item: any) => ({
      id: item.id.slice(0, 5), // Using a segment of the UUID for display
      name: item.name.split("|")[1]?.trim() || item.name,
      date: new Date(item.net).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      vehicle: item.rocket.configuration.full_name,
      outcome:
        item.status.name === "Success"
          ? "Success"
          : item.status.name === "Failure"
            ? "Failure"
            : "Pending",
      orbit: item.mission?.orbit?.name || "Low Earth Orbit",
      type: item.mission?.type || "Space Exploration",
      description:
        item.mission?.description ||
        "No detailed mission briefing available at this time.",
      payload_mass: "Classified",
      launch_site: item.pad.location.name,
    }));
  } catch (error) {
    console.error(
      "Uplink Error: Failed to fetch live data, reverting to local cache.",
      error,
    );
    throw error;
  }
};

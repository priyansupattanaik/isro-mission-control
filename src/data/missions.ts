import type { Mission } from "../types";

export const LOCAL_MISSIONS: Mission[] = [
  {
    id: "113",
    name: "Chandrayaan-3",
    date: "July 14, 2023",
    vehicle: "LVM3-M4",
    outcome: "Success",
    orbit: "Lunar Orbit",
    type: "Planetary Science",
    description:
      "India's third lunar exploration mission. It consists of a Lander and the Pragyan Rover. The mission successfully landed near the lunar south pole, making India the first nation to achieve this feat.",
    payload_mass: "3900 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
  {
    id: "112",
    name: "EOS-03",
    date: "August 12, 2021",
    vehicle: "GSLV-F10",
    outcome: "Failure",
    orbit: "Geosynchronous Transfer Orbit",
    type: "Earth Observation",
    description:
      "Intended to be a state-of-the-art agile Earth observation satellite for real-time monitoring of natural disasters like floods and cyclones. The mission failed due to a cryogenic stage anomaly.",
    payload_mass: "2268 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
  {
    id: "111",
    name: "CMS-01",
    date: "December 17, 2020",
    vehicle: "PSLV-C50",
    outcome: "Success",
    orbit: "Geostationary Orbit",
    type: "Communication",
    description:
      "A communication satellite envisaged for providing services in Extended-C Band of the frequency spectrum. It covers the Indian mainland, Andaman-Nicobar, and Lakshadweep Islands.",
    payload_mass: "1410 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
  {
    id: "110",
    name: "EOS-01",
    date: "November 07, 2020",
    vehicle: "PSLV-C49",
    outcome: "Success",
    orbit: "Low Earth Orbit",
    type: "Earth Observation",
    description:
      "An earth observation satellite intended for applications in agriculture, forestry, and disaster management support. Launched successfully amidst COVID-19 restrictions.",
    payload_mass: "630 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
  {
    id: "108",
    name: "RISAT-2BR1",
    date: "December 11, 2019",
    vehicle: "PSLV-C48",
    outcome: "Success",
    orbit: "Low Earth Orbit",
    type: "Earth Observation",
    description:
      "A radar imaging earth observation satellite. It provides services in the field of Agriculture, Forestry, and Disaster Management.",
    payload_mass: "628 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
  {
    id: "67",
    name: "Mars Orbiter Mission",
    date: "November 05, 2013",
    vehicle: "PSLV-C25",
    outcome: "Success",
    orbit: "Martian Orbit",
    type: "Planetary Science",
    description:
      "Also known as Mangalyaan, this was India's first interplanetary mission. It made ISRO the fourth space agency to reach Mars orbit and the first to do so on a maiden attempt.",
    payload_mass: "1337 kg",
    launch_site: "SDSC SHAR, Sriharikota",
  },
];

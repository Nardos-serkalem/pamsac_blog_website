import auroraEarth from "@/assets/aurora-earth.jpg";
import confHall from "@/assets/conf-hall.jpg";
import confPoster from "@/assets/conf-poster.jpg";
import confGroup from "@/assets/conf-group.jpg";
import observatory from "@/assets/observatory.jpg";
import satellite from "@/assets/satellite.jpg";

/** Edit these two values to update the hero date and the countdown. */
export const CONFERENCE_DATE_LABEL = "[Month] 2027 · Addis Ababa, Ethiopia";
export const CONFERENCE_COUNTDOWN_TARGET = "2027-04-21T09:00:00+03:00";

export type ThematicArea = {
  title: string;
  icon: string;
  summary: string;
  details: string[];
};

export const thematicAreas: ThematicArea[] = [
  {
    title: "Ionospheric & Thermospheric Dynamics",
    icon: "Waves",
    summary:
      "Equatorial ionization anomaly, plasma bubbles, scintillation and TEC variability over the African sector.",
    details: [
      "GNSS-derived TEC and scintillation climatology",
      "Equatorial spread-F and irregularity onset",
      "Thermospheric winds, composition and neutral density",
    ],
  },
  {
    title: "Geomagnetism",
    icon: "Magnet",
    summary:
      "Ground magnetometer observations, equatorial electrojet, secular variation and geomagnetic indices.",
    details: [
      "Equatorial electrojet and Sq current systems",
      "Regional geomagnetic field modelling",
      "Magnetic observatory networks and data quality",
    ],
  },
  {
    title: "Magnetosphere & Plasma Physics",
    icon: "Orbit",
    summary:
      "Radiation belts, ring current dynamics, ULF/VLF waves and magnetospheric substorm processes.",
    details: [
      "Storm-time ring current and Dst response",
      "Wave–particle interactions",
      "Plasmasphere structure and erosion",
    ],
  },
  {
    title: "Atmosphere–Ionosphere–Magnetosphere Coupling",
    icon: "Layers",
    summary:
      "Vertical coupling from the lower atmosphere to geospace, including gravity and planetary waves.",
    details: [
      "Sudden stratospheric warming effects on the ionosphere",
      "Tidal and gravity-wave forcing",
      "Electrodynamic coupling processes",
    ],
  },
  {
    title: "Heliospheric Physics",
    icon: "Sun",
    summary:
      "Solar wind structure, CMEs, corotating interaction regions and solar cycle variability.",
    details: [
      "CME propagation and arrival-time forecasting",
      "Solar energetic particle events",
      "Cosmic ray modulation",
    ],
  },
  {
    title: "Space Weather & Technological Impacts",
    icon: "SatelliteDish",
    summary:
      "Operational forecasting and impacts on navigation, aviation, power grids and satellite operations.",
    details: [
      "GNSS positioning errors and aviation safety",
      "Geomagnetically induced currents in power networks",
      "Early-warning services and user readiness",
    ],
  },
  {
    title: "Planetary Atmospheres",
    icon: "Globe2",
    summary:
      "Comparative aeronomy of Mars, Venus and the giant planets, plus exoplanetary atmospheric escape.",
    details: [
      "Atmospheric escape and ion outflow",
      "Comparative ionospheres",
      "Instrumentation for planetary missions",
    ],
  },
];

export type PastConference = {
  year: string;
  edition: string;
  title: string;
  dates: string;
  venue: string;
  description: string;
  stats: { label: string; value: string }[];
  images: { src: string; alt: string }[];
  programUrl?: string;
};

export const pastConferences: PastConference[] = [
  {
    year: "2026",
    edition: "6th Edition",
    title: "PAMSAC 2026",
    dates: "[Placeholder dates] 2026",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The sixth edition placed operational space weather services at the centre of the programme, with dedicated sessions on GNSS reliability across the equatorial sector. Participants from African, European and Asian institutions presented observational and modelling results. Placeholder text — replace with the final report summary.",
    stats: [
      { label: "Participants", value: "180+" },
      { label: "Presentations", value: "60" },
      { label: "Countries", value: "14" },
    ],
    images: [
      { src: confHall, alt: "Plenary session at PAMSAC 2026" },
      { src: confPoster, alt: "Poster session discussions at PAMSAC 2026" },
      { src: satellite, alt: "Satellite operations session illustration" },
    ],
    programUrl: "#",
  },
  {
    year: "2025",
    edition: "5th Edition",
    title: "PAMSAC 2025",
    dates: "22–24 April 2025",
    venue: "Addis Ababa, Ethiopia",
    description:
      "PAMSAC 2025 focused on ionosphere–thermosphere coupling over the equatorial region and the expansion of Ethiopia's ground-based observation network. The programme combined keynote lectures, parallel technical sessions and a hands-on data analysis workshop for early-career researchers.",
    stats: [
      { label: "Participants", value: "160" },
      { label: "Presentations", value: "54" },
      { label: "Countries", value: "12" },
    ],
    images: [
      { src: confGroup, alt: "Group photograph of PAMSAC 2025 delegates" },
      { src: confHall, alt: "Keynote lecture at PAMSAC 2025" },
      { src: observatory, alt: "Field visit to a ground observatory" },
    ],
    programUrl: "#",
  },
  {
    year: "2024",
    edition: "4th Edition",
    title: "PAMSAC 2024",
    dates: "[Placeholder dates] 2024",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The conference was rebranded from SPSC to PAMSAC in 2024, broadening its scope to planetary aeronomy, magnetism and space weather. The edition introduced a dedicated space weather applications track aimed at aviation and power-sector stakeholders.",
    stats: [
      { label: "Participants", value: "140" },
      { label: "Presentations", value: "48" },
      { label: "Countries", value: "10" },
    ],
    images: [
      { src: confPoster, alt: "Poster session at PAMSAC 2024" },
      { src: auroraEarth, alt: "Aurora over Earth — space weather session visual" },
      { src: confHall, alt: "Technical session at PAMSAC 2024" },
    ],
    programUrl: "#",
  },
  {
    year: "2023",
    edition: "SPSC 2023",
    title: "Space and Planetary Science Conference 2023",
    dates: "[Placeholder dates] 2023",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The final edition under the SPSC name emphasised regional collaboration and capacity building in geospace science. Sessions covered geomagnetism, heliospheric physics and the growth of Ethiopia's magnetometer and GNSS receiver networks.",
    stats: [
      { label: "Participants", value: "120" },
      { label: "Presentations", value: "40" },
      { label: "Countries", value: "9" },
    ],
    images: [
      { src: observatory, alt: "Observatory antennas under a night sky" },
      { src: confHall, alt: "Session in progress at SPSC 2023" },
      { src: confGroup, alt: "Delegates at SPSC 2023" },
    ],
  },
  {
    year: "2022",
    edition: "SPSC 2022",
    title: "Space and Planetary Science Conference 2022",
    dates: "[Placeholder dates] 2022",
    venue: "Addis Ababa, Ethiopia",
    description:
      "SPSC 2022 brought together researchers working on planetary atmospheres and near-Earth space, with a strong student participation programme. Placeholder text — replace with the archived report and photographs.",
    stats: [
      { label: "Participants", value: "100" },
      { label: "Presentations", value: "35" },
      { label: "Countries", value: "8" },
    ],
    images: [
      { src: satellite, alt: "Satellite in orbit — mission session visual" },
      { src: confPoster, alt: "Student poster presentations at SPSC 2022" },
      { src: auroraEarth, alt: "Aurora seen from orbit" },
    ],
  },
];

export const keyDates = [
  { label: "Abstract submission opens", date: "[Month] 2026", status: "Upcoming" },
  { label: "Abstract submission deadline", date: "[Month] 2027", status: "Upcoming" },
  { label: "Notification of acceptance", date: "[Month] 2027", status: "Upcoming" },
  { label: "Full paper submission", date: "[Month] 2027", status: "Upcoming" },
  { label: "Registration closes", date: "[Month] 2027", status: "Upcoming" },
  { label: "Conference dates", date: "[Month] 2027", status: "Main event" },
];
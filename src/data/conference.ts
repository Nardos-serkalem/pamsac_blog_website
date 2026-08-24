import auroraEarth from "@/assets/aurora-earth.jpg";
import confHall from "@/assets/conf-hall.jpg";
import confPoster from "@/assets/conf-poster.jpg";
import confGroup from "@/assets/conf-group.jpg";
import observatory from "@/assets/observatory.jpg";
import satellite from "@/assets/satellite.jpg";
import spsc2020_2 from "@/assets/call2026.jpg";
import spsc2021_1 from "@/assets/photo_2026-08-24_11-49-44.jpg";
import spsc2021_2 from "@/assets/photo_2026-08-24_11-51-05.jpg";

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
};

export const pastConferences: PastConference[] = [
  {
    year: "2026",
    edition: "6th Edition",
    title: "PAMSAC 2026",
    dates: "[Dates to be updated] 2026",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The sixth edition of PAMSAC continued the conference's focus on planetary aeronomy, magnetism, space weather, and related geospace sciences. The programme brought together researchers, scientists, students, and professionals to exchange scientific results, strengthen collaboration, and advance space science research in Africa.",
    stats: [
      { label: "Participants", value: "180+" },
      { label: "Presentations", value: "60" },
      { label: "Countries", value: "14" },
    ],
    images: [
      {
        src: spsc2021_1,
        alt: "Plenary session at PAMSAC 2026",
      },
      {
        src: spsc2021_1,
        alt: "Poster session discussions at PAMSAC 2026",
      },
      {
        src: spsc2021_1,
        alt: "Satellite operations session illustration",
      },
    ],
  },

  {
    year: "2025",
    edition: "5th Edition",
    title: "PAMSAC 2025",
    dates: "22–24 April 2025",
    venue: "Addis Ababa, Ethiopia",
    description:
      "PAMSAC 2025 focused on ionosphere–thermosphere coupling over the equatorial region and the expansion of Ethiopia's ground-based observation network. The programme combined keynote lectures, parallel technical sessions, and opportunities for early-career researchers to engage in scientific exchange and data analysis.",
    stats: [
      { label: "Participants", value: "40" },
      { label: "Presentations", value: "24" },
      { label: "Countries", value: "12" },
    ],
    images: [
      {
        src: spsc2021_2,
        alt: "Group photograph of PAMSAC 2025 delegates",
      },
      {
        src: spsc2021_2,
        alt: "Keynote lecture at PAMSAC 2025",
      },
      {
        src: spsc2021_2,
        alt: "Field visit to a ground observatory",
      },
    ],
  },

  {
    year: "2024",
    edition: "4th Edition",
    title: "PAMSAC 2024",
    dates: "[Dates to be updated] 2024",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The conference transitioned from the SPSC identity to PAMSAC, broadening its scientific scope to planetary aeronomy, magnetism, and space weather. The edition provided a platform for researchers and professionals to discuss advances in space science and its applications.",
    stats: [
      { label: "Participants", value: "140" },
      { label: "Presentations", value: "48" },
      { label: "Countries", value: "10" },
    ],
    images: [
      {
        src: confPoster,
        alt: "Poster session at PAMSAC 2024",
      },
      {
        src: auroraEarth,
        alt: "Aurora over Earth — space weather session visual",
      },
      {
        src: confHall,
        alt: "Technical session at PAMSAC 2024",
      },
    ],
  },

  {
    year: "2023",
    edition: "SPSC 2023",
    title: "Space and Planetary Science Conference 2023",
    dates: "[Dates to be updated] 2023",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The final edition under the SPSC name emphasized regional scientific collaboration and capacity building in space and geospace science. Sessions addressed geomagnetism, heliospheric physics, planetary science, and the development of ground-based observation capabilities.",
    stats: [
      { label: "Participants", value: "120" },
      { label: "Presentations", value: "40" },
      { label: "Countries", value: "9" },
    ],
    images: [
      {
        src: observatory,
        alt: "Observatory antennas under a night sky",
      },
      {
        src: confHall,
        alt: "Session in progress at SPSC 2023",
      },
      {
        src: confGroup,
        alt: "Delegates at SPSC 2023",
      },
    ],
  },

  {
    year: "2022",
    edition: "SPSC 2022",
    title: "Space and Planetary Science Conference 2022",
    dates: "[Dates to be updated] 2022",
    venue: "Addis Ababa, Ethiopia",
    description:
      "SPSC 2022 brought together researchers, students, and professionals working across space and planetary science. The conference provided a platform for scientific presentations, knowledge exchange, and collaboration in areas related to planetary atmospheres, near-Earth space, and space science research.",
    stats: [
      { label: "Participants", value: "100" },
      { label: "Presentations", value: "35" },
      { label: "Countries", value: "8" },
    ],
    images: [
      {
        src: satellite,
        alt: "Satellite in orbit — mission session visual",
      },
      {
        src: confPoster,
        alt: "Student poster presentations at SPSC 2022",
      },
      {
        src: auroraEarth,
        alt: "Aurora seen from orbit",
      },
    ],
  },

  {
    year: "2021",
    edition: "SPSC 2021",
    title: "Space and Planetary Science Conference 2021",
    dates: "[Dates to be updated] 2021",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The 2021 edition of the Space and Planetary Science Conference provided an avenue for researchers, students, and professionals to present scientific work and exchange knowledge in space and planetary sciences. The conference contributed to strengthening scientific networking and collaboration in Ethiopia and the wider African research community.",
    stats: [
      { label: "Participants", value: "[To be updated]" },
      { label: "Presentations", value: "[To be updated]" },
      { label: "Countries", value: "[To be updated]" },
    ],
    images: [
      {
        src: confHall,
        alt: "Scientific conference session",
      },
      {
        src: confGroup,
        alt: "Conference participants",
      },
      {
        src: observatory,
        alt: "Space science observatory",
      },
    ],
  },

  {
    year: "2020",
    edition: "SPSC 2020",
    title: "Space and Planetary Science Conference 2020",
    dates: "[Dates to be updated] 2020",
    venue: "Addis Ababa, Ethiopia",
    description:
      "The 2020 edition marked an early chapter in the scientific conference series that developed into PAMSAC. It brought together researchers and students interested in space and planetary sciences and provided a platform for scientific discussion, knowledge exchange, and collaboration.",
    stats: [
      { label: "Participants", value: "[To be updated]" },
      { label: "Presentations", value: "[To be updated]" },
      { label: "Countries", value: "[To be updated]" },
    ],
    images: [
      {
        src: satellite,
        alt: "Satellite and space science illustration",
      },
      {
        src: confPoster,
        alt: "Scientific conference poster",
      },
      {
        src: confHall,
        alt: "Conference hall",
      },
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
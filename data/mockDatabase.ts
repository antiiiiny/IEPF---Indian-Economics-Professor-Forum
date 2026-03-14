import { City, Professor, Publication, State, University } from "../types";

export const mockStates: State[] = [
  { id: "s1", name: "Delhi", country_id: "IN", slug: "delhi" },
  { id: "s2", name: "Maharashtra", country_id: "IN", slug: "maharashtra" },
  { id: "s3", name: "Karnataka", country_id: "IN", slug: "karnataka" }
];

export const mockCities: City[] = [
  { id: "c1", name: "New Delhi", state_id: "s1", slug: "new-delhi" },
  { id: "c2", name: "Mumbai", state_id: "s2", slug: "mumbai" },
  { id: "c3", name: "Bengaluru", state_id: "s3", slug: "bengaluru" }
];

export const mockUniversities: University[] = [
  {
    id: "u1",
    name: "Delhi School of Economics",
    city_id: "c1",
    department: "Department of Economics",
    website: "http://econdse.org/",
    slug: "delhi-school-of-economics"
  },
  {
    id: "u2",
    name: "Indira Gandhi Institute of Development Research",
    city_id: "c2",
    department: "Economics",
    website: "http://www.igidr.ac.in/",
    slug: "igidr"
  },
  {
    id: "u3",
    name: "Indian Institute of Management Bangalore",
    city_id: "c3",
    department: "Economics & Social Sciences",
    website: "https://www.iimb.ac.in/",
    slug: "iim-bangalore"
  }
];

export const mockProfessors: Professor[] = [
  {
    id: "p1",
    name: "Dr. Ashwani Deshpande",
    title: "Professor of Economics",
    university_id: "u1",
    research_areas: ["Development Economics", "Economics of Discrimination"],
    bio: "Dr. Deshpande's research spans the economics of discrimination, affirmative action, and global inequality.",
    email: "ashwani@econdse.org",
    google_scholar: "https://scholar.google.com/",
    photo_url: "",
    slug: "ashwani-deshpande"
  },
  {
    id: "p2",
    name: "Dr. S. Subramanian",
    title: "Visiting Professor",
    university_id: "u2",
    research_areas: ["Poverty", "Inequality", "Social Choice Theory"],
    bio: "Noted for his extensive work on poverty measurement and developmental indices globally.",
    linkedin: "https://linkedin.com/",
    photo_url: "",
    slug: "s-subramanian"
  },
  {
    id: "p3",
    name: "Dr. Chetan Subramanian",
    title: "Professor",
    university_id: "u3",
    research_areas: ["Macroeconomics", "Monetary Economics"],
    bio: "Expertise involves monetary policy, economic growth, and emerging markets.",
    email: "chetan.s@iimb.ac.in",
    personal_website: "https://www.iimb.ac.in/profile/64",
    photo_url: "",
    slug: "chetan-subramanian"
  }
];

export const mockPublications: Publication[] = [
  {
    id: "pub1",
    title: "Affirmative Action in India",
    year: 2011,
    journal: "Oxford University Press",
    authors: ["Ashwani Deshpande"],
    professor_id: "p1"
  },
  {
    id: "pub2",
    title: "The Poverty Line",
    year: 2012,
    journal: "Oxford University Press",
    authors: ["S. Subramanian"],
    professor_id: "p2"
  }
];

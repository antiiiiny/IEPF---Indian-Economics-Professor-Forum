export interface State {
  id: string;
  name: string;
  country_id: string;
  slug: string;
}

export interface City {
  id: string;
  name: string;
  state_id: string;
  slug: string;
}

export interface University {
  id: string;
  name: string;
  city_id: string;
  department: string;
  website: string;
  slug: string;
}

export interface Publication {
  id: string;
  title: string;
  year: number;
  journal: string;
  authors: string[];
  professor_id: string;
  link?: string;
}

export interface Professor {
  id: string;
  name: string;
  title: string;
  university_id: string;
  research_areas: string[];
  bio: string;
  email?: string;
  linkedin?: string;
  google_scholar?: string;
  personal_website?: string;
  photo_url?: string;
  slug: string;
}

declare module "react-slick";

// Shared shorthand types used across the app for department pages/components
declare global {
  interface Course {
    _id?: string;
    title?: string;
    name?: string;
    code?: string;
    credits?: number;
    description?: string;
  }

  interface Faculty {
    _id?: string;
    name?: string;
    designation?: string;
    email?: string;
  }

  interface Student {
    _id?: string;
    name?: string;
    rollNumber?: string;
    year?: number;
  }

  interface Project {
    _id?: string;
    title?: string;
    fundingAgency?: string;
    amount?: number;
    status?: string;
  }

  interface Publication {
    _id?: string;
    title?: string;
    venue?: string;
    year?: number;
    authors?: string[];
  }

  interface Dept {
    _id?: string;
    name?: string;
    code?: string;
    description?: string;
    courses?: Course[] | any[];
    faculty?: Faculty[] | any[];
    students?: Student[] | any[];
    projects?: Project[] | any[];
    publications?: Publication[] | any[];
    programs?: any[];
    researchAreas?: string[];
    placements?: any[];
  }
}

export {};

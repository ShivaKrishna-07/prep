// The landing's navigation and the real paths into Prep.

export const NAV = [
  { label: "Library", href: "#library" },
  { label: "Study flow", href: "#tonight" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "/demo" },
];

/** The library's three shelves, linked to the app's real pages */
export const SHELVES = [
  { title: "Notes", line: "Every unit, as PDFs", href: "/notes" },
  { title: "Syllabus", line: "What the exam can ask", href: "/syllabus" },
  { title: "Past papers", line: "Previous years' papers", href: "/pyqs" },
];

export const BRANCHES = ["CSE", "IT", "CSD", "CSC", "CSM", "Mech", "Civil", "ECE", "EEE"];

export const VIDEO = {
  src: "/media/prep-film.mp4",
  poster: "/media/prep-film-poster.jpg",
  length: "1:03",
};
